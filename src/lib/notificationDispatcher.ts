import type { NotificationStatus, ServiceRequestRecord } from "./requestStorage";

export interface NotificationResult {
  emailSent: boolean;
  clientConfirmationSent: boolean;
  status: "sent" | "pending_configuration" | "failed";
  ownerStatus: NotificationStatus;
  clientStatus: "not_sent";
  details?: string;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

function result(status: NotificationResult["status"]): NotificationResult {
  return {
    emailSent: status === "sent", clientConfirmationSent: false,
    status, ownerStatus: status, clientStatus: "not_sent",
  };
}

export async function dispatchNotifications(record: ServiceRequestRecord): Promise<NotificationResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.NOTIFICATION_EMAIL || "Kabtinhosa@yahoo.com";
  if (!resendApiKey) return result("pending_configuration");

  // This transport notifies the owner only. Never infer a client email from owner acceptance.
  const rows: [string, string][] = [
    ["Reference", record.reference], ["Primary Service", record.primaryService],
    ["Reference Project", record.referenceProjectId || ""], ["Project Title", record.projectTitle],
    ["Client Name", record.clientName], ["Client Email", record.clientEmail],
    ["Preferred Communication", record.preferredCommunication], ["Contact Handle", record.contactHandle || ""],
    ["Budget Range", record.budgetRange], ["Priority", record.priority],
    ["Description", record.description], ["Project Goals", record.projectGoals], ["Submitted at", record.createdAt],
  ];
  const ownerHtml = `<h2>New Service Request Received</h2>${rows.map(([label, value]) =>
    `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value).replace(/\r?\n/g, "<br/>")}</p>`).join("")}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json",
        "Idempotency-Key": `service-request-owner/${record.reference}`,
      },
      body: JSON.stringify({
        from: "Hossam Ahmed Portfolio <onboarding@resend.dev>", to: [ownerEmail],
        subject: `[New Client Request] ${record.reference}`,
        html: ownerHtml,
      }),
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
      redirect: "error",
    });
    // Do not read/log provider errors, which can echo recipients or message contents.
    if (response.body) await response.body.cancel().catch(() => undefined);
    return result(response.ok ? "sent" : "failed");
  } catch {
    return result("failed");
  }
}
