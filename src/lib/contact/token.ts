import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { MAX_TOKEN_AGE_MS, MIN_SUBMIT_MS } from "./shared";

function getSecret() {
  const secret = process.env.CONTACT_FORM_SECRET?.trim();
  if (!secret) return null;
  return secret;
}

export function createContactFormToken(): string | null {
  const secret = getSecret();
  if (!secret) return null;

  const issued = Date.now();
  const nonce = randomBytes(16).toString("hex");
  const payload = `${issued}.${nonce}`;
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyContactFormToken(token: string): boolean {
  const secret = getSecret();
  if (!secret) return false;

  const match = /^(\d+)\.([a-f0-9]{32})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return false;

  const [, issued, nonce, sig] = match;
  // Only trust the signed server timestamp, regardless of the visitor's clock.
  const age = Date.now() - Number(issued);
  if (age < MIN_SUBMIT_MS || age > MAX_TOKEN_AGE_MS) return false;

  const payload = `${issued}.${nonce}`;
  const expected = createHmac("sha256", secret).update(payload).digest();
  return timingSafeEqual(Buffer.from(sig, "hex"), expected);
}
