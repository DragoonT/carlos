import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { openPage } from "@lightstart/app/web/test";
import { installDevCarlos } from "@carlos/host/dev";
import { serve } from "@lightstart/rpc";
import studioDoc from "@carlos/studio/controllers/studio-doc.js";
import { connectVideo, recorder } from "../src/lib/seams.js";

/** @param {unknown} value @returns {Record<string, unknown>} */
const objectOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

const capture = { lastAudio: "none" };

/**
 * carlOS's dev stand-in has no `capture.*`; this one serves them on its own
 * port beside the stand-in it delegates to, so nothing in `packages/` changes.
 */
const installCapture = () => {
  installDevCarlos({ id: "video", name: "Video" });
  const base = /** @type {{ request: (method: string, args?: unknown[]) => Promise<unknown> }} */ (Reflect.get(globalThis, "carlos"));
  const channel = new MessageChannel();
  const server = channel.port1;
  const page = channel.port2;
  /** @type {Record<string, unknown> | null} */
  let recording = null;
  /** @param {unknown} value */
  const postState = (value) => server.postMessage({ kind: "event", event: "capture.state", value });
  const handlers = new Proxy(
    {},
    {
      get(_target, key) {
        if (typeof key !== "string") return undefined;
        if (key === "app.info")
          return async () => {
            const info = await base.request("app.info", []);
            return { ...objectOf(info), served: 6, capabilities: [] };
          };
        if (key === "capture.start")
          return async (/** @type {unknown} */ payload) => {
            const input = objectOf(Array.isArray(payload) ? payload[0] : payload);
            const audio = typeof input["audio"] === "string" ? input["audio"] : "none";
            const path = "Videos/Screen recordings/Screen recording test.mp4";
            recording = { id: "capture-test", path, audio, startedAt: Date.now(), seconds: 0, state: "recording" };
            await base.request("files.write", [{ path, data: btoa("screen recording bytes") }]);
            capture.lastAudio = audio;
            postState({ ...recording });
            return { id: "capture-test" };
          };
        if (key === "capture.state") return () => (recording === null ? null : { ...recording });
        if (key === "capture.stop")
          return async () => {
            const current = recording;
            if (current === null) throw new Error("no screen recording is running");
            current.state = "stopped";
            postState({ ...current });
            recording = null;
            return { path: current.path, seconds: current.seconds };
          };
        return async (/** @type {unknown} */ payload) => base.request(key, /** @type {unknown[]} */ (payload));
      },
    },
  );
  serve(server, handlers);
  Reflect.set(globalThis, "carlos", { present: true, port: page });
  return {
    /** @param {number} seconds */
    tick(seconds) {
      if (recording === null) return;
      recording.seconds = seconds;
      postState({ ...recording });
    },
  };
};

const control = installCapture();
const manifest = (await import("../.light/app.js")).default;

/** @param {() => boolean} check @param {number} [timeout] */
const until = async (check, timeout = 6000) => {
  const end = Date.now() + timeout;
  for (;;) {
    if (check()) return;
    if (Date.now() >= end) throw new Error("timed out waiting");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
};

describe("Video's Record screen over carlOS's capture API", () => {
  it("starts, ticks, stops, and adds the recording to the open project", async () => {
    await connectVideo();
    const page = await openPage(manifest, { path: "/project/demo" });
    try {
      await page.find("studio-project-view .project-header");
      await until(() => studioDoc.activeTimeline !== null);
      const before = studioDoc.activeTimeline?.layers.length ?? 0;

      await studioDoc.insertItem({ id: "snippet:capture-screen", kind: "snippet", snippetId: "capture-screen", label: "Record screen", icon: "monitor-dot", category: "capture" });
      await page.find("video-screen-recorder .video-recorder-start");

      const segments = Array.from(document.querySelectorAll("video-screen-recorder .segmented-option"));
      const system = /** @type {HTMLElement | undefined} */ (segments.find((segment) => (segment.textContent ?? "").includes("System")));
      assert.ok(system, "the sheet offers the system's sound");
      system.dispatchEvent(new MouseEvent("click", { bubbles: true }));

      const start = await page.find("video-screen-recorder .video-recorder-start");
      start.click();
      await until(() => recorder.state.value?.state === "recording");

      control.tick(2);
      await until(() => (recorder.state.value?.seconds ?? 0) >= 2);
      await page.shows("Recording · 0:02");

      const stop = await page.find("video-screen-recorder .video-recorder-stop");
      stop.click();
      await until(() => (studioDoc.activeTimeline?.layers.length ?? 0) > before);

      const layers = studioDoc.activeTimeline?.layers ?? [];
      const added = layers[layers.length - 1];
      assert.equal(added.type, "video");
      assert.match(String(added.src), /recording/);
      assert.equal(capture.lastAudio, "system");
    } finally {
      await page.stop();
    }
  });
});
