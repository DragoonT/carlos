/**
 * The Instagram worker, runtime-neutral: it holds the Meta app secret and the
 * connected accounts' tokens in KV, does the OAuth code exchange, hosts media
 * on R2 at the public URLs Instagram fetches, proxies Graph calls so the phone
 * never holds a token, and answers Meta's deauthorize and data deletion
 * callbacks. The phone authenticates with its own device key.
 *
 * `sweepExpiredMedia` is what the cron trigger runs for hosted media;
 * `refreshDueAccounts` keeps long-lived tokens fresh under the same policy.
 */

import { createInstagramClient, GRAPH_VERSION } from "../client.js";
import { getAuthorizeUrl } from "../oauth.js";
import { SETUPS, MESSAGES_SCOPE } from "../setups.js";
import { expiryFrom, isExpired, shouldRefresh } from "../lib/token-policy.js";
import { allowHeaders, corsOrigin, preflight } from "./cors.js";
import { constantTimeEqual, parseSignedRequest } from "./signed-request.js";

/** @import { FetchLike, R2Bucket, StoredInstagramAccount, TokenResponse, WorkerEnv } from "../types.ts" */

/** How long hosted media stays public when `MEDIA_TTL_SECONDS` is unset: 48 hours. */
export const DEFAULT_MEDIA_TTL_SECONDS = 172800;

/** The upload types Instagram accepts, and the extension each is stored under. */
export const MEDIA_EXTENSIONS = Object.freeze({ "image/jpeg": "jpg", "video/mp4": "mp4", "video/quicktime": "mov" });

/** The largest upload per kind: 8 MiB for an image, 1 GiB for a video. */
export const MEDIA_MAX_BYTES = Object.freeze({ image: 8 * 1024 * 1024, video: 1024 * 1024 * 1024 });

const SETUP = SETUPS.instagram;
const ACCOUNTS_KEY = "accounts";
const STATE_PREFIX = "oauth:";
const STATE_TTL_SECONDS = 600;
const ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
const FILE_PATTERN = /^[A-Za-z0-9_-]{1,64}\.(?:jpg|mp4|mov)$/;
const MEDIA_CACHE_CONTROL = "public, max-age=300";
const encoder = new TextEncoder();

/** @param {Request} request @param {WorkerEnv} env @param {{ fetch?: FetchLike, waitUntil?: (promise: Promise<unknown>) => void, now?: () => number }} ctx */
const callOf = (request, env, ctx) => {
  const url = new URL(request.url);
  return {
    request,
    env,
    url,
    origin: corsOrigin(request, env),
    publicUrl: (env.PUBLIC_URL || url.origin).replace(/\/+$/, ""),
    /** @type {FetchLike} */
    fetch: ctx.fetch ?? ((input, init) => fetch(input, init)),
    /** @type {(promise: Promise<unknown>) => void} */
    waitUntil: ctx.waitUntil ?? ((promise) => void promise.catch(() => {})),
    now: ctx.now ?? Date.now,
  };
};

/** @param {ReturnType<typeof callOf>} call @param {unknown} data @param {number} [status] */
const json = (call, data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", ...allowHeaders(call.origin) } });

/** @param {unknown} data @param {number} status */
const publicJson = (data, status) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } });

/** @param {ReturnType<typeof callOf>} call @param {string[]} names */
const requireEnv = (call, names) => {
  const env = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (call.env));
  const missing = names.filter((name) => !env[name]);
  return missing.length ? json(call, { error: `The worker is missing ${missing.join(" and ")}` }, 500) : null;
};

/** @param {WorkerEnv} env @returns {number} */
const ttlSeconds = (env) => {
  const ttl = Number(env.MEDIA_TTL_SECONDS);
  return Number.isFinite(ttl) && ttl > 0 ? ttl : DEFAULT_MEDIA_TTL_SECONDS;
};

/** @param {Record<string, string> | undefined} customMetadata @returns {number | null} */
const expiryOf = (customMetadata) => {
  const at = Date.parse(customMetadata?.expiresAt ?? "");
  return Number.isNaN(at) ? null : at;
};

/** @param {Request} request @returns {string | null} */
const bearerOf = (request) => /^Bearer\s+(\S+)\s*$/i.exec(request.headers.get("Authorization") ?? "")?.[1] ?? null;

/**
 * Refuse unless the request carries the worker's device key. This is the only
 * credential the phone holds; Instagram's tokens never leave the worker.
 * @param {ReturnType<typeof callOf>} call
 * @returns {Response | null}
 */
const requireDevice = (call) => {
  const missing = requireEnv(call, ["INSTAGRAM_DEVICE_KEY"]);
  if (missing) return missing;
  const key = bearerOf(call.request) ?? "";
  if (!constantTimeEqual(encoder.encode(key), encoder.encode(call.env.INSTAGRAM_DEVICE_KEY)))
    return json(call, { error: "Authorization: Bearer <device key> is required" }, 401);
  return null;
};

/** @param {string} value @returns {string} */
const fileNameOf = (value) => {
  try {
    return decodeURIComponent(value).slice(0, 256);
  } catch {
    return value.slice(0, 256);
  }
};

/** @param {Request} request @returns {Promise<Record<string, unknown>>} */
const readJsonBody = async (request) => {
  const body = await request.json().catch(() => null);
  return body && typeof body === "object" && !Array.isArray(body) ? body : {};
};

/** @param {Response} response @returns {Promise<Record<string, unknown>>} */
const readGraph = async (response) => {
  const text = await response.text();
  if (!text) return {};
  try {
    const body = JSON.parse(text.replace(/"user_id"\s*:\s*(\d+)/g, '"user_id":"$1"'));
    return body && typeof body === "object" ? body : {};
  } catch {
    return { error: { message: `Instagram answered HTTP ${response.status} with a body that is not JSON` } };
  }
};

/** @param {Record<string, unknown>} body @param {Response} response @returns {Record<string, unknown> | null} */
const failureOf = (body, response) => {
  const { error, error_type: type, error_message: message } = body;
  if (error && typeof error === "object") return /** @type {Record<string, unknown>} */ (error);
  if (typeof type === "string" || typeof message === "string") {
    const code = Number(body.code);
    return {
      message: String(message ?? type),
      ...(Number.isFinite(code) ? { code } : {}),
      ...(typeof type === "string" ? { type } : {}),
    };
  }
  if (typeof error === "string")
    return { message: typeof body.error_description === "string" ? body.error_description : error };
  if (!response.ok) return { message: `Instagram answered HTTP ${response.status}` };
  return null;
};

const NO_TOKEN = Object.freeze({ message: "Instagram answered without an access token" });

/** @param {WorkerEnv} env @returns {Promise<StoredInstagramAccount[]>} */
const readAccounts = async (env) => {
  if (!env.ACCOUNTS) return [];
  const raw = await env.ACCOUNTS.get(ACCOUNTS_KEY);
  if (!raw) return [];
  try {
    const body = JSON.parse(raw);
    const rows = /** @type {Array<Record<string, unknown>>} */ (Array.isArray(body) ? body : Array.isArray(body?.accounts) ? body.accounts : []);
    return /** @type {StoredInstagramAccount[]} */ (/** @type {unknown} */ (rows.filter((row) => typeof row.id === "string" && typeof row.token === "string")));
  } catch {
    return [];
  }
};

/** @param {WorkerEnv} env @param {StoredInstagramAccount[]} accounts @returns {Promise<void>} */
const writeAccounts = async (env, accounts) => {
  if (!env.ACCOUNTS) throw new Error("The worker has no ACCOUNTS KV namespace bound");
  await env.ACCOUNTS.put(ACCOUNTS_KEY, JSON.stringify(accounts));
};

/** @param {StoredInstagramAccount} account */
const publicAccount = (account) => {
  const { token: _token, ...row } = account;
  return row;
};

/** @param {TokenResponse["permissions"]} permissions @param {readonly string[]} fallback @returns {string[]} */
const scopesOf = (permissions, fallback) => {
  const list = Array.isArray(permissions) ? permissions : String(permissions ?? "").split(",");
  const scopes = list.map((scope) => String(scope).trim()).filter(Boolean);
  return scopes.length ? scopes : [...fallback];
};

/**
 * Store a token as the account it belongs to, after reading `/me`. The
 * worker is the only place the token is written.
 * @param {ReturnType<typeof callOf>} call
 * @param {string} token
 * @param {{ permissions?: TokenResponse["permissions"], expiresIn?: number, pasted?: boolean, accountId?: string }} [extra]
 * @returns {Promise<{ account: StoredInstagramAccount } | { error: string }>}
 */
const adopt = async (call, token, { permissions, expiresIn, pasted = false, accountId } = {}) => {
  const client = createInstagramClient({ setup: SETUP, token, fetch: call.fetch, version: GRAPH_VERSION });
  /** @type {import("../types.ts").InstagramMe} */
  let me;
  try {
    me = await client.me();
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
  const id = String(me.user_id ?? me.id);
  if (!ID_PATTERN.test(id)) return { error: "Instagram answered an account id the worker cannot store" };
  if (accountId && id !== accountId) return { error: `That token belongs to @${me.username}, not to the account on file.` };
  const at = call.now();
  /** @type {StoredInstagramAccount} */
  const account = {
    id,
    username: me.username,
    name: me.name,
    accountType: me.account_type,
    profilePictureUrl: me.profile_picture_url,
    followersCount: me.followers_count,
    mediaCount: me.media_count,
    scopes: scopesOf(permissions, SETUP.scopes),
    setup: "instagram",
    connectedAt: new Date(at).toISOString(),
    expiresAt: expiryFrom(expiresIn, at),
    refreshedAt: new Date(at).toISOString(),
    status: "active",
    ...(pasted ? { pasted } : {}),
    token,
  };
  const accounts = await readAccounts(call.env);
  const next = accounts.some((row) => row.id === id) ? accounts.map((row) => (row.id === id ? account : row)) : [...accounts, account];
  await writeAccounts(call.env, next);
  return { account };
};

/** @param {ReturnType<typeof callOf>} call @param {string} token @returns {Promise<{ token: TokenResponse } | { error: Record<string, unknown> }>} */
const exchangeLongLived = async (call, token) => {
  const params = new URLSearchParams({
    grant_type: SETUP.exchangeGrant,
    client_secret: call.env.INSTAGRAM_APP_SECRET,
    access_token: token,
  });
  const response = await call.fetch(`${SETUP.graphHost}${SETUP.exchangePath}?${params}`);
  const body = await readGraph(response);
  const error = failureOf(body, response);
  if (error) return { error };
  if (typeof body.access_token !== "string") return { error: NO_TOKEN };
  return {
    token: {
      access_token: body.access_token,
      expires_in: typeof body.expires_in === "number" ? body.expires_in : undefined,
      token_type: "bearer",
    },
  };
};

/**
 * Trade an authorization code for a long-lived token with Meta. The app
 * secret stays here.
 * @param {ReturnType<typeof callOf>} call
 * @param {string} code
 * @param {string} redirectUri
 * @returns {Promise<{ token: TokenResponse, permissions?: TokenResponse["permissions"] } | { error: Record<string, unknown> }>}
 */
const exchangeCode = async (call, code, redirectUri) => {
  const missing = requireEnv(call, ["INSTAGRAM_APP_ID", "INSTAGRAM_APP_SECRET"]);
  if (missing) return { error: { message: "The worker is missing INSTAGRAM_APP_ID and INSTAGRAM_APP_SECRET" } };
  const response = await call.fetch(SETUP.tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({
      client_id: call.env.INSTAGRAM_APP_ID,
      client_secret: call.env.INSTAGRAM_APP_SECRET,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
      code: code.replace(/#_$/, ""),
    }).toString(),
  });
  const body = await readGraph(response);
  const error = failureOf(body, response);
  if (error) return { error };
  const first = Array.isArray(body.data) ? body.data[0] : body;
  const short = /** @type {Record<string, unknown>} */ (first && typeof first === "object" ? first : {});
  if (typeof short.access_token !== "string") return { error: NO_TOKEN };
  const exchanged = await exchangeLongLived(call, short.access_token);
  if ("error" in exchanged) return { error: exchanged.error };
  return {
    token: exchanged.token,
    permissions: /** @type {TokenResponse["permissions"]} */ (short.permissions),
  };
};

/** @param {ReturnType<typeof callOf>} call */
const listAccounts = async (call) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  if (!call.env.ACCOUNTS) return json(call, { error: "The worker has no ACCOUNTS KV namespace bound" }, 503);
  const accounts = await readAccounts(call.env);
  return json(call, { accounts: accounts.map(publicAccount) });
};

/** @param {ReturnType<typeof callOf>} call */
const connectToken = async (call) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  if (!call.env.ACCOUNTS) return json(call, { error: "The worker has no ACCOUNTS KV namespace bound" }, 503);
  const body = await readJsonBody(call.request);
  if (typeof body.access_token !== "string" || !body.access_token)
    return json(call, { error: "access_token is required" }, 400);
  const adopted = await adopt(call, body.access_token, { pasted: true });
  if ("error" in adopted) return json(call, { error: adopted.error }, 400);
  return json(call, { account: publicAccount(adopted.account) });
};

/** @param {ReturnType<typeof callOf>} call @param {string} id */
const disconnect = async (call, id) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  if (!call.env.ACCOUNTS) return json(call, { error: "The worker has no ACCOUNTS KV namespace bound" }, 503);
  if (!ID_PATTERN.test(id)) return json(call, { error: "Not found" }, 404);
  const accounts = await readAccounts(call.env);
  const next = accounts.filter((account) => account.id !== id);
  await writeAccounts(call.env, next);
  return json(call, { disconnected: accounts.length !== next.length });
};

/** @param {ReturnType<typeof callOf>} call @param {string} id */
const refreshAccount = async (call, id) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  const accounts = await readAccounts(call.env);
  const account = accounts.find((row) => row.id === id);
  if (!account) return json(call, { error: "Connect an Instagram account first." }, 404);
  try {
    const client = createInstagramClient({ setup: SETUP, token: account.token, fetch: call.fetch, version: GRAPH_VERSION, userId: account.id });
    const response = await client.refreshToken();
    if (!response.access_token) throw new Error("Instagram answered the refresh with no access token.");
    const at = call.now();
    /** @type {StoredInstagramAccount} */
    const updated = {
      ...account,
      token: response.access_token,
      expiresAt: expiryFrom(response.expires_in, at),
      refreshedAt: new Date(at).toISOString(),
      status: "active",
    };
    await writeAccounts(call.env, accounts.map((row) => (row.id === id ? updated : row)));
    return json(call, { account: publicAccount(updated) });
  } catch (error) {
    return json(call, { error: error instanceof Error ? error.message : String(error) }, 400);
  }
};

/**
 * Keep every stored token fresh under the same policy the source tool used:
 * refreshed once a day when under thirty days of life remain, marked expired
 * when its expiry passed. Only the accounts that changed are written.
 * @param {WorkerEnv} env
 * @param {FetchLike} [fetch]
 * @param {number} [now]
 * @returns {Promise<{ refreshed: number, expired: number }>}
 */
export const refreshDueAccounts = async (env, fetch = globalThis.fetch, now = Date.now()) => {
  if (!env.ACCOUNTS) return { refreshed: 0, expired: 0 };
  const accounts = await readAccounts(env);
  let refreshed = 0;
  let expired = 0;
  /** @type {StoredInstagramAccount[]} */
  const next = [];
  for (const account of accounts) {
    if (isExpired(account, now)) {
      if (account.status !== "expired") {
        next.push({ ...account, status: "expired" });
        expired += 1;
      } else next.push(account);
      continue;
    }
    if (!shouldRefresh(account, now)) {
      next.push(account);
      continue;
    }
    try {
      const client = createInstagramClient({ setup: SETUP, token: account.token, fetch, version: GRAPH_VERSION, userId: account.id });
      const response = await client.refreshToken();
      if (!response.access_token) throw new Error("no token");
      next.push({
        ...account,
        token: response.access_token,
        expiresAt: expiryFrom(response.expires_in, now),
        refreshedAt: new Date(now).toISOString(),
        status: "active",
      });
      refreshed += 1;
    } catch {
      next.push(account);
    }
  }
  if (refreshed || expired) await writeAccounts(env, next);
  return { refreshed, expired };
};

/** @param {ReturnType<typeof callOf>} call */
const oauthStart = async (call) => {
  const missing = requireEnv(call, ["INSTAGRAM_APP_ID"]);
  if (missing) return missing;
  if (!call.env.ACCOUNTS) return json(call, { error: "The worker has no ACCOUNTS KV namespace bound" }, 503);
  const state = crypto.randomUUID();
  await call.env.ACCOUNTS.put(`${STATE_PREFIX}${state}`, "1", { expirationTtl: STATE_TTL_SECONDS });
  const messages = call.url.searchParams.get("messages") === "1";
  const scopes = messages ? [...SETUP.scopes, MESSAGES_SCOPE] : SETUP.scopes;
  const url = getAuthorizeUrl({
    setup: SETUP,
    clientId: call.env.INSTAGRAM_APP_ID,
    redirectUri: `${call.publicUrl}/oauth/callback`,
    scopes,
    state,
  });
  return new Response(null, { status: 302, headers: { Location: url } });
};

/** @param {string} title @param {string} body */
const page = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem}</style>
</head>
<body>
<h1>${title}</h1>
<p>${body}</p>
</body>
</html>
`;

/** @param {ReturnType<typeof callOf>} call */
const oauthCallback = async (call) => {
  const state = call.url.searchParams.get("state") ?? "";
  const code = call.url.searchParams.get("code") ?? "";
  const error = call.url.searchParams.get("error_description") ?? call.url.searchParams.get("error") ?? "";
  if (!state || !call.env.ACCOUNTS) return new Response(page("Instagram could not connect", "The login came back without its state."), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  const stored = await call.env.ACCOUNTS.get(`${STATE_PREFIX}${state}`);
  await call.env.ACCOUNTS.delete(`${STATE_PREFIX}${state}`);
  if (!stored) return new Response(page("Instagram could not connect", "The login state is no longer valid. Start again from Posts."), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  if (error) return new Response(page("Instagram could not connect", error), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  if (!code) return new Response(page("Instagram could not connect", "The login came back without a code."), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  const exchanged = await exchangeCode(call, code, `${call.publicUrl}/oauth/callback`);
  if ("error" in exchanged) {
    const message = exchanged.error && typeof exchanged.error === "object" && typeof exchanged.error.message === "string" ? exchanged.error.message : "The token exchange failed.";
    return new Response(page("Instagram could not connect", message), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  const adopted = await adopt(call, exchanged.token.access_token, { permissions: exchanged.permissions, expiresIn: exchanged.token.expires_in });
  if ("error" in adopted) return new Response(page("Instagram could not connect", adopted.error), { status: 400, headers: { "Content-Type": "text/html; charset=utf-8" } });
  return new Response(page("Instagram is connected", `@${adopted.account.username} is connected. You can close this window and return to Posts.`), { headers: { "Content-Type": "text/html; charset=utf-8" } });
};

/**
 * Proxy one Graph call with the stored account token. The phone builds the
 * same request it would send to Graph; the token is added here.
 * @param {ReturnType<typeof callOf>} call
 */
const graph = async (call) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  const body = await readJsonBody(call.request);
  const accountId = typeof body.account === "string" ? body.account : "";
  const path = typeof body.path === "string" ? body.path : "";
  const method = body.method === "POST" || body.method === "DELETE" ? body.method : "GET";
  const versioned = body.versioned !== false;
  if (!ID_PATTERN.test(accountId)) return json(call, { error: "account is required" }, 400);
  if (!/^\/[A-Za-z0-9_./-]*$/.test(path) || path.includes("..")) return json(call, { error: "path is not a Graph path" }, 400);
  const accounts = await readAccounts(call.env);
  const account = accounts.find((row) => row.id === accountId);
  if (!account) return json(call, { error: "Connect an Instagram account first." }, 404);
  const params = body.params && typeof body.params === "object" && !Array.isArray(body.params) ? /** @type {Record<string, unknown>} */ (body.params) : {};
  const form = body.body && typeof body.body === "object" && !Array.isArray(body.body) ? /** @type {Record<string, unknown>} */ (body.body) : {};
  const url = new URL(`${SETUP.graphHost}${versioned ? `/${GRAPH_VERSION}` : ""}${path}`);
  /** @param {Record<string, unknown>} source @param {URLSearchParams} target */
  const append = (source, target) => {
    for (const [key, value] of Object.entries(source)) {
      if (key === "access_token" || value === undefined || value === null) continue;
      target.append(key, Array.isArray(value) ? value.join(",") : String(value));
    }
  };
  append(params, url.searchParams);
  /** @type {RequestInit} */
  const init = { method };
  if (method === "POST") {
    const text = new URLSearchParams();
    append(form, text);
    text.set("access_token", account.token);
    init.headers = { "Content-Type": "application/x-www-form-urlencoded" };
    init.body = text.toString();
  } else url.searchParams.set("access_token", account.token);
  const response = await call.fetch(url.toString(), init);
  const text = await response.text();
  const contentType = response.headers.get("Content-Type") || "application/json";
  return new Response(text, { status: response.status, headers: { "Content-Type": contentType, ...allowHeaders(call.origin) } });
};

/** @param {R2Bucket} bucket @param {{ prefix?: string, keep?: (object: import("../types.ts").R2ListedObject) => boolean }} options @returns {Promise<number>} */
const deleteListed = async (bucket, { prefix, keep = () => false }) => {
  let deleted = 0;
  /** @type {string | undefined} */
  let cursor;
  do {
    const page = await bucket.list({ prefix, cursor, limit: 1000, include: ["customMetadata"] });
    const keys = page.objects.filter((object) => !keep(object)).map((object) => object.key);
    if (keys.length) await bucket.delete(keys);
    deleted += keys.length;
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return deleted;
};

/** @param {ReturnType<typeof callOf>} call @returns {Promise<{ userId: string } | { response: Response }>} */
const signedRequestOf = async (call) => {
  const missing = requireEnv(call, ["INSTAGRAM_APP_SECRET"]);
  if (missing) return { response: missing };
  const form = new URLSearchParams(await call.request.text());
  const signed = await parseSignedRequest(form.get("signed_request"), call.env.INSTAGRAM_APP_SECRET);
  if (!signed || !ID_PATTERN.test(signed.user_id))
    return { response: json(call, { error: "signed_request is missing or its signature does not match" }, 400) };
  return { userId: signed.user_id };
};

/** @param {ReturnType<typeof callOf>} call @param {string} userId */
const purgeAccount = async (call, userId) => {
  const media = call.env.MEDIA ? await deleteListed(call.env.MEDIA, { prefix: `${userId}/` }) : 0;
  const accounts = await readAccounts(call.env);
  const next = accounts.filter((account) => account.id !== userId);
  if (next.length !== accounts.length) await writeAccounts(call.env, next);
  return media;
};

/** @param {string} code */
const deletionPage = (code) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Data deletion</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem}</style>
</head>
<body>
<h1>Your Instagram data has been deleted from this app.</h1>
<p>Confirmation code: <code>${code}</code></p>
</body>
</html>
`;

/** @param {string | null} header @returns {{ offset: number, length?: number } | null} */
const parseRange = (header) => {
  const match = /^bytes=(\d+)-(\d*)$/.exec(header?.trim() ?? "");
  if (!match) return null;
  const offset = Number(match[1]);
  if (!match[2]) return { offset };
  const end = Number(match[2]);
  return end >= offset ? { offset, length: end - offset + 1 } : null;
};

/** @param {ReturnType<typeof callOf>} call */
const uploadMedia = async (call) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  const { request, env } = call;
  if (!env.MEDIA) return json(call, { error: "Media bucket is not bound" }, 503);
  const account = request.headers.get("X-Instagram-Account")?.trim() ?? "";
  if (!ID_PATTERN.test(account)) return json(call, { error: "X-Instagram-Account must carry the Instagram account id" }, 400);
  const contentType = (request.headers.get("Content-Type") ?? "").split(";")[0].trim().toLowerCase();
  if (!Object.hasOwn(MEDIA_EXTENSIONS, contentType))
    return json(call, { error: `Instagram takes image/jpeg, video/mp4 or video/quicktime, not "${contentType}"` }, 415);
  const extension = MEDIA_EXTENSIONS[/** @type {keyof typeof MEDIA_EXTENSIONS} */ (contentType)];
  const declared = request.headers.get("Content-Length");
  const length = Number(declared);
  if (declared === null || !Number.isInteger(length) || length < 0) return json(call, { error: "Content-Length is required" }, 411);
  if (length === 0) return json(call, { error: "The upload is empty" }, 400);
  const max = contentType === "image/jpeg" ? MEDIA_MAX_BYTES.image : MEDIA_MAX_BYTES.video;
  if (length > max) return json(call, { error: `The upload is ${length} bytes and ${contentType} is capped at ${max}` }, 413);
  if (!request.body) return json(call, { error: "The upload has no body" }, 400);
  const key = `${account}/${crypto.randomUUID()}.${extension}`;
  const expiresAt = new Date(call.now() + ttlSeconds(env) * 1000).toISOString();
  /** @type {Record<string, string>} */
  const customMetadata = { expiresAt, account };
  const fileName = request.headers.get("X-File-Name");
  if (fileName) customMetadata.fileName = fileNameOf(fileName);
  await env.MEDIA.put(key, request.body, { httpMetadata: { contentType }, customMetadata });
  return json(call, { key, url: `${call.publicUrl}/media/${key}`, expiresAt }, 201);
};

/** @param {ReturnType<typeof callOf>} call @param {string} account @param {string} file */
const serveMedia = async (call, account, file) => {
  const { request, env } = call;
  if (!env.MEDIA) return publicJson({ error: "Media bucket is not bound" }, 503);
  if (!ID_PATTERN.test(account) || !FILE_PATTERN.test(file)) return publicJson({ error: "Not found" }, 404);
  const key = `${account}/${file}`;
  const range = parseRange(request.headers.get("Range"));
  const object = await env.MEDIA.get(key, range ? { range } : undefined);
  if (!object) return publicJson({ error: "Not found" }, 404);
  const expiry = expiryOf(object.customMetadata);
  if (expiry !== null && expiry <= call.now()) {
    await object.body?.cancel();
    call.waitUntil(env.MEDIA.delete(key));
    return publicJson({ error: "Not found" }, 404);
  }
  const headers = new Headers({
    "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
    "Cache-Control": MEDIA_CACHE_CONTROL,
    ETag: object.httpEtag,
    "Accept-Ranges": "bytes",
    "Access-Control-Allow-Origin": "*",
  });
  if (range && range.offset >= object.size) {
    await object.body?.cancel();
    headers.set("Content-Range", `bytes */${object.size}`);
    return new Response(null, { status: 416, headers });
  }
  const end = range ? Math.min(range.length === undefined ? object.size : range.offset + range.length, object.size) - 1 : object.size - 1;
  const start = range ? range.offset : 0;
  headers.set("Content-Length", String(end - start + 1));
  if (range) headers.set("Content-Range", `bytes ${start}-${end}/${object.size}`);
  const status = range ? 206 : 200;
  if (request.method === "HEAD") {
    await object.body?.cancel();
    return new Response(null, { status, headers });
  }
  return new Response(object.body, { status, headers });
};

/** @param {ReturnType<typeof callOf>} call @param {string} account @param {string} file */
const deleteMedia = async (call, account, file) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  if (!call.env.MEDIA) return json(call, { error: "Media bucket is not bound" }, 503);
  if (!ID_PATTERN.test(account) || !FILE_PATTERN.test(file)) return json(call, { error: "Not found" }, 404);
  await call.env.MEDIA.delete(`${account}/${file}`);
  return json(call, { deleted: true });
};

/** @param {ReturnType<typeof callOf>} call */
const deauthorize = async (call) => {
  const signed = await signedRequestOf(call);
  if ("response" in signed) return signed.response;
  await purgeAccount(call, signed.userId);
  return json(call, { ok: true });
};

/** @param {ReturnType<typeof callOf>} call */
const dataDeletion = async (call) => {
  const signed = await signedRequestOf(call);
  if ("response" in signed) return signed.response;
  await purgeAccount(call, signed.userId);
  const code = crypto.randomUUID();
  return json(call, { url: `${call.publicUrl}/data-deletion/${code}`, confirmation_code: code });
};

/** @param {string} code */
const deletionStatus = (code) =>
  ID_PATTERN.test(code)
    ? new Response(deletionPage(code), { headers: { "Content-Type": "text/html; charset=utf-8" } })
    : new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });

/** @param {ReturnType<typeof callOf>} call */
const sweep = async (call) => {
  const denied = requireDevice(call);
  if (denied) return denied;
  if (!call.env.MEDIA) return json(call, { error: "Media bucket is not bound" }, 503);
  return json(call, await sweepExpiredMedia(call.env, call.now()));
};

/** @param {ReturnType<typeof callOf>} call @returns {Response | Promise<Response>} */
const route = (call) => {
  const { method } = call.request;
  const path = call.url.pathname.replace(/\/+$/, "") || "/";
  if (method === "OPTIONS") return preflight(call.request, call.env);
  if (method === "GET" && path === "/health") return json(call, { status: "ok", instagram: true, media: Boolean(call.env.MEDIA), accounts: Boolean(call.env.ACCOUNTS) });
  if (method === "GET" && path === "/oauth/start") return oauthStart(call);
  if (method === "GET" && path === "/oauth/callback") return oauthCallback(call);
  if (method === "GET" && path === "/accounts") return listAccounts(call);
  if (method === "POST" && path === "/accounts/token") return connectToken(call);
  const account = /^\/accounts\/([^/]+)$/.exec(path);
  if (account && method === "DELETE") return disconnect(call, account[1]);
  const refresh = /^\/accounts\/([^/]+)\/refresh$/.exec(path);
  if (refresh && method === "POST") return refreshAccount(call, refresh[1]);
  if (method === "POST" && path === "/graph") return graph(call);
  if (method === "POST" && path === "/media") return uploadMedia(call);
  const media = /^\/media\/([^/]+)\/([^/]+)$/.exec(path);
  if (media && (method === "GET" || method === "HEAD")) return serveMedia(call, media[1], media[2]);
  if (media && method === "DELETE") return deleteMedia(call, media[1], media[2]);
  if (method === "POST" && path === "/deauthorize") return deauthorize(call);
  if (method === "POST" && path === "/data-deletion") return dataDeletion(call);
  const status = /^\/data-deletion\/([^/]+)$/.exec(path);
  if (status && method === "GET") return deletionStatus(status[1]);
  if (method === "POST" && path === "/sweep") return sweep(call);
  return json(call, { error: "Not found" }, 404);
};

/**
 * Answer one request to the Instagram worker. `ctx.fetch` replaces the global
 * fetch (the tests pass a fake Meta), `ctx.waitUntil` keeps work alive past the
 * response, `ctx.now` is the clock. A thrown error answers 500 `{ error }`.
 * @param {Request} request
 * @param {WorkerEnv} env
 * @param {{ fetch?: FetchLike, waitUntil?: (promise: Promise<unknown>) => void, now?: () => number }} [ctx]
 * @returns {Promise<Response>}
 */
export const handleInstagramRequest = async (request, env, ctx = {}) => {
  const call = callOf(request, env, ctx);
  try {
    return await route(call);
  } catch (err) {
    return json(call, { error: err instanceof Error ? err.message : String(err) }, 500);
  }
};

/**
 * Delete the hosted media whose `expiresAt` has passed, or, for an object
 * stored without one, whose upload is older than the TTL. The cron trigger
 * runs it; `POST /sweep` runs it on demand.
 * @param {WorkerEnv} env
 * @param {number} [now]
 * @returns {Promise<{ deleted: number }>}
 */
export const sweepExpiredMedia = async (env, now = Date.now()) => {
  if (!env.MEDIA) return { deleted: 0 };
  const ttlMs = ttlSeconds(env) * 1000;
  const deleted = await deleteListed(env.MEDIA, {
    keep: (object) => (expiryOf(object.customMetadata) ?? object.uploaded.getTime() + ttlMs) > now,
  });
  return { deleted };
};
