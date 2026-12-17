import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "@supabase/supabase-js";

type ContactRecord = {
  id?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  company_organization?: string;
  subject?: string;
  message?: string;
};

type WebhookPayload = {
  type?: string;
  table?: string;
  record?: ContactRecord;
};

const jsonResponse = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[character] ?? character);

const cleanMessage = (message: string) =>
  message.replace(/^\[Tech Stack \/ Service:[^\]]+\]\n\n/, "").trim();

const getContactDetails = (record: ContactRecord) => {
  const name = [record.first_name, record.last_name].filter(Boolean).join(" ").trim();
  const email = (record.email ?? "").trim();
  const company = (record.company_organization ?? "Not Specified").trim();
  const interest = (record.subject ?? "General Inquiry").trim();
  const message = cleanMessage(record.message ?? "No additional project details provided.");

  return { name, email, company, interest, message };
};

const buildEmailHtml = (
  details: ReturnType<typeof getContactDetails>,
) => {
  const replyUrl = `mailto:${encodeURIComponent(details.email)}`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New Contact Inquiry – Velnix Solutions</title>
</head>
<body style="margin:0;padding:0;background:#f4f5f2;font-family:Arial,Helvetica,sans-serif;color:#171917;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f5f2;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#ffffff;border:1px solid #e3e5df;">
        <tr><td style="background:#0b0d0b;padding:28px 32px;border-bottom:4px solid #b6ff00;">
          <div style="font-size:24px;font-weight:800;color:#b6ff00;letter-spacing:.02em;">VELNIX SOLUTIONS</div>
          <div style="margin-top:8px;font-size:14px;color:#d9ddd7;">New website contact inquiry</div>
        </td></tr>
        <tr><td style="padding:32px;">
          <h1 style="margin:0 0 12px;font-size:26px;line-height:1.25;color:#111411;">New Contact Inquiry</h1>
          <p style="margin:0 0 24px;font-size:15px;line-height:1.65;color:#555b55;">A new inquiry has been submitted through the Velnix Solutions website.</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f7f8f5;border-left:4px solid #b6ff00;">
            <tr><td style="padding:20px;">
              <p style="margin:0 0 10px;font-size:13px;color:#555b55;"><strong style="color:#111411;">Name:</strong> ${escapeHtml(details.name)}</p>
              <p style="margin:0 0 10px;font-size:13px;color:#555b55;"><strong style="color:#111411;">Email:</strong> ${escapeHtml(details.email)}</p>
              <p style="margin:0 0 10px;font-size:13px;color:#555b55;"><strong style="color:#111411;">Company:</strong> ${escapeHtml(details.company)}</p>
              <p style="margin:0;font-size:13px;color:#555b55;"><strong style="color:#111411;">Interest:</strong> ${escapeHtml(details.interest)}</p>
            </td></tr>
          </table>
          <h2 style="margin:28px 0 10px;font-size:16px;color:#111411;">Message</h2>
          <div style="padding:18px;background:#f7f8f5;border:1px solid #e3e5df;font-size:14px;line-height:1.65;color:#333833;white-space:pre-wrap;">${escapeHtml(details.message)}</div>
          <div style="margin-top:26px;">
            <a href="${replyUrl}" style="display:inline-block;padding:13px 18px;background:#b6ff00;color:#0b0d0b;text-decoration:none;font-size:14px;font-weight:800;">Reply to ${escapeHtml(details.name)}</a>
          </div>
          <p style="margin:26px 0 0;font-size:12px;line-height:1.6;color:#6d736d;">Source: Velnix Solutions Website<br>Status: New Inquiry</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
};

const buildTextEmail = (details: ReturnType<typeof getContactDetails>) =>
  `NEW WEBSITE CONTACT INQUIRY

A new inquiry has been submitted through the Velnix Solutions website.

CONTACT DETAILS

Name: ${details.name}
Email: ${details.email}
Company: ${details.company}
Interest: ${details.interest}

MESSAGE

${details.message}

Source: Velnix Solutions Website
Status: New Inquiry`;

const getBearerToken = (request: Request) =>
  request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "").trim() ?? "";

const getJwtRole = (token: string) => {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
    return JSON.parse(decoded).role ?? null;
  } catch {
    return null;
  }
};

const isAdminRole = (role: unknown) =>
  role === "super_admin" || role === "admin";

serve(async (request) => {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const resendApiKey = Deno.env.get("RESEND_API_KEY");
  const notificationEmail = Deno.env.get("NOTIFICATION_EMAIL");
  const emailFrom = Deno.env.get("EMAIL_FROM");

  if (!supabaseUrl || !serviceRoleKey || !anonKey) {
    return jsonResponse({ error: "Supabase configuration is missing" }, 500);
  }

  let payload: WebhookPayload & { inquiry_id?: string };
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const bearerToken = getBearerToken(request);
  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let inquiryId = payload.inquiry_id ?? payload.record?.id;
  let contactRecord = payload.record;
  if (payload.type === "INSERT" && payload.table === "Contact Us") {
    if (getJwtRole(bearerToken) !== "service_role") {
      return jsonResponse({ error: "Service role access required" }, 401);
    }
  } else if (payload.inquiry_id) {
    const { data: userData, error: userError } = await serviceClient.auth.getUser(bearerToken);
    if (userError || !userData.user || !isAdminRole(userData.user.app_metadata?.role)) {
      return jsonResponse({ error: "Administrator access required" }, 403);
    }

    const userClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: `Bearer ${bearerToken}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error: retryError } = await userClient.rpc(
      "admin_retry_contact_notification",
      { p_inquiry_id: payload.inquiry_id },
    );
    if (retryError) {
      return jsonResponse({ error: "Could not prepare notification retry" }, 403);
    }
  } else {
    return jsonResponse({ error: "Unsupported webhook payload" }, 400);
  }

  if (!inquiryId) {
    return jsonResponse({ error: "Inquiry ID is missing" }, 400);
  }

  if (!contactRecord) {
    const { data, error } = await serviceClient
      .from("Contact Us")
      .select("id, first_name, last_name, email, company_organization, subject, message")
      .eq("id", inquiryId)
      .single();
    if (error || !data) {
      return jsonResponse({ error: "Contact inquiry was not found" }, 404);
    }
    contactRecord = data;
  }

  const claimToken = crypto.randomUUID();
  const { data: claimed, error: claimError } = await serviceClient.rpc(
    "claim_contact_notification",
    { p_inquiry_id: inquiryId, p_claim_token: claimToken },
  );
  if (claimError) {
    return jsonResponse({ error: "Could not claim notification" }, 500);
  }
  if (!claimed) {
    return jsonResponse({ success: true, duplicate: true });
  }

  const details = getContactDetails(contactRecord);
  if (!details.email || !details.name) {
    await serviceClient.rpc("fail_contact_notification", {
      p_inquiry_id: inquiryId,
      p_claim_token: claimToken,
      p_error_details: "Contact inquiry is missing required customer details",
    });
    return jsonResponse({ error: "Contact inquiry details are invalid" }, 400);
  }

  if (!resendApiKey || !notificationEmail || !emailFrom) {
    await serviceClient.rpc("fail_contact_notification", {
      p_inquiry_id: inquiryId,
      p_claim_token: claimToken,
      p_error_details: "Email provider configuration is incomplete",
    });
    return jsonResponse({ error: "Email provider configuration is incomplete" }, 500);
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [notificationEmail],
        reply_to: details.email,
        subject: "New Contact Inquiry – Velnix Solutions",
        html: buildEmailHtml(details),
        text: buildTextEmail(details),
      }),
    });

    const providerResult = await resendResponse.json().catch(() => ({}));
    if (!resendResponse.ok) {
      const providerMessage = typeof providerResult.message === "string"
        ? providerResult.message
        : `Resend returned HTTP ${resendResponse.status}`;
      throw new Error(providerMessage);
    }

    const providerMessageId = typeof providerResult.id === "string"
      ? providerResult.id
      : null;
    if (!providerMessageId) {
      throw new Error("Resend response did not include a message ID");
    }

    await serviceClient.rpc("complete_contact_notification", {
      p_inquiry_id: inquiryId,
      p_claim_token: claimToken,
      p_provider_message_id: providerMessageId,
    });
    return jsonResponse({ success: true, provider_message_id: providerMessageId });
  } catch (error) {
    const errorDetails = error instanceof Error ? error.message : "Unknown email provider error";
    await serviceClient.rpc("fail_contact_notification", {
      p_inquiry_id: inquiryId,
      p_claim_token: claimToken,
      p_error_details: errorDetails,
    });
    return jsonResponse({ error: "Email notification failed" }, 500);
  }
});
