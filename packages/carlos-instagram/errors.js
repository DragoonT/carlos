/**
 * Graph errors as values the publish pipeline and the queue can act on.
 * `normalizeGraphError` turns an `{ error }` body into an `InstagramError`;
 * `classifyError` names what went wrong (`kind`) and whether trying again
 * later can succeed (`retryable`), from the Graph code and subcode pair first,
 * then the code alone, then the HTTP status.
 */

/** @import { InstagramErrorKind, ErrorClassification, GraphErrorBody } from "./types.ts" */

/** @type {ReadonlyMap<number, InstagramErrorKind>} */
const BY_SUBCODE = new Map([
  [2207042, "quota"],
  [2207051, "spam"],
  [2207050, "restricted"],
  [2207003, "media-fetch"],
  [2207052, "media-fetch"],
  [2207005, "media-format"],
  [2207026, "media-format"],
  [2207004, "media-size"],
  [2207009, "aspect-ratio"],
  [2207010, "caption"],
  [2207028, "carousel"],
  [2207027, "container"],
  [2207008, "container"],
  [2207001, "transient"],
  [2207032, "transient"],
  [2207053, "transient"],
]);

/** @type {ReadonlyMap<number, InstagramErrorKind>} */
const BY_CODE = new Map([
  [-2, "transient"],
  [-1, "transient"],
  [1, "transient"],
  [2, "transient"],
  [4, "rate-limit"],
  [17, "rate-limit"],
  [32, "rate-limit"],
  [613, "rate-limit"],
  [9, "quota"],
  [10, "auth"],
  [102, "auth"],
  [190, "auth"],
  [25, "restricted"],
  [368, "restricted"],
  [24, "container"],
  [9007, "container"],
  [9004, "media-fetch"],
  [36000, "media-size"],
  [36001, "media-format"],
  [36003, "aspect-ratio"],
  [36004, "caption"],
  [352, "media-format"],
  [100, "params"],
]);

/** @type {ReadonlySet<InstagramErrorKind>} */
const RETRYABLE_KINDS = new Set(["transient", "rate-limit", "quota"]);

const RETRYABLE_SUBCODES = new Set([2207003, 2207027, 2207008]);

const RETRYABLE_CODES = new Set([9007, 24]);

/** @param {number} code @returns {InstagramErrorKind | undefined} */
const codeKind = (code) => {
  if (code >= 200 && code < 300) return "auth";
  if (code >= 80001 && code <= 80014) return "rate-limit";
  return BY_CODE.get(code);
};

/** @param {number} status @returns {InstagramErrorKind | undefined} */
const statusKind = (status) => {
  if (status === 429) return "rate-limit";
  if (status === 401 || status === 403) return "auth";
  if (status >= 500) return "transient";
  if (status === 400) return "params";
  return undefined;
};

/** @param {unknown} value @returns {number | undefined} */
const asNumber = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && /^-?\d+$/.test(value)) return Number(value);
  return undefined;
};

/**
 * Name a failure and say whether a later attempt can succeed. An error that
 * already carries a `kind` and a `retryable` flag (an `InstagramError`, or a
 * `PublishFailure` read back from the queue) keeps them. A Graph error is
 * looked up by subcode, then code, then HTTP status. A `TypeError` is what
 * `fetch` throws when the network fails, so it is `transient`; anything else
 * is `unknown` and not retried.
 * @param {unknown} err
 * @returns {ErrorClassification}
 */
export const classifyError = (err) => {
  if (!err || typeof err !== "object") return { kind: "unknown", retryable: false };
  const shape = /** @type {{ kind?: unknown, retryable?: unknown, code?: unknown, subcode?: unknown, status?: unknown }} */ (err);
  if (typeof shape.kind === "string" && typeof shape.retryable === "boolean")
    return { kind: /** @type {InstagramErrorKind} */ (shape.kind), retryable: shape.retryable };
  const code = asNumber(shape.code);
  const subcode = asNumber(shape.subcode);
  const status = asNumber(shape.status);
  const kind =
    (subcode === undefined ? undefined : BY_SUBCODE.get(subcode)) ??
    (code === undefined ? undefined : codeKind(code)) ??
    (status === undefined ? undefined : statusKind(status));
  if (kind)
    return {
      kind,
      retryable:
        RETRYABLE_KINDS.has(kind) ||
        (subcode !== undefined && RETRYABLE_SUBCODES.has(subcode)) ||
        (subcode === undefined && code !== undefined && RETRYABLE_CODES.has(code)),
    };
  if (err instanceof TypeError) return { kind: "transient", retryable: true };
  return { kind: "unknown", retryable: false };
};

/** A failed Graph call, or a publish step that failed on Instagram's side. */
export class InstagramError extends Error {
  /**
   * `kind` and `retryable` in `detail` override the classification, for the
   * failures Graph reports as a status rather than an error body (a container
   * that ends in `ERROR`, a poll that runs out of time).
   * @param {string} message
   * @param {{ code?: number, subcode?: number, type?: string, fbtraceId?: string, status?: number, kind?: InstagramErrorKind, retryable?: boolean, cause?: unknown }} [detail]
   */
  constructor(message, detail = {}) {
    super(message);
    this.name = "InstagramError";
    /** @type {number | undefined} */
    this.code = detail.code;
    /** @type {number | undefined} */
    this.subcode = detail.subcode;
    /** @type {string | undefined} */
    this.type = detail.type;
    /** @type {string | undefined} */
    this.fbtraceId = detail.fbtraceId;
    /** @type {number | undefined} */
    this.status = detail.status;
    if (detail.cause !== undefined) this.cause = detail.cause;
    const classified = classifyError(this);
    /** @type {InstagramErrorKind} */
    this.kind = detail.kind ?? classified.kind;
    /** @type {boolean} */
    this.retryable = detail.retryable ?? classified.retryable;
  }
}

/**
 * The `InstagramError` a response body carries, or `null` when it carries
 * none. Reads Graph's `{ error: { message, type, code, error_subcode,
 * fbtrace_id } }` and the `{ error_type, code, error_message }` shape the
 * `api.instagram.com` token endpoint answers with.
 * @param {unknown} body
 * @param {number} [status]
 * @returns {InstagramError | null}
 */
export const normalizeGraphError = (body, status) => {
  if (!body || typeof body !== "object") return null;
  const wire = /** @type {{ error?: unknown, error_type?: unknown, error_message?: unknown, code?: unknown }} */ (body);
  if (wire.error && typeof wire.error === "object") {
    const error = /** @type {GraphErrorBody} */ (wire.error);
    return new InstagramError(error.message || `Instagram request failed${status ? ` (HTTP ${status})` : ""}`, {
      code: asNumber(error.code),
      subcode: asNumber(error.error_subcode),
      type: error.type,
      fbtraceId: error.fbtrace_id,
      status,
    });
  }
  if (typeof wire.error_type === "string" || typeof wire.error_message === "string")
    return new InstagramError(String(wire.error_message ?? wire.error_type), {
      code: asNumber(wire.code),
      type: typeof wire.error_type === "string" ? wire.error_type : undefined,
      status,
    });
  return null;
};
