import { getServerSupabase } from "../server/supabase.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MAX_TEXT_LENGTH = 10_000;

function reply(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

function logFailure(error) {
  console.error("Contact submission failed.", {
    name: error instanceof Error ? error.name : "UnknownError",
    code: error && typeof error === "object" ? error.code : undefined,
  });
}

export default async function submitContact(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method Not Allowed" });
  }

  const contentLength = Number(req.headers?.["content-length"] || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return reply(res, 413, { error: "Request is too large." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (typeof body.website === "string" && body.website.trim()) {
    return reply(res, 200, { success: true });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const techStack = typeof body.techStack === "string" ? body.techStack.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!fullName || fullName.length > MAX_NAME_LENGTH) {
    return reply(res, 400, { error: "Please enter a valid name." });
  }
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return reply(res, 400, { error: "Please enter a valid email address." });
  }
  if (
    company.length > MAX_NAME_LENGTH ||
    techStack.length > 100 ||
    subject.length > 100 ||
    message.length > MAX_TEXT_LENGTH
  ) {
    return reply(res, 400, { error: "One or more fields are too long." });
  }
  if (body.terms !== true) {
    return reply(res, 400, { error: "Please agree to the terms and conditions." });
  }

  const nameParts = fullName.split(/\s+/);
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ") || firstName;
  const techStackLabel = subject || "General Inquiry";
  const combinedMessage = `[Tech Stack / Service: ${techStackLabel}]\n\n${
    message || "No additional project details provided."
  }`;

  try {
    const { error } = await getServerSupabase().from("Contact Us").insert({
      first_name: firstName,
      last_name: lastName,
      email,
      phone: null,
      subject: techStackLabel,
      message: combinedMessage,
      help_topic: techStack || "general",
      industry: "other",
      country: "Not Specified",
      company_organization: company || "Not Specified",
      newsletter_signup: true,
      agree_terms: true,
    });
    if (error) throw error;

    return reply(res, 200, { success: true });
  } catch (error) {
    logFailure(error);
    if (error?.code === "SUPABASE_SERVER_CONFIG_MISSING") {
      return reply(res, 503, {
        error: "Contact service is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the server environment.",
      });
    }
    return reply(res, 500, {
      error: "Could not submit right now. Please email info@velnixsolutions.com directly.",
    });
  }
}
