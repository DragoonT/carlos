// node-only
/**
 * Where Image loads ONNX Runtime's WASM from: carlOS's own folder when the shell answers, and the
 * jsDelivr copy only in a plain tab outside carlOS.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ORT_VERSION, SHIPPED_WASM, chooseWasmPaths } from "../src/lib/models.js";

/** @param {boolean} ok @returns {{ calls: Array<{ input: string, init?: { method?: string } }>, fetch: (input: string, init?: { method?: string }) => Promise<{ ok: boolean }> }} */
const fakeFetch = (ok) => {
  /** @type {Array<{ input: string, init?: { method?: string } }>} */
  const calls = [];
  return {
    calls,
    fetch: async (input, init) => {
      calls.push({ input, init });
      return { ok };
    },
  };
};

describe("the WASM base", () => {
  it("uses carlOS's shipped folder at its pinned version when it answers", async () => {
    const fake = fakeFetch(true);
    const base = await chooseWasmPaths(fake.fetch);
    assert.equal(base, SHIPPED_WASM);
    assert.equal(SHIPPED_WASM, `/.carlos/runtime/onnxruntime/${ORT_VERSION}/`);
    assert.equal(fake.calls.length, 1);
    assert.equal(fake.calls[0]?.init?.method, "HEAD");
    assert.ok(fake.calls[0]?.input.endsWith("ort-wasm-simd-threaded.wasm"));
  });

  it("falls back to the CDN when the shell does not answer", async () => {
    assert.equal(await chooseWasmPaths(fakeFetch(false).fetch), null);
  });

  it("falls back to the CDN when the check itself fails", async () => {
    const base = await chooseWasmPaths(async () => {
      throw new Error("offline");
    });
    assert.equal(base, null);
  });
});
