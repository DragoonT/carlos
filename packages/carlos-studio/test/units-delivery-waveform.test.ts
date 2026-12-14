// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { WAVE_BUCKETS, peaks, peaksFromBlob } from "../units/delivery/lib/waveform.js";

const json = (value: unknown): string => JSON.stringify(value);

const main = async (): Promise<void> => {
  eq("peaks: slices", json(peaks([0.1, -0.2, 0.05, 0.4, -0.8, 0.2, 0, 0.1], 4)), json([0.25, 0.5, 1, 0.125]));
  eq("peaks: more buckets than samples", json(peaks([0.5, -1], 4)), json([0.5, 0.5, 1, 1]));
  eq("peaks: silence", json(peaks(new Float32Array(10), 5)), json([0, 0, 0, 0, 0]));
  eq("peaks: empty samples", json(peaks([], 8)), "[]");
  eq("peaks: no buckets", json(peaks([1, 2], 0)), "[]");

  const samples = Float32Array.from({ length: 480 }, (_, i) => Math.sin(i / 7) * (i / 480));
  const out = peaks(samples);
  eq("peaks: default buckets", out.length, WAVE_BUCKETS);
  eq("peaks: loudest is one", Math.max(...out), 1);
  ok("peaks: three decimals", out.every((value) => Number(value.toFixed(3)) === value));

  eq("peaksFromBlob: no audio context", json(await peaksFromBlob(new Blob([new Uint8Array(4)]))), "[]");
};

await main();
done();
