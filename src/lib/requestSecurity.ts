// Node-only helpers shared by service request route handlers.
import { createHash, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";
import { NextResponse } from "next/server";

export class RequestError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = "RequestError";
  }
}

export function privateJson(body: unknown, status = 200, extraHeaders?: HeadersInit) {
  const headers = new Headers(extraHeaders);
  headers.set("Cache-Control", "private, no-store, max-age=0");
  headers.set("Pragma", "no-cache");
  headers.set("X-Content-Type-Options", "nosniff");
  return NextResponse.json(body, { status, headers });
}

export function requestErrorResponse(error: unknown) {
  if (error instanceof RequestError) {
    return privateJson({ success: false, error: error.message }, error.status,
      error.status === 429 ? { "Retry-After": "60" } : undefined);
  }
  // Never log exception objects: filesystem/provider errors may contain private data.
  return privateJson({ success: false, error: "Request service is temporarily unavailable. Please try again later." }, 503);
}

export function constantTimeEqual(left: string, right: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(left), digest(right));
}

export function requireAdmin(request: Request): void {
  const secret = process.env.ADMIN_SECRET_KEY;
  if (!secret || !secret.trim()) {
    throw new RequestError(503, "Administration is not configured.");
  }
  const header = request.headers.get("authorization") || "";
  const match = header.length <= 4096 ? /^Bearer ([^\s]+)$/i.exec(header) : null;
  // Hash both values before comparison so unequal lengths do not short circuit it.
  const matches = constantTimeEqual(match?.[1] || "", secret);
  if (!match || !matches) throw new RequestError(401, "Unauthorized access.");
}

interface RateBucket { count: number; resetAt: number }
const buckets = new Map<string, RateBucket>();
const MAX_BUCKETS = 10_000;
let nextCleanup = 0;

export function consumeRateLimit(key: string, maxRequests = 5, windowMinutes = 10): boolean {
  if (!Number.isFinite(maxRequests) || maxRequests < 1 || maxRequests > 10_000 ||
      !Number.isFinite(windowMinutes) || windowMinutes <= 0 || windowMinutes > 1440 || key.length > 256) return false;
  const now = Date.now();
  if (now >= nextCleanup || buckets.size >= MAX_BUCKETS) {
    for (const [bucketKey, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(bucketKey);
    }
    nextCleanup = now + 30_000;
  }
  const bucket = buckets.get(key);
  if (bucket && bucket.resetAt > now) {
    if (bucket.count >= maxRequests) return false;
    bucket.count++;
    return true;
  }
  // Fail closed at capacity; never evict an active limiter to admit a new identity.
  if (!bucket && buckets.size >= MAX_BUCKETS) return false;
  buckets.set(key, { count: 1, resetAt: now + windowMinutes * 60_000 });
  return true;
}

export function clientBucket(request: Request): string {
  // Only configure a header that the trusted ingress overwrites on every request.
  // Lists (including ordinary forwarded chains) are deliberately not trusted.
  const headerName = process.env.TRUSTED_CLIENT_IP_HEADER?.trim();
  const candidate = headerName && /^[a-z0-9-]{1,64}$/i.test(headerName)
    ? request.headers.get(headerName)?.trim() : undefined;
  const ipVersion = candidate && candidate.length <= 64 ? isIP(candidate) : 0;
  const identity = candidate && ipVersion
    ? ipVersion === 6 ? new URL(`http://[${candidate}]/`).hostname : candidate
    : "shared-anonymous";
  return createHash("sha256").update(identity).digest("hex").slice(0, 32);
}

const activeRequests = new Map<string, number>();

export function beginRequest(request: Request, scope: "intake" | "status" | "admin"): () => void {
  const limits = { intake: [5, 10, 4], status: [20, 10, 8], admin: [60, 1, 4] } as const;
  const [count, minutes, concurrency] = limits[scope];
  if (!consumeRateLimit(`${scope}:${clientBucket(request)}`, count, minutes) ||
      !consumeRateLimit(`${scope}:global`, 300, 1)) {
    throw new RequestError(429, "Too many requests. Please try again later.");
  }
  const active = activeRequests.get(scope) || 0;
  if (active >= concurrency) throw new RequestError(503, "Request service is busy. Please try again later.");
  activeRequests.set(scope, active + 1);
  let released = false;
  return () => {
    if (!released) activeRequests.set(scope, (activeRequests.get(scope) || 1) - 1);
    released = true;
  };
}

export async function readBoundedJson(request: Request, maxBytes = 65_536): Promise<unknown> {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") throw new RequestError(415, "Content-Type must be application/json.");
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null && (!/^\d+$/.test(contentLength) || !Number.isSafeInteger(Number(contentLength)))) {
    throw new RequestError(400, "Invalid Content-Length.");
  }
  if (contentLength !== null && Number(contentLength) > maxBytes) throw new RequestError(413, "Request body is too large.");
  if (!request.body) throw new RequestError(400, "A JSON body is required.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new RequestError(408, "Request body timed out.")), 5000);
  });
  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), timeout]);
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) throw new RequestError(413, "Request body is too large.");
      chunks.push(value);
    }
    try {
      return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks, size))) as unknown;
    } catch {
      throw new RequestError(400, "Malformed JSON body.");
    }
  } catch (error) {
    void reader.cancel().catch(() => undefined);
    if (error instanceof RequestError) throw error;
    throw new RequestError(400, "Unable to read JSON body.");
  } finally {
    if (timer) clearTimeout(timer);
    reader.releaseLock();
  }
}
