import test from "node:test";
import assert from "node:assert/strict";
import submitContact from "../api/contact-submission.js";

let testProjectCounter = 0;

function createResponse() {
  return {
    headers: {},
    statusCode: 200,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

async function withSupabaseFetch(run, responseStatus = 201, responseBody = null) {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.SUPABASE_URL;
  const originalServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let requestUrl;
  let requestOptions;

  process.env.SUPABASE_URL = `https://supabase-contact-${++testProjectCounter}.example.test`;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  globalThis.fetch = async (input, options) => {
    requestUrl = new URL(input.toString());
    requestOptions = options;
    return new Response(
      responseBody === null ? null : JSON.stringify(responseBody),
      { status: responseStatus },
    );
  };

  try {
    await run(() => ({ requestUrl, requestOptions }));
  } finally {
    globalThis.fetch = originalFetch;
    if (originalUrl === undefined) {
      delete process.env.SUPABASE_URL;
    } else {
      process.env.SUPABASE_URL = originalUrl;
    }
    if (originalServiceRoleKey === undefined) {
      delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    } else {
      process.env.SUPABASE_SERVICE_ROLE_KEY = originalServiceRoleKey;
    }
  }
}

const validBody = {
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  company: "Analytical Engines",
  techStack: "custom-ai-engineering",
  subject: "Custom AI Engineering",
  message: "I would like to discuss a project.",
  terms: true,
};

test("contact submission validates before contacting Supabase", async () => {
  const res = createResponse();
  await submitContact(
    { method: "POST", headers: {}, body: { ...validBody, email: "invalid" } },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /valid email/i);
});

test("contact submission requires terms agreement", async () => {
  const res = createResponse();
  await submitContact(
    { method: "POST", headers: {}, body: { ...validBody, terms: false } },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /agree/i);
});

test("contact honeypot accepts the request without writing to Supabase", async () => {
  const res = createResponse();
  await submitContact(
    { method: "POST", headers: {}, body: { website: "bot-filled" } },
    res,
  );

  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, { success: true });
});

test("contact API only accepts POST requests", async () => {
  const res = createResponse();
  await submitContact({ method: "GET", headers: {}, body: {} }, res);

  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "POST");
});

test("contact submission writes validated fields server-side", async () => {
  await withSupabaseFetch(async (getRequest) => {
    const res = createResponse();
    await submitContact(
      { method: "POST", headers: {}, body: validBody },
      res,
    );

    const { requestUrl, requestOptions } = getRequest();
    const requestBody = JSON.parse(requestOptions.body);

    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.body, { success: true });
    assert.equal(requestUrl.pathname, "/rest/v1/Contact%20Us");
    assert.deepEqual(requestBody, {
      first_name: "Ada",
      last_name: "Lovelace",
      email: "ada@example.com",
      phone: null,
      subject: "Custom AI Engineering",
      message: "[Tech Stack / Service: Custom AI Engineering]\n\nI would like to discuss a project.",
      help_topic: "custom-ai-engineering",
      industry: "other",
      country: "Not Specified",
      company_organization: "Analytical Engines",
      newsletter_signup: true,
      agree_terms: true,
    });
  });
});

test("contact submission explains missing server credentials", async () => {
  const originalUrl = process.env.SUPABASE_URL;
  const originalServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const originalConsoleError = console.error;
  const res = createResponse();
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  console.error = () => {};

  try {
    await submitContact(
      { method: "POST", headers: {}, body: validBody },
      res,
    );
  } finally {
    console.error = originalConsoleError;
    if (originalUrl === undefined) {
      delete process.env.SUPABASE_URL;
    } else {
      process.env.SUPABASE_URL = originalUrl;
    }
    if (originalServiceRoleKey === undefined) {
      delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    } else {
      process.env.SUPABASE_SERVICE_ROLE_KEY = originalServiceRoleKey;
    }
  }

  assert.equal(res.statusCode, 503);
  assert.match(res.body.error, /SUPABASE_SERVICE_ROLE_KEY/);
});

test("contact submission returns the direct-email fallback when Supabase rejects the write", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    await withSupabaseFetch(async () => {
      const res = createResponse();
      await submitContact(
        { method: "POST", headers: {}, body: validBody },
        res,
      );

      assert.equal(res.statusCode, 500);
      assert.equal(
        res.body.error,
        "Could not submit right now. Please email info@velnixsolutions.com directly.",
      );
    }, 401, { code: "42501", message: "new row violates row-level security policy" });
  } finally {
    console.error = originalConsoleError;
  }
});
