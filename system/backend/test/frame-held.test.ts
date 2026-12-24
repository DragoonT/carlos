/**
 * @file A frame that answers nothing until it runs (Chromium 159, for a tab that shares its process
 * with another of the same site): everything it needs is still sent, in order, before it is let go.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ChromiumFrames } from "../engine/chromium/frames.ts";
import type { Cdp } from "../engine/chromium/cdp.ts";
import type { Frame } from "../engine/engine.ts";

class HeldCdp {
  sent: string[] = [];
  removed: unknown[] = [];
  private running = false;
  private waiting: (() => void)[] = [];
  private listeners = new Map<string, (params: Record<string, unknown>, from?: string) => void>();

  on(event: string, listener: (params: Record<string, unknown>, from?: string) => void): void {
    this.listeners.set(event, listener);
  }

  emit(event: string, params: Record<string, unknown>): void {
    this.listeners.get(event)?.(params, undefined);
  }

  send(method: string, params: Record<string, unknown>): Promise<Record<string, unknown>> {
    this.sent.push(method);
    if (method === "Page.removeScriptToEvaluateOnNewDocument") this.removed.push(params["identifier"]);
    const answer = method === "Page.addScriptToEvaluateOnNewDocument" ? { identifier: "chromium-" + String(params["source"]) } : {};
    if (method === "Runtime.runIfWaitingForDebugger") {
      this.running = true;
      for (const go of this.waiting.splice(0)) go();
    }
    if (this.running) return Promise.resolve(answer);
    return new Promise((resolve) => this.waiting.push(() => resolve(answer)));
  }
}

describe("a frame that answers only once it runs", () => {
  it("is set up in order and let go, and a script added before can still be removed", { timeout: 5000 }, async () => {
    const cdp = new HeldCdp();
    const frames = new ChromiumFrames(cdp as unknown as Cdp, "/tmp", false);
    const scripts: string[] = [];
    frames.onAttached(async (frame) => {
      await frame.binding("notify", () => undefined);
      scripts.push(await frame.addPageScript("one"), await frame.addPageScript("two"));
      await frame.setIdentity({ userAgent: "phone" });
      await frame.run("console.debug('ready')");
    });
    const ran = new Promise<Frame>((resolve) => {
      frames.onRunning((frame) => {
        resolve(frame);
        return Promise.resolve();
      });
    });
    cdp.emit("Target.attachedToTarget", { sessionId: "s1", targetInfo: { type: "webview" } });
    const frame = await ran;
    assert.deepEqual(cdp.sent, [
      "Network.enable",
      "Page.setDownloadBehavior",
      "Page.enable",
      "Runtime.enable",
      "Runtime.addBinding",
      "Page.addScriptToEvaluateOnNewDocument",
      "Page.addScriptToEvaluateOnNewDocument",
      "Emulation.setUserAgentOverride",
      "Runtime.evaluate",
      "Runtime.runIfWaitingForDebugger",
    ]);
    assert.equal(new Set(scripts).size, 2);
    await frame.removePageScript(scripts[1] ?? "");
    assert.deepEqual(cdp.removed, ["chromium-two"]);
    assert.equal(await frame.addPageScript("three"), "chromium-three");
  });
});
