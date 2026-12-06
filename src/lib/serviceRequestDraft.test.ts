import assert from "node:assert/strict";
import test from "node:test";
import {
  createRequestForm,
  decodeRequestDraft,
  encodeRequestDraft,
  loadRequestDraft,
  prepareServiceRequest,
  removeRequestDraft,
  REQUEST_DRAFT_KEY,
  saveRequestDraft,
} from "./serviceRequestDraft";

const example = () => ({
  ...createRequestForm("backend-development", "ar"),
  secondaryService: "website-development",
  projectTitle: "Operations portal",
  description: "Manage orders and staff across two sites.",
  clientName: "Draft User",
  clientEmail: "draft@example.com",
  platforms: ["web", "api"],
  contextualAnswers: { authRequirements: "Session-based Authentication", pageCount: "Single Landing Page (1 Page)" },
  consentGiven: true,
  website_hp: "must not be stored",
});

function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
  };
}

test("recovery retains answers and language, but always requires fresh consent", () => {
  const form = example();
  const raw = encodeRequestDraft(form, 6, "website-development");
  assert.equal(raw.includes("consentGiven"), false);
  assert.equal(raw.includes("website_hp"), false);
  assert.equal(raw.includes("must not be stored"), false);
  const recovered = decodeRequestDraft(raw, "website-development");
  assert.deepEqual(recovered?.form, { ...form, consentGiven: false, website_hp: "" });
  assert.equal(recovered?.step, 5);
});

test("reload with the original service query keeps the manually selected service", () => {
  const raw = encodeRequestDraft(example(), 4, "website-development");
  const recovered = decodeRequestDraft(raw, "website-development");
  assert.equal(recovered?.form.primaryService, "backend-development");
  assert.equal(recovered?.step, 4);
});

test("a newly selected URL service changes only dependent service fields", () => {
  const raw = encodeRequestDraft(example(), 3, "backend-development");
  const recovered = decodeRequestDraft(raw, "website-development");
  assert.equal(recovered?.form.primaryService, "website-development");
  assert.equal(recovered?.form.secondaryService, "");
  assert.equal(recovered?.form.projectTitle, example().projectTitle);
  assert.deepEqual(recovered?.form.contextualAnswers, example().contextualAnswers);
  assert.equal(decodeRequestDraft(raw, null)?.form.primaryService, "backend-development");
});

test("malformed JSON, versions, envelope records, and steps are rejected", () => {
  const stored = JSON.parse(encodeRequestDraft(example(), 2, null));
  for (const raw of ["{", "null", "[]", JSON.stringify({ ...stored, version: 2 }),
    JSON.stringify({ ...stored, data: [] }), JSON.stringify({ ...stored, step: 7 }),
    JSON.stringify({ ...stored, step: 1.5 }), JSON.stringify({ ...stored, urlService: {} })]) {
    assert.equal(decodeRequestDraft(raw, null), null);
  }
});

test("malformed arrays, records, field types, and enum choices cannot enter form state", () => {
  const stored = JSON.parse(encodeRequestDraft(example(), 2, null));
  const invalid = [
    { platforms: "web" }, { platforms: ["web", 1] }, { platforms: ["unknown"] },
    { contextualAnswers: [] }, { contextualAnswers: { authRequirements: {} } },
    { contextualAnswers: { authRequirements: "not an option" } },
    { contextualAnswers: { unknownQuestion: "answer" } },
    { clientName: null }, { primaryService: "unknown" }, { budgetRange: "unknown" },
    { preferredCommunication: "fax" }, { preferredLanguage: "unknown" },
    { startDate: "2026-02-30" }, { targetDeadline: "not a date" },
    { additionalNotes: "x".repeat(20_001) },
  ];
  for (const patch of invalid) {
    assert.equal(decodeRequestDraft(JSON.stringify({ ...stored, data: { ...stored.data, ...patch } }), null), null, JSON.stringify(patch).slice(0, 100));
  }
});

test("injected consent and unknown fields are ignored, valid empty arrays survive", () => {
  const stored = JSON.parse(encodeRequestDraft(example(), 2, null));
  const recovered = decodeRequestDraft(JSON.stringify({ ...stored, data: {
    ...stored.data, consentGiven: true, website_hp: "injected", platforms: [], surprise: "ignored",
  } }), null);
  assert.equal(recovered?.form.consentGiven, false);
  assert.equal(recovered?.form.website_hp, "");
  assert.deepEqual(recovered?.form.platforms, []);
  assert.equal(Object.hasOwn(recovered!.form, "surprise"), false);
});

test("recovery retains hidden answers while the submitted payload contains only relevant ones", () => {
  const recovered = decodeRequestDraft(encodeRequestDraft(example(), 4, null), null)!;
  assert.ok(recovered.form.contextualAnswers.pageCount);
  assert.deepEqual(prepareServiceRequest(recovered.form).contextualAnswers, {
    authRequirements: "Session-based Authentication",
  });
});

test("storage save, load, successful cleanup, and invalid draft cleanup", () => {
  const storage = memoryStorage();
  assert.equal(loadRequestDraft(storage, null).status, "empty");
  assert.equal(saveRequestDraft(storage, example(), 4, null), true);
  assert.equal(loadRequestDraft(storage, null).status, "restored");
  assert.equal(removeRequestDraft(storage), true);
  assert.equal(storage.getItem(REQUEST_DRAFT_KEY), null);
  storage.setItem(REQUEST_DRAFT_KEY, "malformed");
  assert.equal(loadRequestDraft(storage, null).status, "invalid");
  assert.equal(storage.getItem(REQUEST_DRAFT_KEY), null);
});

test("blocked reads, quota failures, and blocked removal degrade without throwing", () => {
  const blocked = {
    getItem: () => { throw new Error("blocked"); },
    setItem: () => { throw new Error("quota"); },
    removeItem: () => { throw new Error("blocked"); },
  };
  assert.equal(loadRequestDraft(blocked, null).status, "unavailable");
  assert.equal(saveRequestDraft(blocked, example(), 1, null), false);
  assert.equal(removeRequestDraft(blocked), false);
});

test("an unrestorable save fails without replacing the previous recoverable draft", () => {
  const storage = memoryStorage();
  assert.equal(saveRequestDraft(storage, example(), 4, null), true);
  const previous = storage.getItem(REQUEST_DRAFT_KEY);
  for (const length of [20_001, 250_001]) {
    assert.equal(saveRequestDraft(storage, { ...example(), description: "x".repeat(length) }, 4, null), false);
    assert.equal(storage.getItem(REQUEST_DRAFT_KEY), previous);
    const recovered = loadRequestDraft(storage, null);
    assert.equal(recovered.status, "restored");
    if (recovered.status === "restored") assert.equal(recovered.form.description, example().description);
  }
});
