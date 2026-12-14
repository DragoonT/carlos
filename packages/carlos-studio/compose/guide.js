/**
 * Compact motion-authoring guidance for agents writing studio/0.1 scenes
 * (surfaced through the MCP read/write tools, same pattern as objectives).
 */

import { FORMAT } from "../format/validate-core.js";

export const COMPOSE_GUIDE = [
  `Motion authoring (${FORMAT}):`,
  "Clips animate via `animations` (presets) and `keyframes` (channels); both are per-clip and time is ms relative to clip start.",
  'Preset entry: {"presetId":"fade-in|fade-out|scale-in|scale-out|pop-in|slide-in-left|slide-in-right|slide-in-up|slide-in-down|slide-out-down|bounce-in|ken-burns|pulse|float|shake|typewriter|horizontal-close-in|horizontal-close-out","range":"in"|"out"|"ambient"|{"start":ms,"duration":ms},"params":{"duration":ms,"easing":name}}.',
  'Keyframe entry: {"prop":name,"channel":[{"t":ms,"value":n,"easing":name?},...]} with t ascending; easing shapes the segment toward the NEXT point (default linear).',
  "Override props (opacity, scale, dx, dy, rotation, textReveal) compose with presets; base props (x, y, w, h, volume, speed) are absolute over time.",
  "Easings: linear, easeIn, easeOut, easeInOut, easeInBack, easeOutBack, easeInOutBack, easeOutBounce, easeInBounce, easeOutElastic; or bezier:[x1,y1,x2,y2].",
  "Springs are BAKED, not runtime: emit a dense {t,value} channel that overshoots then settles (sample damped spring physics; ~10-25 points is plenty).",
  "Layout conventions: lay clips end-to-end by accumulating start += duration (seq); fan repeated items out at start = base + i*step (stagger).",
].join(" ");
