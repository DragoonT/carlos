// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { detectBeats, estimateTempo, onsetEnvelope, downmix } from "../lib/beat-detect.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const makeClicks = (bpm, sampleRate, seconds) => {
  const n = Math.floor(sampleRate * seconds);
  const s = new Float32Array(n);
  const period = (sampleRate * 60) / bpm;
  for (let t = 0; t < n; t += period) {
    const i = Math.round(t);
    for (let k = 0; k < 256 && i + k < n; k++) s[i + k] = Math.exp(-k / 40) * (k % 2 ? -1 : 1);
  }
  return s;
};

for (const bpm of [100, 120, 128, 140]) {
  const __t = `detectBeats: recovers ${bpm} BPM (±1) from a click track`;

  const sampleRate = 44100;
  const samples = makeClicks(bpm, sampleRate, 8);
  const r = detectBeats({ samples, sampleRate });
  ok(__t + " #1" + ": " + String("got a bpm"), r.bpm != null);
  ok(__t + " #2" + ": " + String(`bpm ${r.bpm} within ±1 of ${bpm}`), Math.abs(r.bpm - bpm) <= 1);

}

{
  const __t = "detectBeats: beats are spaced by the period and cover the track";

  const sampleRate = 44100, bpm = 120, seconds = 8;
  const samples = makeClicks(bpm, sampleRate, seconds);
  const r = detectBeats({ samples, sampleRate });
  ok(__t + " #1" + ": " + String(`~16 beats over 8s, got ${r.beats.length}`), r.beats.length >= 14);
  const gaps = r.beats.slice(1).map((b, i) => b - r.beats[i]);
  const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  ok(__t + " #2" + ": " + String(`avg gap ${avg}ms ≈ 500ms (120 BPM)`), Math.abs(avg - 500) <= 8);

}

{
  const __t = "detectBeats: first beat aligns near the first click (phase)";

  const sampleRate = 44100;
  const samples = makeClicks(120, sampleRate, 6);
  const r = detectBeats({ samples, sampleRate });
  ok(__t + " #1" + ": " + String(`first beat ${r.beats[0]}ms near t=0`), r.beats[0] <= 60);

}

{
  const __t = "estimateTempo: null on too-short input";

  const { env, frameRate } = onsetEnvelope(new Float32Array(2048), 44100);
  eq(__t + " #1", String(estimateTempo(env, frameRate)), String(null));

}

{
  const __t = "detectBeats: empty / invalid input → null bpm, no beats";

  eq(__t + " #1", __json(detectBeats({})), __json({ bpm: null, beats: [] }));
  eq(__t + " #2", __json(detectBeats({ samples: new Float32Array(0), sampleRate: 44100 })), __json({ bpm: null, beats: [] }));

}

{
  const __t = "downmix: averages channels, passes mono through";

  const a = new Float32Array([1, 1, 1]);
  const mono = downmix([a]);
  eq(__t + " #1", String(mono), String(a));
  const mixed = downmix([new Float32Array([1, 0]), new Float32Array([0, 1])]);
  eq(__t + " #2", __json([...mixed]), __json([0.5, 0.5]));

}

}
await main();
done();
