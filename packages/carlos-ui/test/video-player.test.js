import "@lightstart/light/markup";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import { renderToStringAsync } from "@lightstart/light/markup";
import { configureTranslation } from "@lightstart/light/i18n";
import videoPlayer from "../video-player/video-player.js";
import {
  decideStatus,
  fetchStatus,
  parseStatus,
  requestConvert,
  statusUrl,
} from "../video-player/status.js";
import {
  AUTO_HIDE_MS,
  DOUBLE_TAP_MS,
  PREPARE_REVEAL_MS,
  doubleTapSide,
  formatRemaining,
  formatTime,
  jumpTime,
  progressPercent,
  revealReady,
  seekPercent,
  shouldAutoHide,
} from "../video-player/timing.js";
import en from "../locales/en.js";
import pt from "../locales/pt.js";

View.define("carlos-video-player", videoPlayer);

/** @param {Response | (() => Response)} answer */
const fakeFetch = (answer) => {
  /** @type {Array<{ url: string, init: RequestInit | undefined }>} */
  const calls = [];
  /** @type {typeof fetch} */
  const fetchImpl = async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push({ url, init });
    return typeof answer === "function" ? answer() : answer;
  };
  return { calls, fetchImpl };
};

const keysOf = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? Object.keys(value).sort().flatMap((key) => {
        const nested = value[key];
        return typeof nested === "object" && nested !== null ? keysOf(nested).map((child) => key + "." + child) : [key];
      })
    : [];

describe("the video status", () => {
  it("reads a known status, clamps progress and keeps only true streamable and string codec", () => {
    assert.deepEqual(parseStatus({ state: "converting", progress: 1.4, streamable: 1, codec: "H.265" }), {
      state: "converting",
      progress: 1,
      streamable: false,
      codec: "H.265",
      reason: "",
    });
    assert.deepEqual(parseStatus({ state: "waiting", progress: -0.2, streamable: true, codec: 7, reason: "Why" }), {
      state: "waiting",
      progress: 0,
      streamable: true,
      codec: "",
      reason: "Why",
    });
  });

  it("answers null for anything that is not the media route's status JSON", () => {
    assert.equal(parseStatus(null), null);
    assert.equal(parseStatus([]), null);
    assert.equal(parseStatus({}), null);
    assert.equal(parseStatus({ state: "something-else", progress: 0 }), null);
  });

  it("builds status and convert addresses, keeping a query the address already has", () => {
    assert.equal(statusUrl("/.carlos/media/abc", "status"), "/.carlos/media/abc?status");
    assert.equal(statusUrl("/.carlos/media/abc", "convert"), "/.carlos/media/abc?convert");
    assert.equal(statusUrl("/video.mp4?x=1", "status"), "/video.mp4?x=1&status");
  });

  it("asks for ?status with no cache and reads JSON", async () => {
    const { calls, fetchImpl } = fakeFetch(() => new Response(JSON.stringify({ state: "ready", progress: 1, streamable: true, codec: "h264" }), { status: 200 }));
    assert.deepEqual(await fetchStatus("/.carlos/media/abc", "status", fetchImpl), {
      state: "ready",
      progress: 1,
      streamable: true,
      codec: "h264",
      reason: "",
    });
    assert.equal(calls[0]?.url, "/.carlos/media/abc?status");
    assert.equal(calls[0]?.init?.cache, "no-store");
  });

  it("is null when the address does not answer JSON or the request fails", async () => {
    const html = fakeFetch(() => new Response("<html>not found</html>", { status: 404 }));
    assert.equal(await fetchStatus("/other/address", "status", html.fetchImpl), null);
    const failed = fakeFetch(() => {
      throw new Error("offline");
    });
    assert.equal(await fetchStatus("/offline", "status", failed.fetchImpl), null);
    assert.equal(await fetchStatus("", "status", failed.fetchImpl), null);
  });

  it("asks for the copy with ?convert and ignores its answer", async () => {
    const { calls, fetchImpl } = fakeFetch(() => new Response("", { status: 503 }));
    assert.equal(await requestConvert("/.carlos/media/abc", fetchImpl), true);
    assert.equal(calls[0]?.url, "/.carlos/media/abc?convert");
    assert.equal(calls[0]?.init?.cache, "no-store");
    const broken = fakeFetch(() => {
      throw new Error("offline");
    });
    assert.equal(await requestConvert("/.carlos/media/abc", broken.fetchImpl), false);
  });

  it("moves from a status to play, convert, wait or failed", () => {
    const status = (/** @type {Record<string, unknown>} */ extra, /** @type {import("../video-player/status.js").VideoStatus["state"]} */ state) =>
      parseStatus({ state, progress: 0, streamable: false, codec: "H.265", ...extra }) ?? (() => { throw new Error("bad fixture"); })();
    assert.deepEqual(decideStatus(null), { kind: "failed", reason: "" });
    assert.deepEqual(decideStatus(status({ reason: "no decoder" }, "failed")), { kind: "failed", reason: "no decoder" });
    assert.deepEqual(decideStatus(status({}, "native")), { kind: "failed", reason: "" });
    assert.deepEqual(decideStatus(status({}, "ready")), { kind: "play" });
    assert.deepEqual(decideStatus(status({ streamable: true }, "converting")), { kind: "play" });
    assert.deepEqual(decideStatus(status({}, "idle")), { kind: "convert" });
    assert.deepEqual(decideStatus(status({}, "idle"), true), { kind: "wait" });
    assert.deepEqual(decideStatus(status({ progress: 0.4 }, "converting")), { kind: "wait" });
    assert.deepEqual(decideStatus(status({ progress: 0.1, streamable: true }, "waiting")), { kind: "play" });
  });
});

describe("the video player's timing and gestures", () => {
  it("formats times as clocks, past an hour too", () => {
    assert.equal(formatTime(0), "0:00");
    assert.equal(formatTime(83), "1:23");
    assert.equal(formatTime(296), "4:56");
    assert.equal(formatTime(3723), "1:02:03");
    assert.equal(formatTime(-4), "0:00");
    assert.equal(formatTime(Number.NaN), "0:00");
    assert.equal(formatRemaining(60, 221), "-2:41");
    assert.equal(formatRemaining(221, 221), "-0:00");
    assert.equal(formatRemaining(400, 221), "-0:00");
  });

  it("jumps within the video", () => {
    assert.equal(jumpTime(5, -10, 100), 0);
    assert.equal(jumpTime(95, 10, 100), 100);
    assert.equal(jumpTime(40, 5, 100), 45);
    assert.equal(jumpTime(40, 5, Number.NaN), 45);
    assert.equal(jumpTime(2, -10, Number.NaN), 0);
  });

  it("puts a double tap in the left or right third, and not the middle", () => {
    assert.equal(doubleTapSide(10, 300), "back");
    assert.equal(doubleTapSide(99, 300), "back");
    assert.equal(doubleTapSide(100, 300), null);
    assert.equal(doubleTapSide(150, 300), null);
    assert.equal(doubleTapSide(200, 300), "forward");
    assert.equal(doubleTapSide(290, 300), "forward");
    assert.equal(doubleTapSide(10, 0), null);
    assert.equal(doubleTapSide(Number.NaN, 300), null);
  });

  it("reports fill and progress percentages", () => {
    assert.equal(seekPercent(60, 240), 25);
    assert.equal(seekPercent(-5, 240), 0);
    assert.equal(seekPercent(300, 240), 100);
    assert.equal(seekPercent(5, 0), 0);
    assert.equal(progressPercent(0.4), 40);
    assert.equal(progressPercent(2), 100);
    assert.equal(progressPercent(Number.NaN), 0);
  });

  it("hides controls only while playing and not scrubbing, and reveals preparing after two seconds", () => {
    assert.equal(shouldAutoHide({ playing: true, shown: true, ended: false, scrubbing: false }), true);
    assert.equal(shouldAutoHide({ playing: false, shown: true, ended: false, scrubbing: false }), false);
    assert.equal(shouldAutoHide({ playing: true, shown: false, ended: false, scrubbing: false }), false);
    assert.equal(shouldAutoHide({ playing: true, shown: true, ended: true, scrubbing: false }), false);
    assert.equal(shouldAutoHide({ playing: true, shown: true, ended: false, scrubbing: true }), false);
    assert.equal(revealReady(1000, 1000 + PREPARE_REVEAL_MS - 1), false);
    assert.equal(revealReady(1000, 1000 + PREPARE_REVEAL_MS), true);
    assert.equal(AUTO_HIDE_MS, 3000);
    assert.equal(DOUBLE_TAP_MS < AUTO_HIDE_MS, true);
  });
});

describe("the player's words and markup", () => {
  it("has the same keys in English and Portuguese, with different words", () => {
    assert.deepEqual(keysOf(en), keysOf(pt));
    assert.equal(en.videoPlayer.failed, "This video can't be played");
    assert.equal(pt.videoPlayer.failed, "Não foi possível tocar este vídeo");
    assert.notEqual(en.videoPlayer.play, pt.videoPlayer.play);
  });

  it("draws the video with carlOS's controls off, its title, controls and loading ring", async () => {
    const out = await renderToStringAsync(html`<carlos-video-player src="/.carlos/media/abc" title="Holiday"></carlos-video-player>`, { markers: false });
    assert.match(out, /part="carlos-video-player-video"/);
    assert.match(out, /part="carlos-video-player-title">Holiday</);
    assert.match(out, /aria-label="Back"/);
    assert.match(out, /aria-label="Loading video"/);
    assert.match(out, /part="carlos-video-player-loading"/);
    assert.equal(/\scontrols(?:\s|>|=)/.test(out), false, "the browser's controls stay off");
    assert.match(out, /\splaysinline/);
    assert.match(out, /data-state="loading"/);
    assert.match(out, /data-controls="shown"/);
  });

  it("hides its own Back button when back is false", async () => {
    const out = await renderToStringAsync(html`<carlos-video-player src="/x" .back=${false}></carlos-video-player>`, { markers: false });
    assert.equal(out.includes('part="carlos-video-player-back"'), false);
    assert.equal(out.includes('aria-label="Back"'), false);
  });

  it("writes its controls in Portuguese when the host is in Portuguese", async () => {
    configureTranslation({
      translate: (key, params = {}) => {
        const path = key.split(".");
        let value = /** @type {unknown} */ (pt);
        for (const part of path) value = typeof value === "object" && value !== null ? Reflect.get(value, part) : undefined;
        if (typeof value !== "string") return undefined;
        return value.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
      },
      language: () => "pt",
      languages: () => ["en", "pt"],
      setLanguage: () => {},
      subscribe: () => () => {},
    });
    try {
      const out = await renderToStringAsync(html`<carlos-video-player src="/x" title="Férias"></carlos-video-player>`, { markers: false });
      assert.match(out, /aria-label="Voltar"/);
      assert.match(out, /aria-label="Carregando vídeo"/);
      assert.match(out, /part="carlos-video-player-title">Férias</);
    } finally {
      configureTranslation({});
    }
  });
});
