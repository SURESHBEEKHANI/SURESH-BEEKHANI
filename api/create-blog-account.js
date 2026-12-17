import { getServerSupabase } from "../server/supabase.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 72;

function reply(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(body);
}

function getAccessToken(req) {
  const authorization = req.headers?.authorization;
  if (typeof authorization !== "string") return null;

  const match = /^Bearer\s+(.+)$/i.exec(authorization.trim());
  return match?.[1]?.trim() || null;
}

function logFailure(error) {
  console.error("Blog account creation failed.", {
    name: error instanceof Error ? error.name : "UnknownError",
    code: error && typeof error === "object" ? error.code : undefined,
  });
}

export default async function createBlogAccount(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { error: "Method Not Allowed" });
  }

  const accessToken = getAccessToken(req);
  if (!accessToken) {
    return reply(res, 401, { error: "Sign in before creating an account." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return reply(res, 400, { error: "Enter a valid email address." });
  }
  if (
    password.length < MIN_PASSWORD_LENGTH ||
    password.length > MAX_PASSWORD_LENGTH
  ) {
    return reply(res, 400, {
      error: `Use a password between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
    });
  }

  try {
    const serverSupabase = getServerSupabase();
    const { data: { user }, error: authError } = await serverSupabase.auth.getUser(accessToken);
    if (authError || !user) {
      return reply(res, 401, { error: "Your session has expired. Sign in again." });
    }

    const { data, error } = await serverSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      app_metadata: { role: "admin" },
    });
    if (error) {
      if (
        error.code === "email_exists" ||
        error.code === "user_already_exists" ||
        error.status === 422
      ) {
        return reply(res, 409, { error: "An account already exists for this email." });
      }
      throw error;
    }

    return reply(res, 201, {
      account: {
        id: data.user.id,
        email: data.user.email,
      },
    });
  } catch (error) {
    logFailure(error);
    if (error?.code === "SUPABASE_SERVER_CONFIG_MISSING") {
      return reply(res, 503, {
        error: "Account creation is not configured. Set SUPABASE_SERVICE_ROLE_KEY on the server.",
      });
    }
    return reply(res, 500, { error: "Unable to create this account right now." });
  }
}
