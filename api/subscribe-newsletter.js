import { getServerSupabase } from "../server/supabase.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SOURCES = new Set(["footer", "blogs"]);

function reply(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

function logFailure(error) {
  console.error("Newsletter subscription failed.", {
    name: error instanceof Error ? error.name : "UnknownError",
    code: error && typeof error === "object" ? error.code : undefined,
  });
}

export default async function subscribeNewsletter(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method Not Allowed" });
  }

  const contentLength = Number(req.headers?.["content-length"] || 0);
  if (contentLength > 2048) {
    return reply(res, 413, { error: "Request is too large." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (body.website) {
    return reply(res, 200, { success: true, alreadySubscribed: false });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const source = typeof body.source === "string" ? body.source : "";

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return reply(res, 400, { error: "Please enter a valid email address." });
  }
  if (!ALLOWED_SOURCES.has(source)) {
    return reply(res, 400, { error: "Invalid subscription source." });
  }

  try {
    const { data: subscribed, error } = await getServerSupabase().rpc(
      "subscribe_newsletter",
      {
        p_email: email,
        p_source: source,
      },
    );
    if (error) throw error;
    if (typeof subscribed !== "boolean") {
      throw new Error("Supabase returned an invalid subscription result.");
    }

    const alreadySubscribed = !subscribed;

    return reply(res, 200, {
      success: true,
      alreadySubscribed,
      message: alreadySubscribed
        ? "You are already subscribed."
        : "Subscribed successfully.",
    });
  } catch (error) {
    logFailure(error);
    if (error?.code === "SUPABASE_SERVER_CONFIG_MISSING") {
      return reply(res, 503, {
        error: "Newsletter service is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the server environment.",
      });
    }
    if (error?.code === "PGRST202") {
      return reply(res, 503, {
        error: "Newsletter API is out of date with Supabase. Restart the local server or redeploy the latest version.",
      });
    }
    return reply(res, 500, {
      error: "Could not subscribe right now. Please try again.",
    });
  }
}
