import test from "node:test";
import assert from "node:assert/strict";
import createBlogAccount from "../api/create-blog-account.js";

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

async function withSupabaseFetch(run) {
  const originalFetch = globalThis.fetch;
  const originalUrl = process.env.SUPABASE_URL;
  const originalServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const requests = [];

  process.env.SUPABASE_URL = `https://supabase-blog-account-${++testProjectCounter}.example.test`;
  process.env.SUPABASE_SERVICE_ROLE_KEY = "test-service-role-key";
  globalThis.fetch = async (input, options) => {
    const requestUrl = new URL(input.toString());
    requests.push({ requestUrl, requestOptions: options });

    if (requestUrl.pathname === "/auth/v1/user") {
      return new Response(JSON.stringify({
        id: "current-user",
        email: "owner@example.com",
        aud: "authenticated",
        role: "authenticated",
      }), { status: 200 });
    }

    if (requestUrl.pathname === "/auth/v1/admin/users") {
      return new Response(JSON.stringify({
        id: "new-user",
        email: "new@example.com",
        aud: "authenticated",
        role: "authenticated",
      }), { status: 200 });
    }

    return new Response(JSON.stringify({ message: "Unexpected request" }), { status: 404 });
  };

  try {
    await run(requests);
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

test("blog account API requires authentication", async () => {
  const res = createResponse();
  await createBlogAccount(
    { method: "POST", headers: {}, body: { email: "new@example.com", password: "password123" } },
    res,
  );

  assert.equal(res.statusCode, 401);
  assert.match(res.body.error, /sign in/i);
});

test("blog account API validates account fields", async () => {
  const res = createResponse();
  await createBlogAccount(
    {
      method: "POST",
      headers: { authorization: "Bearer current-token" },
      body: { email: "invalid", password: "short" },
    },
    res,
  );

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /valid email/i);
});

test("blog account API creates an account without changing the current session", async () => {
  await withSupabaseFetch(async (requests) => {
    const res = createResponse();
    await createBlogAccount(
      {
        method: "POST",
        headers: { authorization: "Bearer current-token" },
        body: { email: "NEW@example.com", password: "password123" },
      },
      res,
    );

    assert.equal(res.statusCode, 201);
    assert.deepEqual(res.body, {
      account: { id: "new-user", email: "new@example.com" },
    });
    assert.equal(requests.length, 2);
    assert.equal(requests[0].requestUrl.pathname, "/auth/v1/user");
    assert.equal(requests[1].requestUrl.pathname, "/auth/v1/admin/users");
    assert.equal(requests[1].requestOptions.method, "POST");
    assert.deepEqual(JSON.parse(requests[1].requestOptions.body), {
      email: "new@example.com",
      password: "password123",
      email_confirm: true,
      app_metadata: { role: "admin" },
    });
  });
});
