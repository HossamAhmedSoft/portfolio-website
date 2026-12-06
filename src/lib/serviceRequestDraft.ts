import { budgetRanges, priorityLevels, projectPlatforms, projectStages, servicesCatalog } from "../data/services";
import { featuredProjects, referenceProjectId } from "../data/projects";

export const REQUEST_DRAFT_KEY = "portfolio.service-request.v1";

export function createRequestForm(service = "website-development", language: "en" | "ar" = "en", project?: string | null) {
  return {
    primaryService: service,
    secondaryService: "",
    referenceProjectId: referenceProjectId(project),
    projectTitle: "",
    description: "",
    projectGoals: "",
    targetAudience: "",
    platforms: ["web"] as string[],
    projectStage: "idea",
    preferredTechnologies: "",
    referenceUrl: "",
    contextualAnswers: {} as Record<string, string>,
    budgetRange: "undecided",
    startDate: "",
    targetDeadline: "",
    deadlineFlexibility: "flexible",
    priority: "normal",
    clientName: "",
    clientEmail: "",
    organization: "",
    preferredCommunication: "email" as "email" | "whatsapp" | "phone",
    contactHandle: "",
    countryOrTimezone: "",
    additionalNotes: "",
    preferredLanguage: language,
    referralSource: "",
    consentGiven: false,
    website_hp: "",
  };
}

export type RequestForm = ReturnType<typeof createRequestForm>;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isService = (value: unknown): value is string =>
  typeof value === "string" && servicesCatalog.some((service) => service.id === value);

export function encodeRequestDraft(form: RequestForm, step: number, urlService: string | null) {
  // Explicitly exclude consent and the honeypot, including from future restores.
  const data = Object.fromEntries(Object.entries(form).filter(([key]) => key !== "consentGiven" && key !== "website_hp"));
  return JSON.stringify({ version: 1, data, step, urlService });
}

export function decodeRequestDraft(raw: string, urlService: string | null, urlProject?: string | null): { form: RequestForm; step: number } | null {
  try {
    if (raw.length > 250_000) return null;
    const stored: unknown = JSON.parse(raw);
    if (!isRecord(stored) || stored.version !== 1 || !isRecord(stored.data)) return null;
    if (!Number.isInteger(stored.step) || (stored.step as number) < 1 || (stored.step as number) > 6) return null;
    if (stored.urlService !== null && !isService(stored.urlService)) return null;
    const data = stored.data;
    const defaults = createRequestForm();
    const strings: Record<string, string> = {};
    for (const key of Object.keys(defaults) as (keyof RequestForm)[]) {
      if (key === "consentGiven" || key === "website_hp" || key === "platforms" || key === "contextualAnswers" || key === "referenceProjectId") continue;
      if (typeof data[key] !== "string" || data[key].length > 20_000) return null;
      strings[key] = data[key];
    }
    if (!isService(data.primaryService) || (data.secondaryService !== "" && !isService(data.secondaryService))) return null;
    const choices: Record<string, string[]> = {
      projectStage: projectStages.map((item) => item.id),
      budgetRange: budgetRanges.map((item) => item.id),
      priority: priorityLevels.map((item) => item.id),
      preferredCommunication: ["email", "whatsapp", "phone"],
      preferredLanguage: ["en", "ar"],
      deadlineFlexibility: ["flexible", "moderate", "strict"],
    };
    if (Object.entries(choices).some(([key, values]) => !values.includes(strings[key]))) return null;
    for (const key of ["startDate", "targetDeadline"]) {
      const date = strings[key];
      if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date)) return null;
    }
    if (!Array.isArray(data.platforms) || data.platforms.length > projectPlatforms.length ||
      !data.platforms.every((id) => typeof id === "string" && projectPlatforms.some((item) => item.id === id))) return null;
    if (!isRecord(data.contextualAnswers)) return null;
    const questions = servicesCatalog.flatMap((service) => service.contextualQuestions);
    const contextualAnswers: Record<string, string> = {};
    for (const [key, value] of Object.entries(data.contextualAnswers)) {
      const question = questions.find((item) => item.id === key);
      if (!question || typeof value !== "string" || value.length > 20_000 ||
        (value && question.options && !question.options.includes(value))) return null;
      contextualAnswers[key] = value;
    }
    const form = {
      ...defaults,
      ...strings,
      // Optional in v1: older drafts restore without a project. Unknown IDs never enter form state.
      referenceProjectId: referenceProjectId(urlProject) ?? referenceProjectId(data.referenceProjectId),
      platforms: [...new Set(data.platforms)] as string[],
      contextualAnswers,
      preferredCommunication: strings.preferredCommunication as RequestForm["preferredCommunication"],
      preferredLanguage: strings.preferredLanguage as RequestForm["preferredLanguage"],
    };
    // A matching query may be stale after a manual service change. A new query is intentional.
    const newProject = !!referenceProjectId(urlProject) && urlProject !== referenceProjectId(data.referenceProjectId);
    const mappedService = newProject ? featuredProjects.find((project) => project.id === urlProject)?.requestServiceId : undefined;
    const primaryService = isService(urlService) && (urlService !== stored.urlService || newProject)
      ? urlService : isService(mappedService) ? mappedService : form.primaryService;
    return { form: selectPrimaryService(form, primaryService), step: Math.min(stored.step as number, 5) };
  } catch {
    return null;
  }
}

type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function loadRequestDraft(storage: DraftStorage, urlService: string | null, urlProject?: string | null) {
  try {
    const raw = storage.getItem(REQUEST_DRAFT_KEY);
    if (!raw) return { status: "empty" } as const;
    const draft = decodeRequestDraft(raw, urlService, urlProject);
    if (draft) return { status: "restored", ...draft } as const;
    storage.removeItem(REQUEST_DRAFT_KEY);
    return { status: "invalid" } as const;
  } catch {
    return { status: "unavailable" } as const;
  }
}

export function saveRequestDraft(storage: DraftStorage, form: RequestForm, step: number, urlService: string | null) {
  try {
    const encoded = encodeRequestDraft(form, step, urlService);
    if (!decodeRequestDraft(encoded, urlService)) return false;
    storage.setItem(REQUEST_DRAFT_KEY, encoded);
    return true;
  } catch {
    return false;
  }
}

export function removeRequestDraft(storage: DraftStorage) {
  try {
    storage.removeItem(REQUEST_DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}

interface ServiceDraft {
  primaryService: string;
  secondaryService: string;
  contextualAnswers: Record<string, string>;
  referenceProjectId?: string;
}

/** Keep the full draft, but reconcile a dependent add-on when primary changes. */
export function selectPrimaryService<T extends ServiceDraft>(draft: T, service: string): T {
  return {
    ...draft,
    primaryService: service,
    secondaryService: draft.secondaryService === service ? "" : draft.secondaryService,
  };
}

/** Hidden answers remain in the draft, never in an unrelated service request. */
export function prepareServiceRequest<T extends ServiceDraft>(draft: T): T {
  const service = servicesCatalog.find((item) => item.id === draft.primaryService);
  const relevantQuestions = new Set(service?.contextualQuestions.map((question) => question.id) ?? []);
  return {
    ...selectPrimaryService(draft, draft.primaryService),
    referenceProjectId: referenceProjectId(draft.referenceProjectId),
    contextualAnswers: Object.fromEntries(
      Object.entries(draft.contextualAnswers).filter(([key]) => relevantQuestions.has(key)),
    ),
  };
}
