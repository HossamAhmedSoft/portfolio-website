import type { NextRequest } from "next/server";
import { getServiceRequestByReference } from "@/lib/requestStorage";
import { validateLookup } from "@/lib/requestValidation";
import {
  beginRequest, constantTimeEqual, privateJson, readBoundedJson, requestErrorResponse,
} from "@/lib/requestSecurity";

export function GET(_req: NextRequest) {
  void _req;
  return privateJson({ success: false, error: "Use POST with a JSON reference and email." }, 405, { Allow: "POST" });
}

export async function POST(req: NextRequest) {
  let release: (() => void) | undefined;
  try {
    release = beginRequest(req, "status");
    const { ref, email } = validateLookup(await readBoundedJson(req, 2048));
    const record = await getServiceRequestByReference(ref);
    const emailMatches = constantTimeEqual(record?.clientEmail.trim().toLowerCase() || "", email);
    if (!record || !emailMatches) {
      return privateJson({ success: false, error: "No request found for the provided reference and email." }, 404);
    }
    return privateJson({
      success: true,
      request: {
        reference: record.reference, status: record.status, projectTitle: record.projectTitle,
        primaryService: record.primaryService, createdAt: record.createdAt, updatedAt: record.updatedAt,
        estimatedResponseTime: "Response timing will be confirmed after reviewing your request.",
      },
    });
  } catch (error) {
    return requestErrorResponse(error);
  } finally { release?.(); }
}
