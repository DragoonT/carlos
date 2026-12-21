import assert from "node:assert/strict";
import test from "node:test";
import {
  HOME_RECENT_MS,
  chooseRoute,
  endpointsOf,
  internetOrigins,
  isConnectFailure,
  originOf,
  publicRoutes,
  resetRoutes,
  routeFetchFor,
} from "../src/lib/host-routes.js";

/** @param {Partial<import("../src/lib/carlos-keys.js").PairingRecord>} [patch] */
const pairing = (patch = {}) => ({
  id: "c-test",
  url: "http://192.168.15.57:8765",
  hostKey: "aG9zdA==",
  hostName: "Studio",
  phoneId: "phone-1",
  pairedAt: "2026-12-20T10:00:00.000Z",
  endpoints: {
    home: "http://192.168.15.57:8765",
    internet: "https://pc.trycarlos.dev:8766",
    lastHomeMs: 0,
    lastInternetMs: 0,
  },
  ...patch,
});

const response = (text = "{}", status = 200) => new Response(text, { status, headers: { "content-type": "application/json" } });

test("an old pairing record migrates to home and empty internet endpoints", () => {
  const legacy = { url: "http://192.168.1.2:8765" };
  assert.deepEqual(endpointsOf(legacy), { home: "http://192.168.1.2:8765", internet: "", lastHomeMs: 0, lastInternetMs: 0 });
  assert.deepEqual(publicRoutes(pairing({ endpoints: { home: "http://h:1", internet: "https://i:2", lastHomeMs: 10, lastInternetMs: 20 } })), {
    home: "http://h:1",
    internet: "https://i:2",
    last: "internet",
    lastMs: 20,
  });
});

test("the chooser prefers recent home and probes home with a 1 s bound when it is not recent", async () => {
  const now = 10 * HOME_RECENT_MS;
  const endpoints = { home: "http://192.168.1.2:8765", internet: "https://pc.example:8766", lastHomeMs: now - 1000, lastInternetMs: 0 };
  assert.equal(await chooseRoute(endpoints, { now, probe: async () => false }), "home");

  let probes = 0;
  const old = { ...endpoints, lastHomeMs: 0 };
  assert.equal(await chooseRoute(old, { now, probe: async () => { probes += 1; return false; } }), "internet");
  assert.equal(probes, 1);
  assert.equal(await chooseRoute(old, { now, force: true, probe: async () => true }), "home");
  assert.equal(await chooseRoute({ ...old, internet: "" }, { now, probe: async () => false }), "home");
});

test("a request fails over only on a connect failure, never after bytes may have reached the host", async () => {
  resetRoutes();
  const record = pairing({
    endpoints: { home: "http://192.168.15.57:8765", internet: "https://pc.trycarlos.dev:8766", lastHomeMs: 100, lastInternetMs: 0 },
  });
  /** @type {string[]} */
  const calls = [];
  /** @type {Array<{ id: string, patch: Record<string, unknown> }>} */
  const patches = [];
  const fetchRoute = routeFetchFor(record, async (input) => {
    calls.push(String(input));
    if (String(input).startsWith("http://192.168.15.57")) throw new Error("connect ECONNREFUSED 192.168.15.57:8765");
    return response('{"ok":true}');
  }, { now: () => 200, persist: async (id, patch) => { patches.push({ id, patch }); } });
  const answer = await fetchRoute("http://192.168.15.57:8765/v2/sessions", { method: "POST", body: "{}" });
  assert.equal(answer.status, 200);
  assert.deepEqual(calls, ["http://192.168.15.57:8765/v2/sessions", "https://pc.trycarlos.dev:8766/v2/sessions"]);
  assert.deepEqual(patches.at(-1), { id: "c-test", patch: { lastInternetMs: 200 } });

  resetRoutes();
  /** @type {string[]} */
  const calls2 = [];
  const noResend = routeFetchFor(pairing({
    endpoints: { home: "http://192.168.15.57:8765", internet: "https://pc.trycarlos.dev:8766", lastHomeMs: 100, lastInternetMs: 0 },
  }), async (input) => {
    calls2.push(String(input));
    throw new Error("socket hang up after the request was sent");
  }, { now: () => 200, persist: async () => undefined });
  await assert.rejects(() => noResend("http://192.168.15.57:8765/v2/sessions", { method: "POST", body: "{}" }), /socket hang up/);
  assert.equal(calls2.length, 1, "a failure after bytes may have reached the host is not resent on the other route");
  assert.equal(isConnectFailure(new Error("connect ECONNREFUSED")), true);
  assert.equal(isConnectFailure(new Error("socket hang up")), false);
});

test("a request on a recent home success stays home, and learned internet origins are http or https", async () => {
  resetRoutes();
  let now = 1_000_000;
  const record = pairing({
    endpoints: { home: "http://192.168.15.57:8765", internet: "https://pc.trycarlos.dev:8766", lastHomeMs: now, lastInternetMs: 0 },
  });
  /** @type {string[]} */
  const calls = [];
  const fetchRoute = routeFetchFor(record, async (input) => {
    calls.push(String(input));
    return response();
  }, { now: () => now, persist: async () => undefined });
  await fetchRoute("http://192.168.15.57:8765/v2/tasks", { method: "POST", body: "{}" });
  assert.deepEqual(calls, ["http://192.168.15.57:8765/v2/tasks"]);
  assert.deepEqual(internetOrigins([
    pairing(),
    pairing({ id: "c2", endpoints: { home: "http://h", internet: "ftp://no.example:21", lastHomeMs: 0, lastInternetMs: 0 } }),
  ]), ["https://pc.trycarlos.dev:8766"]);
  assert.equal(originOf("http://localhost:3000/x"), "http://localhost:3000");
  assert.equal(originOf("ftp://x"), "");
});
