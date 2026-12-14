/**
 * Meta's `signed_request`: `<signature>.<payload>`, both base64url, the
 * signature an HMAC-SHA256 of the encoded payload keyed with the app secret.
 * The deauthorize and data deletion callbacks post one. Plain WebCrypto, so
 * the same code runs in a Worker, in Node 20+ and in the tests.
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const ALGORITHM = "HMAC-SHA256";

/** @param {string} value @returns {Uint8Array} */
const fromBase64Url = (value) => {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
};

/** @param {Uint8Array} bytes @returns {string} */
const toBase64Url = (bytes) =>
  btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

/** @param {string} secret @param {string} data @param {SubtleCrypto} subtle @returns {Promise<Uint8Array>} */
const hmac = async (secret, data, subtle) => {
  const key = await subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await subtle.sign("HMAC", key, encoder.encode(data)));
};

/**
 * Whether two byte strings are equal, in time that depends on their length
 * only, so a caller comparing a secret leaks nothing about where it differs.
 * @param {Uint8Array} a
 * @param {Uint8Array} b
 * @returns {boolean}
 */
export const constantTimeEqual = (a, b) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
};

/**
 * The payload of a `signed_request` whose signature `secret` produced, or
 * `null` when the value is malformed, the signature does not match, the
 * algorithm is not HMAC-SHA256 or the payload names no user.
 * @param {unknown} raw
 * @param {string | undefined} secret
 * @param {{ subtle?: SubtleCrypto }} [options]
 * @returns {Promise<{ user_id: string, algorithm: string, issued_at?: number } | null>}
 */
export const parseSignedRequest = async (raw, secret, { subtle = crypto.subtle } = {}) => {
  if (typeof raw !== "string" || !secret) return null;
  const parts = raw.trim().split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [encodedSignature, encodedPayload] = parts;
  /** @type {{ user_id?: unknown, algorithm?: unknown, issued_at?: unknown }} */
  let payload;
  /** @type {Uint8Array} */
  let signature;
  try {
    signature = fromBase64Url(encodedSignature);
    payload = JSON.parse(decoder.decode(fromBase64Url(encodedPayload)));
  } catch {
    return null;
  }
  if (!payload || typeof payload !== "object" || payload.algorithm !== ALGORITHM) return null;
  if (!constantTimeEqual(signature, await hmac(secret, encodedPayload, subtle))) return null;
  if (typeof payload.user_id !== "string" && typeof payload.user_id !== "number") return null;
  const userId = String(payload.user_id);
  if (!userId) return null;
  return typeof payload.issued_at === "number"
    ? { user_id: userId, algorithm: ALGORITHM, issued_at: payload.issued_at }
    : { user_id: userId, algorithm: ALGORITHM };
};

/**
 * The `signed_request` Meta would post for `payload`: the inverse of
 * `parseSignedRequest`, for tests and local tooling. `algorithm` defaults to
 * HMAC-SHA256 and a payload may override it.
 * @param {Record<string, unknown>} payload
 * @param {string} secret
 * @param {{ subtle?: SubtleCrypto }} [options]
 * @returns {Promise<string>}
 */
export const signRequest = async (payload, secret, { subtle = crypto.subtle } = {}) => {
  const encodedPayload = toBase64Url(encoder.encode(JSON.stringify({ algorithm: ALGORITHM, ...payload })));
  return `${toBase64Url(await hmac(secret, encodedPayload, subtle))}.${encodedPayload}`;
};
