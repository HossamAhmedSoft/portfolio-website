import fs from "node:fs/promises";
import type { FileHandle } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { consumeRateLimit, RequestError } from "./requestSecurity";

export type NotificationStatus = "sent" | "pending_configuration" | "failed" | "pending";

export type RequestStatus =
  | "New"
  | "Under Review"
  | "Waiting for Client"
  | "Quoted"
  | "Accepted"
  | "In Progress"
  | "Completed"
  | "Declined";

export interface ServiceRequestRecord {
  id: string;
  reference: string;
  createdAt: string;
  updatedAt: string;
  status: RequestStatus;
  primaryService: string;
  secondaryService?: string;
  projectTitle: string;
  description: string;
  projectGoals: string;
  targetAudience?: string;
  platforms: string[];
  projectStage: string;
  preferredTechnologies?: string;
  referenceUrl?: string;
  referenceProjectId?: string;
  contextualAnswers: Record<string, string>;
  budgetRange: string;
  startDate?: string;
  targetDeadline?: string;
  deadlineFlexibility: string;
  priority: string;
  clientName: string;
  clientEmail: string;
  organization?: string;
  preferredCommunication: "email" | "whatsapp" | "phone";
  contactHandle?: string;
  countryOrTimezone?: string;
  additionalNotes?: string;
  preferredLanguage: "en" | "ar";
  referralSource?: string;
  consentGiven: boolean;
  internalNotes?: string;
  emailNotificationStatus: NotificationStatus;
  ownerNotificationStatus?: NotificationStatus;
  clientNotificationStatus?: NotificationStatus | "not_sent";
  ipHash?: string;
}

export function generateReference(): string {
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomHex = crypto.randomBytes(8).toString("hex").toUpperCase();
  return `REQ-${dateStr}-${randomHex}`;
}

export function sanitizeInput(text: string, maxLength: number = 2000): string {
  if (!text || typeof text !== "string") return "";
  // Strip script tags and HTML markup
  const clean = text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim();
  return clean.slice(0, maxLength);
}

export function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip || "unknown_ip").digest("hex").slice(0, 16);
}

export function checkRateLimit(ipHash: string, maxRequests: number = 5, windowMinutes: number = 10): boolean {
  return consumeRateLimit(`legacy:${ipHash}`, maxRequests, windowMinutes);
}

export class RequestStorageError extends Error {
  constructor(message = "Durable request storage is unavailable.") {
    super(message);
    this.name = "RequestStorageError";
  }
}

function getDataFilePath(): string {
  const configured = process.env.SERVICE_REQUEST_DATA_DIR?.trim();
  if (!configured && process.env.NODE_ENV === "production") {
    throw new RequestError(503, "SERVICE_REQUEST_DATA_DIR must name a durable directory on a single host in production.");
  }
  if (!configured && process.env.NODE_ENV === "test") {
    throw new RequestError(503, "Tests must set SERVICE_REQUEST_DATA_DIR to an isolated temporary directory.");
  }
  return path.join(configured ? path.resolve(configured) : path.join(process.cwd(), "data"), "service_requests.json");
}

function hasCode(error: unknown, code: string): boolean {
  return !!error && typeof error === "object" && "code" in error && error.code === code;
}

const statuses: readonly string[] = ["New", "Under Review", "Waiting for Client", "Quoted", "Accepted", "In Progress", "Completed", "Declined"];
const notificationStatuses: readonly string[] = ["sent", "pending_configuration", "failed", "pending"];

// Validate stored structure, not the current intake catalog: older records keep their original values.
function isStoredRecord(value: unknown): value is ServiceRequestRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  const strings = ["id", "reference", "createdAt", "updatedAt", "status", "primaryService", "projectTitle", "description",
    "projectGoals", "projectStage", "budgetRange", "deadlineFlexibility", "priority", "clientName", "clientEmail",
    "preferredCommunication", "preferredLanguage", "emailNotificationStatus"];
  const optionalStrings = ["secondaryService", "targetAudience", "preferredTechnologies", "referenceUrl", "referenceProjectId",
    "startDate", "targetDeadline", "organization", "contactHandle", "countryOrTimezone", "additionalNotes", "referralSource", "internalNotes", "ipHash"];
  return strings.every((key) => typeof record[key] === "string") &&
    optionalStrings.every((key) => record[key] === undefined || typeof record[key] === "string") &&
    typeof record.consentGiven === "boolean" && statuses.includes(record.status as string) &&
    notificationStatuses.includes(record.emailNotificationStatus as string) &&
    (record.ownerNotificationStatus === undefined || notificationStatuses.includes(record.ownerNotificationStatus as string)) &&
    (record.clientNotificationStatus === undefined || record.clientNotificationStatus === "not_sent" || notificationStatuses.includes(record.clientNotificationStatus as string)) &&
    Array.isArray(record.platforms) && record.platforms.every((item) => typeof item === "string") &&
    !!record.contextualAnswers && typeof record.contextualAnswers === "object" && !Array.isArray(record.contextualAnswers) &&
    Object.values(record.contextualAnswers).every((item) => typeof item === "string");
}

async function readFromFile(filePath: string): Promise<ServiceRequestRecord[]> {
  let handle: FileHandle;
  try {
    handle = await fs.open(filePath, "r");
  } catch (error) {
    // Only an absent file at open is a new store. Read/stat errors never become an empty store.
    if (hasCode(error, "ENOENT")) return [];
    throw new RequestStorageError();
  }
  let contents: string;
  try {
    const stat = await handle.stat();
    if (!stat.isFile() || stat.size > 32 * 1024 * 1024) throw new RequestStorageError();
    contents = await handle.readFile("utf8");
  } catch { throw new RequestStorageError(); }
  finally { await handle.close(); }
  try {
    const records: unknown = JSON.parse(contents);
    if (!Array.isArray(records) || !records.every(isStoredRecord)) throw new RequestStorageError();
    const references = records.map((record) => record.reference.toUpperCase());
    if (new Set(references).size !== references.length) throw new RequestStorageError();
    return records;
  } catch { throw new RequestStorageError("Stored requests could not be validated; no data was overwritten."); }
}

async function writeToFile(filePath: string, records: ServiceRequestRecord[]): Promise<void> {
  const temporary = `${filePath}.${crypto.randomUUID()}.tmp`;
  try {
    const contents = JSON.stringify(records, null, 2);
    if (Buffer.byteLength(contents, "utf8") > 32 * 1024 * 1024) throw new RequestStorageError();
    const handle = await fs.open(temporary, "wx", 0o600);
    try {
      await handle.writeFile(contents, "utf8");
      await handle.sync();
    } finally { await handle.close(); }
    await fs.rename(temporary, filePath);
    // Persist the replacement's directory entry where directory fsync is supported.
    if (process.platform !== "win32") {
      const directory = await fs.open(path.dirname(filePath), "r");
      try { await directory.sync(); }
      finally { await directory.close(); }
    }
  } catch { throw new RequestStorageError("Requests could not be durably written."); }
  finally {
    // Remove only this operation's uniquely owned temporary file.
    await fs.unlink(temporary).catch(() => undefined);
  }
}

async function mutateStore<T>(mutate: (records: ServiceRequestRecord[]) => { result: T; changed: boolean }): Promise<T> {
  const filePath = getDataFilePath();
  const lockPath = `${filePath}.lock`;
  try { await fs.mkdir(path.dirname(filePath), { recursive: true, mode: 0o700 }); }
  catch { throw new RequestStorageError(); }
  const deadline = Date.now() + 2000;
  while (true) {
    try {
      await fs.mkdir(lockPath, { mode: 0o700 });
      break;
    } catch (error) {
      if (!hasCode(error, "EEXIST")) throw new RequestStorageError();
      if (Date.now() >= deadline) throw new RequestStorageError("Request storage is locked; acquisition timed out.");
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  // No age/PID guesses: a leftover lock requires operator recovery after verifying no writer is active.
  let outcome: { result: T } | { error: unknown };
  try {
    const records = await readFromFile(filePath);
    const { result, changed } = mutate(records);
    if (changed) await writeToFile(filePath, records);
    outcome = { result };
  } catch (error) { outcome = { error }; }
  try { await fs.rmdir(lockPath); }
  catch { throw new RequestStorageError("Request storage lock could not be released."); }
  if ("error" in outcome) throw outcome.error;
  return outcome.result;
}

export async function saveServiceRequest(record: ServiceRequestRecord): Promise<void> {
  if (!isStoredRecord(record)) throw new RequestStorageError("Request record has an invalid storage schema.");
  await mutateStore((records) => {
    // A submission must not overwrite an existing receipt on a reference collision.
    if (records.some((existing) => existing.reference.toUpperCase() === record.reference.toUpperCase())) {
      throw new RequestStorageError("Request reference already exists.");
    }
    records.unshift(record);
    return { result: undefined, changed: true };
  });
}

export async function getAllServiceRequests(): Promise<ServiceRequestRecord[]> {
  // Atomic replacement lets readers see either the complete old or complete new snapshot.
  return readFromFile(getDataFilePath());
}

export async function getServiceRequestByReference(
  reference: string
): Promise<ServiceRequestRecord | null> {
  const records = await getAllServiceRequests();
  const found = records.find((r) => r.reference.toUpperCase() === reference.toUpperCase());
  return found || null;
}

export async function updateServiceRequestStatus(
  reference: string,
  newStatus: RequestStatus,
  internalNotes?: string
): Promise<ServiceRequestRecord | null> {
  if (!statuses.includes(newStatus) || (internalNotes !== undefined && (typeof internalNotes !== "string" || internalNotes.length > 2000))) {
    throw new RequestStorageError("Invalid request status update.");
  }
  return mutateStore<ServiceRequestRecord | null>((records) => {
    const record = records.find((item) => item.reference.toUpperCase() === reference.toUpperCase());
    if (!record) return { result: null, changed: false };
    record.status = newStatus;
    record.updatedAt = new Date().toISOString();
    if (internalNotes !== undefined) record.internalNotes = internalNotes;
    return { result: record, changed: true };
  });
}

export async function updateServiceRequestNotifications(
  reference: string,
  ownerStatus: NotificationStatus,
  clientStatus: NotificationStatus | "not_sent",
): Promise<ServiceRequestRecord | null> {
  if (!notificationStatuses.includes(ownerStatus) || (clientStatus !== "not_sent" && !notificationStatuses.includes(clientStatus))) {
    throw new RequestStorageError("Invalid notification status update.");
  }
  return mutateStore<ServiceRequestRecord | null>((records) => {
    const record = records.find((item) => item.reference.toUpperCase() === reference.toUpperCase());
    if (!record) return { result: null, changed: false };
    record.emailNotificationStatus = ownerStatus;
    record.ownerNotificationStatus = ownerStatus;
    record.clientNotificationStatus = clientStatus;
    record.updatedAt = new Date().toISOString();
    return { result: record, changed: true };
  });
}
