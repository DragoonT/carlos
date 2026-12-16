// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { volumeCurve } from "../lib/volume-curve.js";
import { duckUnderVoice } from "../lib/edits/duck.js";

const json = (v: unknown) => JSON.stringify(v);

async function main() {
  {
    const __t = "volumeCurve: no keyframes gives one point at the base gain";
    eq(__t + " #1", json(volumeCurve({ type: "audio" })), json([{ atMs: 0, gain: 1 }]));
    eq(__t + " #2", json(volumeCurve({ type: "audio", gain: 0.5 })), json([{ atMs: 0, gain: 0.5 }]));
    eq(__t + " #3", json(volumeCurve({ type: "video", gain: 0.25 })), json([{ atMs: 0, gain: 0.25 }]));
  }

  {
    const __t = "volumeCurve: a duck gives the channel duck.js writes";
    const timeline: any = {
      format: "studio/0.1",
      meta: { width: 1080, height: 1920, fps: 30, duration: 4000 },
      layers: [
        { id: "v", type: "video", src: "file:///media/_library/a.mp4", start: 0, duration: 4000, in: 0, out: 4000 },
        { id: "m", type: "audio", src: "file:///media/_library/b.m4a", start: 0, duration: 4000, in: 0, out: 4000, gain: 1 },
      ],
    };
    const transcript = { words: [{ text: "hi", start: 1, end: 2 }] };
    const ducked = duckUnderVoice(timeline, { musicClipId: "m", voiceClipId: "v", transcript, db: 12 });
    const music = ducked.timeline.layers.find((l) => l.id === "m") as any;
    const channel = music.keyframes.find((k: any) => k.prop === "volume").channel;
    const curve = volumeCurve(music);
    eq(__t + " #1", json(curve), json(channel.map((p: any) => ({ atMs: p.t, gain: p.value }))));
    ok(__t + " #2", curve.some((p) => Math.abs(p.gain - 10 ** (-12 / 20)) < 1e-9));
    ok(__t + " #3", curve.some((p) => p.gain === 1));
  }

  {
    const __t = "volumeCurve: keyframes scale by the base gain and sort by time";
    const curve = volumeCurve({
      type: "audio",
      gain: 0.5,
      keyframes: [{
        prop: "volume",
        channel: [
          { t: 1000, value: 0.5 },
          { t: 0, value: 1 },
        ],
      }],
    });
    eq(__t + " #1", json(curve), json([
      { atMs: 0, gain: 0.5 },
      { atMs: 1000, gain: 0.25 },
    ]));
  }
}
await main();
done();
