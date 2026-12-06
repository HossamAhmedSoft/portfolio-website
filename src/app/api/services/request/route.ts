import { randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";
import {
  generateReference, saveServiceRequest, updateServiceRequestNotifications,
  type ServiceRequestRecord,
} from "@/lib/requestStorage";
import { dispatchNotifications, type NotificationResult } from "@/lib/notificationDispatcher";
import { intakeHoneypot, validateIntake } from "@/lib/requestValidation";
import { beginRequest, clientBucket, privateJson, readBoundedJson, requestErrorResponse } from "@/lib/requestSecurity";

export async function POST(req: NextRequest) {
  let release: (() => void) | undefined;
  try {
    release = beginRequest(req, "intake");
    const { body, trapped } = intakeHoneypot(await readBoundedJson(req));
    if (trapped) {
      return privateJson({ success: true, reference: "REQ-BOT-FILTERED", message: "Your request has been processed." });
    }
    const input = validateIntake(body);
    const now = new Date().toISOString();
    const record: ServiceRequestRecord = {
      ...input, id: randomUUID(), reference: generateReference(),
      createdAt: now, updatedAt: now, status: "New",
      emailNotificationStatus: "pending", ownerNotificationStatus: "pending", clientNotificationStatus: "not_sent",
      ipHash: clientBucket(req),
    };
    // The receipt is successful only once its first durable write completes.
    await saveServiceRequest(record);

    let notification: NotificationResult;
    try {
      notification = await dispatchNotifications(record);
    } catch {
      notification = { emailSent: false, clientConfirmationSent: false, status: "failed", ownerStatus: "failed", clientStatus: "not_sent" };
    }
    let notificationStatusPersisted = false;
    try {
      notificationStatusPersisted = !!await updateServiceRequestNotifications(
        record.reference, notification.ownerStatus, notification.clientStatus,
      );
    } catch {
      // The persisted receipt remains valid even if a later notification-state write fails.
      // Its stored pending state honestly leaves dispatch outcome unknown to administrators.
    }
    return privateJson({
      success: true, reference: record.reference,
      message: "Your project request has been submitted successfully.", status: record.status,
      emailStatus: notification.status, ownerNotificationStatus: notification.ownerStatus,
      clientNotificationStatus: notification.clientStatus, clientConfirmationSent: false,
      notificationStatusPersisted,
      estimatedResponseTime: "Response timing will be confirmed after reviewing your request.",
      createdAt: record.createdAt,
    });
  } catch (error) {
    return requestErrorResponse(error);
  } finally { release?.(); }
}
