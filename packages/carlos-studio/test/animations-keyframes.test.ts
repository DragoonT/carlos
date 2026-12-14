// node-only
import { done, ok } from "@lightstart/test/assert.ts";
import { sampleKeyframes, keyframeOverrides, bakePresetToKeyframes } from "../animations/keyframes.js";
import { interpChannel } from "@lightstart/anim";
import { composeOverrides } from "../animations/compose.js";

/** @param {string} label @param {number} a @param {number} b @param {number} [eps] */
const near = (label, a, b, eps = 1e-9) => ok(label, Math.abs(a - b) <= eps);

{
  const clip = { keyframes: [
    { prop: "opacity", channel: [{ t: 0, value: 0 }, { t: 100, value: 1 }] },
    { prop: "x", channel: [{ t: 0, value: 0.2 }, { t: 100, value: 0.8 }] },
  ] };
  const s = sampleKeyframes(clip, 50);
  near("sampleKeyframes: resolves the opacity channel", s.opacity, 0.5);
  near("sampleKeyframes: resolves a base channel", s.x, 0.5);
}

{
  const clip = { keyframes: [
    { prop: "opacity", channel: [{ t: 0, value: 0 }, { t: 100, value: 1 }] },
    { prop: "x", channel: [{ t: 0, value: 0.2 }, { t: 100, value: 0.8 }] },
  ] };
  const ov = keyframeOverrides(clip, 50);
  ok("keyframeOverrides: returns override-space props", "opacity" in ov);
  ok("keyframeOverrides: leaves base props out", !("x" in ov));
}

{
  const clip = { duration: 1000, keyframes: [
    { prop: "opacity", channel: [{ t: 0, value: 0 }, { t: 1000, value: 1 }] },
    { prop: "dx", channel: [{ t: 0, value: 0 }, { t: 1000, value: 100 }] },
  ] };
  const o = composeOverrides(clip, 500);
  near("composeOverrides: keyframes apply with no presets (opacity)", o.opacity, 0.5);
  near("composeOverrides: keyframes apply with no presets (dx)", o.dx, 50);
}

{
  const clip = { duration: 1000,
    animations: [{ presetId: "fade-in", range: "in", params: { duration: 1000 } }],
    keyframes: [{ prop: "opacity", channel: [{ t: 0, value: 0.5 }, { t: 1000, value: 0.5 }] }] };
  const o = composeOverrides(clip, 500);
  ok("composeOverrides: keyframe layers on top of a preset (×opacity)", o.opacity <= 0.5 + 1e-9);
}

{
  const preset = { apply: (/** @type {number} */ p) => ({ opacity: p, dx: p * 100 }) };
  const channels = bakePresetToKeyframes(preset, {}, 0, 1000, 10);
  const op = channels.find((c) => c.prop === "opacity");
  const dx = channels.find((c) => c.prop === "dx");
  ok("bakePresetToKeyframes: writes opacity and dx channels", Boolean(op && dx));
  if (op && dx) {
    near("bakePresetToKeyframes: replays opacity close to the live preset", interpChannel(op.channel, 500), 0.5, 0.02);
    near("bakePresetToKeyframes: replays dx close to the live preset", interpChannel(dx.channel, 500), 50, 2);
  }
}

done();
