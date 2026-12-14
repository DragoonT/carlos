// node-only
/**
 * The worker wire protocol: a `remove-bg` and an `inpaint` request carry
 * progress frames before the answer, with the model stubbed so no download or
 * browser is needed.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MessageChannel } from "node:worker_threads";
import { client, portOf, serve } from "@lightstart/rpc";
import { createBgRemovalHandlers } from "../src/workers/bg-removal-job.js";
import { createInpaintHandlers } from "../src/workers/inpaint-job.js";

describe("the local jobs' worker protocol", () => {
  it("answers remove-bg and inpaint after their progress frames", async () => {
    const channel = new MessageChannel();
    const workerSide = portOf(channel.port1);
    const pageSide = portOf(channel.port2);

    const served = serve(workerSide, {
      ...createBgRemovalHandlers(async (payload, report) => {
        report({ stage: "model", pct: 0.5, model: "MODNet", device: "WASM" });
        report({ stage: "matte", pct: 1, model: "MODNet", device: "WASM" });
        return new Blob([`cutout:${payload.modelId ?? ""}`], { type: "image/png" });
      }),
      ...createInpaintHandlers(async (payload, report) => {
        report({ stage: "inpaint", pct: 0.9, model: "LaMa", device: "WASM" });
        return new Blob([`erased:${payload.maskBlob.size}`], { type: "image/png" });
      }),
    });

    const rpc = client(pageSide, { timeoutMs: 2000 });
    /** @type {Array<Record<string, unknown>>} */
    const progress = [];
    const cutout = await rpc.request(
      "remove-bg",
      { blob: new Blob(["source"], { type: "image/png" }), modelId: "Xenova/modnet" },
      { onProgress: (value) => progress.push(/** @type {Record<string, unknown>} */ (value)) },
    );
    const cutoutBlob = /** @type {{ blob: Blob }} */ (cutout).blob;
    assert.equal(await cutoutBlob.text(), "cutout:Xenova/modnet");
    assert.equal(String(progress[0]?.stage), "model");
    assert.equal(String(progress[0]?.pct), "0.5");
    assert.equal(String(progress[0]?.device), "WASM");
    assert.equal(String(progress[1]?.stage), "matte");

    progress.length = 0;
    const erased = await rpc.request(
      "inpaint",
      { imageBlob: new Blob(["image"], { type: "image/png" }), maskBlob: new Blob(["mask"], { type: "image/png" }) },
      { onProgress: (value) => progress.push(/** @type {Record<string, unknown>} */ (value)) },
    );
    const erasedBlob = /** @type {{ blob: Blob }} */ (erased).blob;
    assert.equal(await erasedBlob.text(), "erased:4");
    assert.equal(String(progress[0]?.stage), "inpaint");
    assert.equal(String(progress[0]?.device), "WASM");

    await assert.rejects(async () => {
      await rpc.request("remove-bg", { modelId: "x" });
    }, /needs a \{ blob \}/);
    await assert.rejects(async () => {
      await rpc.request("inpaint", { imageBlob: new Blob(["image"]) });
    }, /needs \{ imageBlob, maskBlob \}/);

    rpc.close();
    served.dispose();
    channel.port1.close();
    channel.port2.close();
  });
});
