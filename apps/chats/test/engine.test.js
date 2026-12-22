import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ENGINE_SOURCE } from "../src/engine/page.js";

const memory = { getItem: () => null, setItem: () => {} };

/** @param {Record<string, unknown>} WPP */
const engineOver = (WPP) => /** @type {import("../src/lib/engine.js").Engine} */ ((0, eval)(ENGINE_SOURCE)(WPP, { memory }));

describe("the engine in WhatsApp's page", () => {
  it("hands a long recording over in parts, downloading it once", async () => {
    const bytes = Uint8Array.from({ length: 1_200_000 }, (_, i) => i % 251);
    let downloads = 0;
    const engine = engineOver({ chat: { downloadMedia: async () => {
      downloads += 1;
      return new Blob([bytes], { type: "audio/ogg; codecs=opus" });
    } } });
    const first = await engine.sound("m", 0);
    assert.deepEqual([first.type, first.parts], ["audio/ogg", 3]);
    const all = first.data + (await engine.sound("m", 1)).data + (await engine.sound("m", 2)).data;
    assert.ok(Buffer.from(all, "base64").equals(Buffer.from(bytes)));
    assert.equal(downloads, 1);
  });

  it("tells a voice message's length and shape", async () => {
    const m = { id: { _serialized: "a", remote: "ana", fromMe: false }, t: 1, type: "ptt", duration: "4", waveform: new Uint8Array([1, 79]) };
    const engine = engineOver({ chat: { getMessages: async () => [m] } });
    const [told] = (await engine.messages("ana", { count: 5 })).messages;
    assert.deepEqual([told?.kind, told?.seconds, told?.levels], ["voice", 4, [1, 79]]);
  });

  it("answers no picture for a chat that shows none", async () => {
    const engine = engineOver({ contact: { getProfilePictureUrl: async () => undefined } });
    assert.equal(await engine.picture("ana"), "");
  });
});
