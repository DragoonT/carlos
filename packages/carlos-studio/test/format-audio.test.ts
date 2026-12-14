// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { createValidator, FORMAT } from "../format/validate-core.js";
import {
  audioOf,
  cutsFromSelection,
  effectiveDuration,
  encodeWav,
  fillerIndexes,
  isFiller,
  mergeCuts,
  projectOf,
  renderPlan,
  timelineOf,
} from "../format/audio.js";

const json = (value) => JSON.stringify(value, (_key, item) => (item && typeof item === "object" && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map((key) => [key, item[key]])) : item));

/** @param {string} slug */
const project = (slug = "take") => ({
  slug,
  name: "Take",
  duration: 3000,
  sampleRate: 48000,
  clips: [{ id: "clip-1", src: "file:///Music/Projects/take/recording.webm", start: 0, duration: 3000, trimStart: 0, gain: 0.8, fadeIn: 100, fadeOut: 200 }],
  cuts: [{ start: 1000, end: 1500 }],
  noise: { on: true, strength: 0.4 },
  created: 0,
  updated: 0,
});

const words = [
  { text: "Um,", start: 0, end: 200 },
  { text: "this", start: 250, end: 450 },
  { text: "is", start: 500, end: 650 },
  { text: "uh", start: 700, end: 850 },
  { text: "tipo", start: 900, end: 1100 },
  { text: "né", start: 1150, end: 1300 },
  { text: "é", start: 1350, end: 1450 },
];

async function main() {
  {
    const current = project();
    const projectJson = projectOf(current);
    const timeline = timelineOf(current);
    eq("the project is audio", projectJson.kind, "audio");
    eq("the project has no canvas", timeline.meta.width, undefined);
    eq("the meta keeps the duration", /** @type {Record<string, unknown>} */ (timeline.meta).duration, 3000);
    eq("the meta keeps the sample rate", /** @type {Record<string, unknown>} */ (timeline.meta).sampleRate, 48000);
    const layer = /** @type {Record<string, unknown>} */ (/** @type {unknown[]} */ (timeline.layers)[0]);
    eq("the layer is an audio clip", layer.type, "audio");
    eq("the clip keeps its trim start", layer.trimStart, 0);
    eq("the clip keeps its gain", layer.gain, 0.8);
    const ext = /** @type {Record<string, unknown>} */ (/** @type {Record<string, unknown>} */ (timeline.extensions)["carlos:audio"]);
    eq("the cuts are in the extension", json(ext.cuts), json([{ start: 1000, end: 1500 }]));
    eq("the noise is in the extension", json(ext.noise), json({ on: true, strength: 0.4 }));

    const back = audioOf("take", projectJson, timeline);
    eq("reads the duration back", back.duration, 3000);
    eq("reads the sample rate back", back.sampleRate, 48000);
    eq("reads the clip back", back.clips[0].src, "file:///Music/Projects/take/recording.webm");
    eq("reads the cuts back", json(back.cuts), json([{ start: 1000, end: 1500 }]));
    eq("reads the noise back", json(back.noise), json({ on: true, strength: 0.4 }));
  }

  {
    const current = project();
    current.clips[0].extensions = { hash: "89abcdef0123456789abcdef" };
    const back = audioOf("take", projectOf(current), timelineOf(current));
    eq("keeps a clip's extension under extensions", json(back.clips[0].extensions), json({ hash: "89abcdef0123456789abcdef" }));
    eq("does not put the clip's extension at the layer's top level", /** @type {Record<string, unknown>} */ (/** @type {unknown[]} */ (timelineOf(back).layers)[0]).hash, undefined);
  }

  {
    const projectJson = { version: FORMAT, slug: "old", name: "Old", kind: "audio", createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-02T00:00:00.000Z", templateId: "sounds/take", extensions: { "vendor:other": { keep: true } } };
    const timeline = { format: FORMAT, meta: { duration: 1000 }, layers: [], cuts: [{ start: 100, end: 200 }], noise: { on: true, strength: 1 } };
    const back = audioOf("old", projectJson, timeline);
    eq("reads top-level cuts", json(back.cuts), json([{ start: 100, end: 200 }]));
    eq("reads top-level noise", back.noise.on, true);
    ok("keeps another project field", projectOf(back).templateId === "sounds/take");
    eq("drops the old top-level fields from the written timeline", timelineOf(back).cuts, undefined);
  }

  {
    eq("merges overlapping cuts", json(mergeCuts([{ start: 100, end: 300 }, { start: 250, end: 500 }])), json([{ start: 100, end: 500 }]));
    eq("merges touching cuts", json(mergeCuts([{ start: 100, end: 200 }, { start: 200, end: 300 }])), json([{ start: 100, end: 300 }]));
    eq("keeps disjoint cuts", json(mergeCuts([{ start: 300, end: 400 }, { start: 100, end: 200 }])), json([{ start: 100, end: 200 }, { start: 300, end: 400 }]));
    eq("drops an invalid cut", mergeCuts([{ start: 200, end: 100 }]).length, 0);
  }

  {
    eq("makes a cut from two neighbouring words", json(cutsFromSelection(words, [1, 2])), json([{ start: 250, end: 650 }]));
    eq("makes one cut per run", json(cutsFromSelection(words, [0, 2, 3])), json([{ start: 0, end: 200 }, { start: 500, end: 850 }]));
    eq("ignores indexes outside the words", cutsFromSelection(words, [-1, 9]).length, 0);
  }

  {
    for (const text of ["Um,", "uh", "é", "Tipo", "né"]) ok(`${text} is a filler`, isFiller(text));
    for (const text of ["this", "is", "tipos", "nada"]) ok(`${text} is not a filler`, !isFiller(text));
    eq("finds the fillers in English and Portuguese", json(fillerIndexes(words)), json([0, 3, 4, 5, 6]));
  }

  {
    eq("the duration drops by the cuts", effectiveDuration(3000, [{ start: 1000, end: 1500 }]), 2500);
    eq("an overlapping cut does not count twice", effectiveDuration(3000, [{ start: 1000, end: 1500 }, { start: 1200, end: 1600 }]), 2400);
    eq("a cut past the end is clipped", effectiveDuration(1000, [{ start: 900, end: 2000 }]), 900);
  }

  {
    const clips = [{ id: "clip-1", src: "file:///Music/a.wav", start: 0, duration: 3000, gain: 1 }];
    const plan = renderPlan(clips, [{ start: 1000, end: 1500 }]);
    eq("the plan skips the cut", json(plan), json([
      { clipId: "clip-1", src: "file:///Music/a.wav", outputStart: 0, duration: 1000, sourceStart: 0 },
      { clipId: "clip-1", src: "file:///Music/a.wav", outputStart: 1000, duration: 1500, sourceStart: 1500 },
    ]));
    const clipped = renderPlan([{ id: "c", src: "file:///Music/b.wav", start: 500, duration: 1000, trimStart: 200, gain: 1 }], [{ start: 0, end: 800 }]);
    eq("a cut before the clip only trims its start", json(clipped), json([{ clipId: "c", src: "file:///Music/b.wav", outputStart: 0, duration: 700, sourceStart: 500 }]));
  }

  {
    const samples = new Float32Array([0, 0.5, -0.5, 1, -1]);
    const bytes = encodeWav(samples, 8000);
    const text = (offset, length) => String.fromCharCode(...bytes.slice(offset, offset + length));
    eq("a WAV starts with RIFF", text(0, 4), "RIFF");
    eq("a WAV is a WAVE", text(8, 4), "WAVE");
    eq("the fmt chunk is PCM", new DataView(bytes.buffer).getUint16(20, true), 1);
    eq("the sample rate is written", new DataView(bytes.buffer).getUint32(24, true), 8000);
    eq("the data chunk follows the header", text(36, 4), "data");
    eqn("the data length is two bytes a sample", new DataView(bytes.buffer).getUint32(40, true), samples.length * 2);
    eqn("the file is the header plus its samples", bytes.length, 44 + samples.length * 2);
    eqn("the largest sample is its int16", new DataView(bytes.buffer).getInt16(44 + 6, true), 32767);
  }

  {
    const validator = createValidator({
      LAYER_TYPES: ["audio"],
      ANIMATION_IDS: [],
      FILTER_IDS: [],
      FONTS: [],
      SHAPES: [],
      TRANSITIONS: [],
      EASING_NAMES: [],
      MEDIA_URI_PREFIX: "file:///Music/",
    });
    const good = timelineOf(project());
    eq("the validator accepts an audio timeline", json(validator.validateScene(good).errors), "[]");
    eq("the validator accepts the audio project", json(validator.validateProject(projectOf(project())).errors), "[]");
    const missing = { ...good, meta: { duration: 3000 } };
    eq("an audio timeline needs no canvas", json(validator.validateScene(missing).errors), "[]");
    const bad = { ...good, layers: [{ id: "c", type: "audio", src: "file:///Music/a.wav", start: 0 }] };
    ok("an audio clip needs a duration or a span", /duration > 0/.test(validator.validateScene(bad).errors.join("\n")));
    const badCut = { ...good, extensions: { "carlos:audio": { cuts: [{ start: 200, end: 100 }], noise: { on: true, strength: 2 } } } };
    eqn("a bad cut and a bad strength error twice", validator.validateScene(badCut).errors.length, 2);
    const video = { format: FORMAT, meta: { duration: 1000 }, layers: [] };
    ok("a scene without its canvas still errors", validator.validateScene(video).errors.some((message) => message.includes("meta.width")));
  }
}

await main();
done();
