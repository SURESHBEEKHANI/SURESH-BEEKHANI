import test from "node:test";
import assert from "node:assert/strict";
import subscribeNewsletter from "../api/subscribe-newsletter.js";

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

async function withSupabaseFetch(responseBody, run, status = 200) {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.SUPABASE_URL;
  const originalServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let requestUrl;
  let requestOptions;

  process.env.SUPABASE_URL = `https://supabase-${++testProjectCounter}.example.test`;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  globalThis.fetch = async (input, options) => {
    requestUrl = new URL(input.toString());
    requestOptions = options;
    return new Response(JSON.stringify(responseBody), {
      status,
      headers: { "Content-Type": "application/json" },
    });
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

test("newsletter subscription rejects invalid email before contacting Supabase", async () => {
  const res = createResponse();
  await subscribeNewsletter(
    { method: "POST", headers: {}, body: { email: "not-an-email", source: "footer" } },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /valid email/i);
  assert.equal(res.headers["Cache-Control"], "no-store");
});

test("newsletter subscription rejects unknown source before contacting Supabase", async () => {
  const res = createResponse();
  await subscribeNewsletter(
    { method: "POST", headers: {}, body: { email: "reader@example.com", source: "unknown" } },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /source/i);
});

test("newsletter honeypot does not write subscriber data", async () => {
  const res = createResponse();
  await subscribeNewsletter(
    { method: "POST", headers: {}, body: { website: "bot-filled" } },
    res,
  );

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
});

test("newsletter API only accepts POST requests", async () => {
  const res = createResponse();
  await subscribeNewsletter({ method: "GET", headers: {}, body: {} }, res);

  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "POST");
});

test("newsletter subscription does not create unsubscribe tokens", async () => {
  await withSupabaseFetch(true, async (getRequest) => {
    const res = createResponse();
    await subscribeNewsletter(
      { method: "POST", headers: {}, body: { email: " Reader@Example.com ", source: "footer" } },
      res,
    );

    const { requestUrl, requestOptions } = getRequest();
    const requestBody = JSON.parse(requestOptions.body);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.alreadySubscribed, false);
    assert.equal(res.body.unsubscribeUrl, undefined);
    assert.equal(requestUrl.pathname, "/rest/v1/rpc/subscribe_newsletter");
    assert.deepEqual(requestBody, {
      p_email: "reader@example.com",
      p_source: "footer",
    });
  });
});

test("newsletter subscription reports an existing active subscriber", async () => {
  await withSupabaseFetch(false, async () => {
    const res = createResponse();
    await subscribeNewsletter(
      { method: "POST", headers: {}, body: { email: "reader@example.com", source: "blogs" } },
      res,
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.alreadySubscribed, true);
    assert.equal(res.body.unsubscribeUrl, undefined);
  });
});

test("newsletter subscription identifies missing Supabase server credentials", async () => {
  const originalUrl = process.env.SUPABASE_URL;
  const originalServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const originalConsoleError = console.error;
  const res = createResponse();

  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  console.error = () => {};

  try {
    await subscribeNewsletter(
      { method: "POST", headers: {}, body: { email: "reader@example.com", source: "footer" } },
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

test("newsletter subscription explains stale Supabase RPC signatures", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    await withSupabaseFetch(
      { code: "PGRST202", message: "Function signature not found." },
      async () => {
        const res = createResponse();
        await subscribeNewsletter(
          { method: "POST", headers: {}, body: { email: "reader@example.com", source: "footer" } },
          res,
        );

        assert.equal(res.statusCode, 503);
        assert.match(res.body.error, /redeploy the latest version/i);
      },
      404,
    );
  } finally {
    console.error = originalConsoleError;
  }
});
