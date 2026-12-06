import type { NextRequest } from "next/server";
import { getAllServiceRequests, updateServiceRequestStatus } from "@/lib/requestStorage";
import { REQUEST_STATUSES, validateAdminPatch } from "@/lib/requestValidation";
import { servicesCatalog } from "@/data/services";
import {
  beginRequest, privateJson, readBoundedJson, requestErrorResponse, RequestError, requireAdmin,
} from "@/lib/requestSecurity";

export async function GET(req: NextRequest) {
  let release: (() => void) | undefined;
  try {
    requireAdmin(req);
    release = beginRequest(req, "admin");
    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get("status");
    const serviceFilter = searchParams.get("service");
    const query = (searchParams.get("q") || "").toLowerCase().trim();
    if (query.length > 200 ||
        (statusFilter && statusFilter !== "ALL" && !REQUEST_STATUSES.some((status) => status === statusFilter)) ||
        (serviceFilter && serviceFilter !== "ALL" && !servicesCatalog.some((service) => service.id === serviceFilter))) {
      throw new RequestError(400, "Invalid request filters.");
    }
    let records = await getAllServiceRequests();
    if (statusFilter && statusFilter !== "ALL") records = records.filter((record) => record.status === statusFilter);
    if (serviceFilter && serviceFilter !== "ALL") records = records.filter((record) => record.primaryService === serviceFilter);
    if (query) {
      records = records.filter((record) => [record.reference, record.projectTitle, record.clientName, record.clientEmail]
        .some((value) => value.toLowerCase().includes(query)));
    }
    // Preserve the complete admin listing envelope and record fields used by the current UI.
    return privateJson({ success: true, count: records.length, requests: records });
  } catch (error) {
    return requestErrorResponse(error);
  } finally { release?.(); }
}

export async function PATCH(req: NextRequest) {
  let release: (() => void) | undefined;
  try {
    requireAdmin(req);
    release = beginRequest(req, "admin");
    const { reference, status, internalNotes } = validateAdminPatch(await readBoundedJson(req, 16_384));
    const updated = await updateServiceRequestStatus(reference, status, internalNotes);
    if (!updated) return privateJson({ success: false, error: "Request not found." }, 404);
    return privateJson({ success: true, message: `Request ${reference} updated successfully.`, request: updated });
  } catch (error) {
    return requestErrorResponse(error);
  } finally { release?.(); }
}
