// node-only
/**
 * @file The worker: the device key on every account, graph and upload call,
 * the OAuth start and callback (the token is stored only here), the Graph
 * proxy, hosted media reads and deauthorization. Meta and R2 are fakes.
 */

import { done, eq, eqn, ok } from "./support.js";
import { fakeFetch, jsonResponse, memoryKV } from "./support.js";
import { createMemoryBucket } from "../lib/memory-bucket.js";
import { SETUPS } from "../setups.js";
import { signRequest } from "../worker/signed-request.js";
import { handleInstagramRequest } from "../worker/handler.js";

const ACCOUNT = "17841400000000001";
const DEVICE = "device-key";
const SECRET = "app-secret";
const ORIGIN = "https://worker.test";

/** @param {string} path */
const me = (path: string) =>
  path.endsWith("/me") ? jsonResponse({ id: "900", user_id: ACCOUNT, username: "alan", name: "Alan", followers_count: 12, media_count: 3 }) : null;

const meta = async (url: string) => {
  const target = new URL(url);
  if (`${target.origin}${target.pathname}` === SETUPS.instagram.tokenUrl)
    return jsonResponse({ access_token: "short-token", user_id: ACCOUNT, permissions: "instagram_business_basic,instagram_business_content_publish" });
  const exchange = me(target.pathname);
  if (target.pathname === SETUPS.instagram.exchangePath && target.origin === SETUPS.instagram.graphHost)
    return jsonResponse({ access_token: "long-lived-token", expires_in: 5_184_000 });
  if (exchange) return exchange;
  if (target.pathname === `/v23.0/${ACCOUNT}/media`) return jsonResponse({ id: "c1" });
  if (target.pathname === `/v23.0/${ACCOUNT}/media_publish`) return jsonResponse({ id: "m1" });
  if (target.pathname === "/v23.0/c1") return jsonResponse({ id: "c1", status_code: "FINISHED" });
  if (target.pathname === "/v23.0/m1") return jsonResponse({ permalink: "https://www.instagram.com/p/m1/" });
  return jsonResponse({ error: { message: `Unexpected ${url}`, code: 100 } }, 400);
};

/** @param {Record<string, unknown>} overrides */
const envWith = (overrides = {}) => {
  const kv = memoryKV();
  const media = createMemoryBucket();
  return {
    env: /** @type {import("../types.ts").WorkerEnv} */ ({
      INSTAGRAM_APP_ID: "ig-app",
      INSTAGRAM_APP_SECRET: SECRET,
      INSTAGRAM_DEVICE_KEY: DEVICE,
      ACCOUNTS: kv,
      MEDIA: media,
      ...overrides,
    }),
    kv,
    media,
  };
};

/** @param {string} path @param {RequestInit} [init] */
const url = (path: string) => `${ORIGIN}${path}`;

const main = async () => {
  const { fetch, calls } = fakeFetch(meta);
  const { env, kv, media } = envWith();
  const ctx = { fetch, now: () => Date.parse("2026-09-25T18:30:00.000Z") };
  /** @param {string} path @param {RequestInit} [init] */
  const send = (path: string, init = {}) => handleInstagramRequest(new Request(url(path), init), env, ctx);
  const auth = { authorization: `Bearer ${DEVICE}` };

  {
    const health = await send("/health");
    eqn("health answers", health.status, 200);
    ok("it names the bindings", (await health.json()).accounts === true);
  }

  {
    eqn("the account list needs the device key", (await send("/accounts")).status, 401);
    eqn("a wrong key is refused", (await send("/accounts", { headers: { authorization: "Bearer nope" } })).status, 401);
    const list = await send("/accounts", { headers: auth });
    eqn("the account list answers with the key", list.status, 200);
    eq("it starts empty", JSON.stringify((await list.json()).accounts), "[]");
  }

  let state = "";
  {
    const start = await send("/oauth/start");
    eqn("the OAuth start redirects", start.status, 302);
    const location = new URL(start.headers.get("Location") ?? "");
    eq("it goes to Instagram", `${location.origin}${location.pathname}`, SETUPS.instagram.authorizeUrl);
    eq("its redirect comes back to the worker", location.searchParams.get("redirect_uri") ?? "", `${ORIGIN}/oauth/callback`);
    state = location.searchParams.get("state") ?? "";
    ok("it keeps a state in KV", kv.map.has(`oauth:${state}`));
  }

  {
    const callback = await send(`/oauth/callback?code=code-1&state=${encodeURIComponent(state)}`);
    eqn("the callback answers a page", callback.status, 200);
    ok("it names the connected account", (await callback.text()).includes("@alan"));
    const raw = kv.map.get("accounts") ?? "";
    ok("the long-lived token is stored only in KV", raw.includes("long-lived-token"));
    ok("the short-lived token is not stored", !raw.includes("short-token"));
    ok("the callback called Meta's code exchange", calls.some((call) => call.url.startsWith(SETUPS.instagram.tokenUrl)));
    ok("and the long-lived exchange", calls.some((call) => call.url.startsWith(`${SETUPS.instagram.graphHost}${SETUPS.instagram.exchangePath}`)));
  }

  {
    const list = await send("/accounts", { headers: auth });
    const text = await list.text();
    eq("the account is named", JSON.parse(text).accounts[0].username ?? "", "alan");
    ok("the account row carries no token", !text.includes("long-lived-token"));
  }

  {
    const graph = await send("/graph", {
      method: "POST",
      headers: { ...auth, "content-type": "application/json" },
      body: JSON.stringify({ account: ACCOUNT, path: `/${ACCOUNT}/media`, method: "POST", body: { image_url: "https://cdn.test/a.jpg", caption: "hi" } }),
    });
    eqn("the graph proxy answers", graph.status, 200);
    eq("with the Graph body", (await graph.json()).id ?? "", "c1");
    const call = calls.find((entry) => entry.url.includes(`/v23.0/${ACCOUNT}/media`) && entry.init?.method === "POST");
    ok("it called Graph with the stored token", String(call?.init?.body ?? "").includes("access_token=long-lived-token"));
    ok("it sent the form field", String(call?.init?.body ?? "").includes("image_url="));
  }

  {
    const upload = await send("/media", {
      method: "POST",
      headers: { ...auth, "content-type": "image/jpeg", "content-length": "1", "x-instagram-account": ACCOUNT },
      body: "x",
    });
    eqn("an upload with the key is stored", upload.status, 201);
    const body = await upload.json();
    const read = await send(`/media/${body.key}`);
    eqn("the hosted media is public", read.status, 200);
    eq("its bytes come back", await read.text(), "x");
    eqn("an upload without the key is refused", (await send("/media", { method: "POST", headers: { "content-type": "image/jpeg", "content-length": "1", "x-instagram-account": ACCOUNT }, body: "x" })).status, 401);
    ok("the bucket has the object", media.keys().length === 1);
  }

  {
    const signed = await signRequest({ user_id: ACCOUNT, algorithm: "HMAC-SHA256" }, SECRET);
    const deauth = await send("/deauthorize", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ signed_request: signed }).toString(),
    });
    eqn("a signed deauthorize answers", deauth.status, 200);
    eq("the account is forgotten", String((JSON.parse(kv.map.get("accounts") ?? "[]")).length), "0");
    eq("its media is purged", String(media.keys().length), "0");
  }

  {
    const { env: noKV } = envWith({ ACCOUNTS: undefined });
    const denied = await handleInstagramRequest(new Request(url("/accounts"), { headers: auth }), noKV, ctx);
    eqn("no KV namespace answers 503", denied.status, 503);
  }

  done();
};

await main();
