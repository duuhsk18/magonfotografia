/**
 * Admin auth for the secret-link panel.
 *
 * Model (chosen: link-only, no password):
 *  - A long high-entropy ADMIN_TOKEN lives ONLY in env (never in git).
 *  - The secret link is /painel/k/<ADMIN_TOKEN>. Opening it (middleware) validates
 *    the token in constant time and swaps it for a signed, httpOnly session cookie,
 *    so the token stops appearing in the URL on later requests.
 *  - The cookie is an HMAC(secret, expiry) value — it cannot be forged without
 *    ADMIN_SESSION_SECRET and it expires.
 *
 * Runs in both the Edge (middleware) and Node (route handlers) runtimes, so it
 * uses the Web Crypto API (globalThis.crypto), available in both.
 */

export const ADMIN_COOKIE = "magon_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12h
const encoder = new TextEncoder();

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return out === 0;
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

export function getAdminToken(): string {
  return process.env.ADMIN_TOKEN ?? "";
}

function getSessionSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_TOKEN || "";
}

/** True when the panel is usable (token configured). */
export function isAdminConfigured(): boolean {
  return getAdminToken().length >= 16;
}

/** Constant-time check of a candidate token against ADMIN_TOKEN. */
export function checkToken(candidate: string): boolean {
  const token = getAdminToken();
  if (!token) return false;
  return timingSafeEqual(candidate, token);
}

/** Build a fresh signed session cookie value. */
export async function createSessionValue(): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const sig = await hmac(getSessionSecret(), String(exp));
  return `${exp}.${sig}`;
}

/** Verify a session cookie value: signature valid and not expired. */
export async function verifySessionValue(value: string | undefined | null): Promise<boolean> {
  if (!value) return false;
  // Never accept a session when the secrets aren't configured: an empty/short
  // secret would let the cookie be forged. This keeps the panel safely inert
  // (everything 404s) until ADMIN_TOKEN / ADMIN_SESSION_SECRET are set.
  if (!isAdminConfigured() || getSessionSecret().length < 16) return false;
  const dot = value.indexOf(".");
  if (dot <= 0) return false;
  const expStr = value.slice(0, dot);
  const sig = value.slice(dot + 1);
  const exp = Number.parseInt(expStr, 10);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await hmac(getSessionSecret(), expStr);
  return timingSafeEqual(sig, expected);
}

export const SESSION_MAX_AGE = SESSION_TTL_SECONDS;
