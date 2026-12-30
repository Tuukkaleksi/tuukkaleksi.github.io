import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendContactEmail } from "@/lib/contact/email";
import { MAX_TOKEN_AGE_MS, MIN_SUBMIT_MS } from "@/lib/contact/shared";
import { GET, POST } from "./route";

vi.mock("@/lib/contact/email", () => ({ sendContactEmail: vi.fn() }));

const fields = {
  name: "Example Visitor",
  email: "hello@example.com",
  subject: "Project inquiry",
  message: "I would like to discuss a website project.",
  locale: "en",
};

let visitor = 0;

async function issue() {
  const response = GET();
  expect(response.headers.get("cache-control")).toContain("no-store");
  return (await response.json()).formToken as string;
}

function submit(formToken: string, extra = {}) {
  return POST(new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-real-ip": `192.0.2.${visitor}` },
    body: JSON.stringify({ ...fields, formToken, ...extra }),
  }));
}

describe("contact form", () => {
  beforeEach(() => {
    visitor += 1;
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.stubEnv("CONTACT_FORM_SECRET", "test-only");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("issues distinct, uncached sessions and accepts a fresh one after expiry", async () => {
    const first = await issue();
    expect(await issue()).not.toBe(first);
    expect((await submit(first)).status).toBe(403);
    vi.setSystemTime(Date.now() + MAX_TOKEN_AGE_MS + 1);
    expect((await submit(first)).status).toBe(403);
    const fresh = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    expect((await submit(fresh)).status).toBe(200);
    expect(sendContactEmail).toHaveBeenCalledExactlyOnceWith({ ...fields, formToken: fresh });
  });

  it("does not issue tokens without a configured secret", async () => {
    vi.stubEnv("CONTACT_FORM_SECRET", "");
    expect(await issue()).toBeNull();
  });

  it("rejects malformed or edited sessions", async () => {
    const token = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    for (const invalid of [token + "x", token.slice(0, -1), token.replace(/\.[a-f0-9]+\./, `.${"0".repeat(32)}.`)]) {
      expect((await submit(invalid)).status).toBe(403);
    }
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it.each([
    [{ company: "bot" }, "BOT_DETECTED"],
    [{ email: "invalid" }, "EMAIL_INVALID"],
    [{ message: "too short" }, "MESSAGE_TOO_SHORT"],
    [{ subject: "<script>" }, "SCRIPT_NOT_ALLOWED"],
    [{ message: "Visit our limited offer https://example.com" }, "SPAM_DETECTED"],
  ])("returns an error for %j without sending mail", async (extra, code) => {
    const token = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    const response = await submit(token, extra);
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ ok: false, error: code });
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("returns a retryable error if Turnstile is unavailable", async () => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "test-site");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "test-secret");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const token = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    const response = await submit(token, { turnstileToken: "example" });
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ error: "TURNSTILE_FAILED" });
    expect(sendContactEmail).not.toHaveBeenCalled();
  });

  it("limits submissions per visitor and resets after the window", async () => {
    const token = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    for (let i = 0; i < 5; i++) expect((await submit(token)).status).toBe(200);
    const limited = await submit(token);
    expect(limited.status).toBe(429);
    expect(limited.headers.get("retry-after")).toBe("3600");
    vi.setSystemTime(Date.now() + 3_600_000);
    const fresh = await issue();
    vi.setSystemTime(Date.now() + MIN_SUBMIT_MS);
    expect((await submit(fresh)).status).toBe(200);
  });
});
