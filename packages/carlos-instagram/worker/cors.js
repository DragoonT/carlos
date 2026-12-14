/**
 * @file CORS for the worker: an allowed origin is echoed back, a preflight
 * answers with the methods and headers the media upload uses. No imports, so
 * it runs in the Worker, in Node and in the tests.
 */

export const SHELL_ORIGIN = "https://appassets.androidplatform.net";

export const IOS_SHELL_ORIGIN = "app://localhost";

/** @param {{ ALLOWED_ORIGINS?: string } | undefined} env */
const allowlist = (env) => [
  SHELL_ORIGIN,
  IOS_SHELL_ORIGIN,
  ...(env?.ALLOWED_ORIGINS ? env.ALLOWED_ORIGINS.split(",").map((value) => value.trim()).filter(Boolean) : []),
];

/** @param {string | null | undefined} origin @param {{ ALLOWED_ORIGINS?: string } | undefined} env */
export const allowedOrigin = (origin, env) => {
  const list = allowlist(env);
  if (list.includes("*")) return "*";
  return origin && list.includes(origin) ? origin : null;
};

/** @param {Request} request @param {{ ALLOWED_ORIGINS?: string } | undefined} env */
export const corsOrigin = (request, env) => allowedOrigin(request.headers.get("Origin"), env);

/** @param {string | null} origin @returns {Record<string, string>} */
export const allowHeaders = (origin) =>
  origin === "*"
    ? { "Access-Control-Allow-Origin": "*" }
    : origin
      ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true", Vary: "Origin" }
      : {};

/** @param {string | null | undefined} requested @returns {Record<string, string>} */
export const preflightHeaders = (requested) => ({
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": requested || "content-type, authorization",
  "Access-Control-Max-Age": "86400",
});

/** @param {Request} request @param {{ ALLOWED_ORIGINS?: string } | undefined} env */
export const preflight = (request, env) =>
  new Response(null, {
    status: 204,
    headers: { ...allowHeaders(corsOrigin(request, env)), ...preflightHeaders(request.headers.get("Access-Control-Request-Headers")) },
  });
