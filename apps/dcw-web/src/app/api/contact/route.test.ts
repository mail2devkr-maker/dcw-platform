import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "./route.ts";

delete process.env.RESEND_API_KEY;

const validPayload = {
  name: "Alex Example",
  email: "alex@example.test",
  subject: "Product collaboration",
  body: "I would like to discuss a possible product collaboration with DCW.",
};

function restoreEnv(name: string, value: string | undefined) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

test("contact route reports unavailable delivery instead of claiming a send", async (t) => {
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const previousEmail = process.env.CONTACT_TO_EMAIL;
  t.after(() => {
    restoreEnv("CONTACT_WEBHOOK_URL", previousWebhook);
    restoreEnv("CONTACT_TO_EMAIL", previousEmail);
  });
  delete process.env.CONTACT_WEBHOOK_URL;
  delete process.env.CONTACT_TO_EMAIL;

  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload),
  }));

  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("contact route offers a mail draft without claiming the message was sent", async (t) => {
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const previousEmail = process.env.CONTACT_TO_EMAIL;
  t.after(() => {
    restoreEnv("CONTACT_WEBHOOK_URL", previousWebhook);
    restoreEnv("CONTACT_TO_EMAIL", previousEmail);
  });
  delete process.env.CONTACT_WEBHOOK_URL;
  process.env.CONTACT_TO_EMAIL = "hello@example.test";

  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload),
  }));
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.ok, true);
  assert.match(payload.mailto, /^mailto:/);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("contact route rejects malformed and oversized requests", async () => {
  const malformed = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: "{",
  }));
  const oversized = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ ...validPayload, body: "x".repeat(13_000) }),
  }));

  assert.equal(malformed.status, 400);
  assert.equal(oversized.status, 413);
});

test("contact route rejects non-JSON submissions before reading the body", async () => {
  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "name=Alex",
  }));

  assert.equal(response.status, 415);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("contact route rejects malformed webhook configuration without making a request", async (t) => {
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const previousEmail = process.env.CONTACT_TO_EMAIL;
  t.after(() => {
    restoreEnv("CONTACT_WEBHOOK_URL", previousWebhook);
    restoreEnv("CONTACT_TO_EMAIL", previousEmail);
  });
  process.env.CONTACT_WEBHOOK_URL = "javascript:alert(1)";
  delete process.env.CONTACT_TO_EMAIL;

  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload),
  }));

  assert.equal(response.status, 502);
  assert.equal((await response.json()).ok, false);
});

test("contact route stops reading an oversized streamed body as soon as it crosses the limit", async () => {
  let chunksRead = 0;
  let cancelled = false;
  const body = new ReadableStream<Uint8Array>(
    {
      pull(controller) {
        chunksRead += 1;
        controller.enqueue(new Uint8Array(chunksRead === 1 ? 8_000 : 5_000));
      },
      cancel() {
        cancelled = true;
      },
    },
    { highWaterMark: 0 },
  );

  const response = await POST({ headers: new Headers({ "content-type": "application/json" }), body } as Request);

  assert.equal(response.status, 413);
  assert.equal(chunksRead, 2);
  assert.equal(cancelled, true);
});

test("contact route reports webhook non-2xx responses without claiming delivery", async (t) => {
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const previousEmail = process.env.CONTACT_TO_EMAIL;
  const previousFetch = globalThis.fetch;
  t.after(() => {
    restoreEnv("CONTACT_WEBHOOK_URL", previousWebhook);
    restoreEnv("CONTACT_TO_EMAIL", previousEmail);
    globalThis.fetch = previousFetch;
  });
  process.env.CONTACT_WEBHOOK_URL = "https://hooks.example.test/contact";
  delete process.env.CONTACT_TO_EMAIL;
  globalThis.fetch = async () => new Response("unavailable", { status: 503 });

  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload),
  }));

  assert.equal(response.status, 502);
  assert.equal((await response.json()).ok, false);
});

test("contact route reports webhook network failures without claiming delivery", async (t) => {
  const previousWebhook = process.env.CONTACT_WEBHOOK_URL;
  const previousEmail = process.env.CONTACT_TO_EMAIL;
  const previousFetch = globalThis.fetch;
  t.after(() => {
    restoreEnv("CONTACT_WEBHOOK_URL", previousWebhook);
    restoreEnv("CONTACT_TO_EMAIL", previousEmail);
    globalThis.fetch = previousFetch;
  });
  process.env.CONTACT_WEBHOOK_URL = "https://hooks.example.test/contact";
  delete process.env.CONTACT_TO_EMAIL;
  globalThis.fetch = async () => { throw new Error("simulated timeout"); };

  const response = await POST(new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(validPayload),
  }));

  assert.equal(response.status, 502);
  assert.equal((await response.json()).ok, false);
});

function useResend(t: { after: (fn: () => void) => void }, fetchStub: typeof fetch) {
  const names = ["CONTACT_WEBHOOK_URL", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL", "RESEND_API_KEY"];
  const previous = names.map((name) => [name, process.env[name]] as const);
  const previousFetch = globalThis.fetch;
  const previousError = console.error;
  t.after(() => {
    for (const [name, value] of previous) restoreEnv(name, value);
    globalThis.fetch = previousFetch;
    console.error = previousError;
  });
  delete process.env.CONTACT_WEBHOOK_URL;
  delete process.env.CONTACT_FROM_EMAIL;
  process.env.CONTACT_TO_EMAIL = "owner@example.test";
  process.env.RESEND_API_KEY = "test-key";
  globalThis.fetch = fetchStub;
  const logged: string[] = [];
  console.error = (...parts: unknown[]) => { logged.push(parts.join(" ")); };
  return logged;
}

function contactRequest(visitor: string, payload: object = validPayload) {
  return new Request("https://dcw.co.in/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": visitor },
    body: JSON.stringify(payload),
  });
}

test("contact route sends through Resend without exposing the owner's address", async (t) => {
  const calls: { url: string; init: RequestInit | undefined }[] = [];
  useResend(t, async (url, init) => {
    calls.push({ url: String(url), init });
    return Response.json({ id: "sent" });
  });

  const response = await POST(contactRequest("192.0.2.1", { ...validPayload, subject: "Hello\r\nBcc: x@example.test" }));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.url, "https://api.resend.com/emails");
  assert.equal(new Headers(calls[0]?.init?.headers).get("authorization"), "Bearer test-key");
  const sent = JSON.parse(String(calls[0]?.init?.body));
  assert.deepEqual(sent.to, ["owner@example.test"]);
  assert.equal(sent.reply_to, validPayload.email);
  assert.equal(sent.subject, "DCW website: Hello Bcc: x@example.test");
  assert.ok(sent.text.includes(validPayload.body));
});

test("contact route does not claim delivery when Resend refuses or is unreachable", async (t) => {
  const logged = useResend(t, async () => new Response("no", { status: 403 }));
  const refused = await POST(contactRequest("192.0.2.2"));
  globalThis.fetch = async () => { throw new Error("simulated timeout"); };
  const unreachable = await POST(contactRequest("192.0.2.2"));

  for (const response of [refused, unreachable]) {
    assert.equal(response.status, 502);
    const text = await response.text();
    assert.equal(JSON.parse(text).ok, false);
    assert.ok(!text.includes("owner@example.test"));
  }
  assert.equal(logged.length, 2);
  assert.ok(!logged.join(" ").includes(validPayload.email) && !logged.join(" ").includes("test-key"));
});

test("contact route slows repeated sends from one visitor", async (t) => {
  let sends = 0;
  useResend(t, async () => { sends += 1; return Response.json({ id: "sent" }); });
  for (let i = 0; i < 5; i += 1) assert.equal((await POST(contactRequest("192.0.2.3"))).status, 200);
  assert.equal((await POST(contactRequest("192.0.2.3"))).status, 429);
  assert.equal((await POST(contactRequest("192.0.2.4"))).status, 200);
  assert.equal(sends, 6);
});
