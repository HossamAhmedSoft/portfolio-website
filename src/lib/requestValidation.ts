import { budgetRanges, priorityLevels, projectPlatforms, projectStages, servicesCatalog } from "../data/services";
import { featuredProjects } from "../data/projects";
import type { RequestStatus, ServiceRequestRecord } from "./requestStorage";
import { RequestError } from "./requestSecurity";

export const REQUEST_STATUSES: readonly RequestStatus[] = [
  "New", "Under Review", "Waiting for Client", "Quoted", "Accepted", "In Progress", "Completed", "Declined",
];

function invalid(field: string): never {
  throw new RequestError(400, `Invalid or missing ${field}.`);
}

export function objectBody(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) invalid("JSON object");
  const body = value as Record<string, unknown>;
  if (Object.keys(body).some((key) => !keys.includes(key))) invalid("request field");
  return body;
}

function text(body: Record<string, unknown>, key: string, max: number, min = 0): string {
  const value = body[key];
  if (value === undefined && min === 0) return "";
  if (typeof value !== "string" || value.length > max || hasUnsafeControl(value)) invalid(key);
  const result = value.trim();
  if (result.length < min) invalid(key);
  return result;
}

function hasUnsafeControl(value: string): boolean {
  return Array.from(value).some((character) => {
    const code = character.charCodeAt(0);
    return code === 127 || (code < 32 && code !== 9 && code !== 10 && code !== 13);
  });
}

function choice(body: Record<string, unknown>, key: string, choices: readonly string[]): string {
  const value = text(body, key, 150, 1);
  if (!choices.includes(value)) invalid(key);
  return value;
}

export function validEmail(value: string): boolean {
  return value.length <= 150 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
    !Array.from(value).some((character) => '<>"(),:;\\[]'.includes(character)) && !hasUnsafeControl(value);
}

export function validReference(value: string): boolean {
  // Keep the original six-hex references valid while issuing longer references.
  return /^REQ-\d{8}-[A-F\d]{6,64}$/i.test(value);
}

function date(body: Record<string, unknown>, key: string): string {
  const value = text(body, key, 10);
  if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) ||
      new Date(value).toISOString().slice(0, 10) !== value || value < "1900-01-01" || value > "2100-12-31")) invalid(key);
  return value;
}

function safeUrl(value: string): boolean {
  try {
    if (/[\s\\]/.test(value) || hasUnsafeControl(value) || !/^https?:\/\//i.test(value)) return false;
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
  } catch { return false; }
}

const intakeKeys = [
  "primaryService", "secondaryService", "projectTitle", "description", "projectGoals", "targetAudience", "platforms",
  "projectStage", "preferredTechnologies", "referenceUrl", "referenceProjectId", "contextualAnswers", "budgetRange",
  "startDate", "targetDeadline", "deadlineFlexibility", "priority", "clientName", "clientEmail", "organization",
  "preferredCommunication", "contactHandle", "countryOrTimezone", "additionalNotes", "preferredLanguage", "referralSource",
  "consentGiven", "website_hp",
] as const;

export type ValidatedIntake = Omit<ServiceRequestRecord,
  "id" | "reference" | "createdAt" | "updatedAt" | "status" | "internalNotes" | "emailNotificationStatus" |
  "ownerNotificationStatus" | "clientNotificationStatus" | "ipHash">;

export function intakeHoneypot(value: unknown): { body: Record<string, unknown>; trapped: boolean } {
  const body = objectBody(value, intakeKeys);
  return { body, trapped: !!text(body, "website_hp", 500) };
}

export function validateIntake(body: Record<string, unknown>): ValidatedIntake {
  const primaryService = choice(body, "primaryService", servicesCatalog.map((service) => service.id));
  const secondaryService = text(body, "secondaryService", 100);
  if (secondaryService && (secondaryService === primaryService || !servicesCatalog.some((service) => service.id === secondaryService))) invalid("secondaryService");
  const service = servicesCatalog.find((item) => item.id === primaryService)!;
  const rawAnswers = objectBody(body.contextualAnswers, service.contextualQuestions.map((question) => question.id));
  const contextualAnswers: Record<string, string> = {};
  for (const question of service.contextualQuestions) {
    const answer = text(rawAnswers, question.id, 1000, question.required ? 1 : 0);
    if (answer && question.type === "select" && !question.options?.includes(answer)) invalid(`contextualAnswers.${question.id}`);
    if (answer && question.id === "designReference" && !answer.split(/[\s,]+/).every(safeUrl)) invalid("contextualAnswers.designReference");
    if (Object.hasOwn(rawAnswers, question.id)) contextualAnswers[question.id] = answer;
  }
  const platforms = body.platforms;
  if (!Array.isArray(platforms) || platforms.length < 1 || platforms.length > projectPlatforms.length ||
      platforms.some((value) => typeof value !== "string" || !projectPlatforms.some((option) => option.id === value)) ||
      new Set(platforms).size !== platforms.length) invalid("platforms");
  const referenceUrl = text(body, "referenceUrl", 500);
  if (referenceUrl && !safeUrl(referenceUrl)) invalid("referenceUrl");
  const referenceProjectId = text(body, "referenceProjectId", 100);
  if (referenceProjectId && !featuredProjects.some((project) => project.id === referenceProjectId)) invalid("referenceProjectId");
  const startDate = date(body, "startDate");
  const targetDeadline = date(body, "targetDeadline");
  if (startDate && targetDeadline && targetDeadline < startDate) invalid("targetDeadline");
  const clientEmail = text(body, "clientEmail", 150, 1).toLowerCase();
  if (!validEmail(clientEmail)) invalid("clientEmail");
  if (body.consentGiven !== true) invalid("consentGiven (must be true)");
  return {
    primaryService, secondaryService,
    projectTitle: text(body, "projectTitle", 200, 3),
    description: text(body, "description", 3000, 15),
    projectGoals: text(body, "projectGoals", 2000),
    targetAudience: text(body, "targetAudience", 500),
    platforms: platforms as string[],
    projectStage: choice(body, "projectStage", projectStages.map((item) => item.id)),
    preferredTechnologies: text(body, "preferredTechnologies", 300),
    referenceUrl, ...(referenceProjectId ? { referenceProjectId } : {}), contextualAnswers,
    budgetRange: choice(body, "budgetRange", budgetRanges.map((item) => item.id)),
    startDate, targetDeadline,
    deadlineFlexibility: choice(body, "deadlineFlexibility", ["flexible", "moderate", "strict"]),
    priority: choice(body, "priority", priorityLevels.map((item) => item.id)),
    clientName: text(body, "clientName", 100, 2), clientEmail,
    organization: text(body, "organization", 150),
    preferredCommunication: choice(body, "preferredCommunication", ["email", "whatsapp", "phone"]) as ValidatedIntake["preferredCommunication"],
    contactHandle: text(body, "contactHandle", 100),
    countryOrTimezone: text(body, "countryOrTimezone", 100),
    additionalNotes: text(body, "additionalNotes", 2000),
    preferredLanguage: choice(body, "preferredLanguage", ["en", "ar"]) as ValidatedIntake["preferredLanguage"],
    referralSource: text(body, "referralSource", 100), consentGiven: true,
  };
}

export function validateLookup(value: unknown) {
  const body = objectBody(value, ["ref", "email"]);
  const ref = text(body, "ref", 85, 1);
  const email = text(body, "email", 150, 1).toLowerCase();
  if (!validReference(ref) || !validEmail(email)) invalid("reference or email");
  return { ref, email };
}

export function validateAdminPatch(value: unknown) {
  const body = objectBody(value, ["reference", "status", "internalNotes"]);
  const reference = text(body, "reference", 85, 1);
  if (!validReference(reference)) invalid("reference");
  const status = choice(body, "status", REQUEST_STATUSES) as RequestStatus;
  const internalNotes = Object.hasOwn(body, "internalNotes") ? text(body, "internalNotes", 2000) : undefined;
  return { reference, status, internalNotes };
}
