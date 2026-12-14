/**
 * @file Helpers shared by the package's plain test scripts: assertion shims in
 * the shape the ported tests used, JSON responses, a recording fake fetch, a
 * temporary project folder and an in-memory KV namespace. No test reaches the
 * network.
 */

import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** @import { FetchLike, KVNamespace } from "../types.ts" */

/** @param {string} label @param {unknown} actual @param {unknown} expected */
export const eq = (label, actual, expected) => assert.equal(actual, expected, label);

/** @param {string} label @param {unknown} actual @param {unknown} expected */
export const eqn = (label, actual, expected) => assert.equal(actual, expected, label);

/** @param {string} label @param {unknown} value */
export const ok = (label, value) => assert.ok(value, label);

export const done = () => {};

/** @param {unknown} body @param {number} [status] @param {Record<string,string>} [headers] */
export const jsonResponse = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...headers } });

/** @param {Array<Response | Error | ((url: string, init?: RequestInit) => Response | Promise<Response>)>} answers */
export const recordingFetch = (answers) => {
  /** @type {Array<{ url: string, init: RequestInit | undefined }>} */
  const calls = [];
  const queue = [...answers];
  /** @type {FetchLike} */
  const fetch = async (url, init) => {
    calls.push({ url, init });
    const next = queue.shift();
    if (!next) throw new Error(`Unexpected fetch ${url}`);
    if (next instanceof Error) throw next;
    if (typeof next === "function") return await next(url, init);
    return next;
  };
  return { fetch, calls };
};

/** @param {(url: string, init?: RequestInit) => Response | Promise<Response>} handler */
export const fakeFetch = (handler) => {
  /** @type {Array<{ url: string, init: RequestInit | undefined }>} */
  const calls = [];
  /** @type {FetchLike} */
  const fetch = async (url, init) => {
    calls.push({ url, init });
    return await handler(url, init);
  };
  return { fetch, calls };
};

/** @returns {string} */
export const tempProject = () => mkdtempSync(join(tmpdir(), "instagram-test-"));

/** @param {string} dir */
export const removeProject = (dir) => rmSync(dir, { recursive: true, force: true });

/** @returns {KVNamespace & { map: Map<string, string> }} */
export const memoryKV = () => {
  const map = new Map();
  return {
    map,
    async get(key) {
      return map.has(key) ? map.get(key) : null;
    },
    async put(key, value) {
      map.set(key, String(value));
    },
    async delete(key) {
      return map.delete(key);
    },
  };
};
