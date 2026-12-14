// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { FORMAT } from "../format/validate-core.js";
import { timelineToOtio } from "../lib/otio/export.js";
import { otioToTimeline } from "../lib/otio/import.js";
import { rationalTime, timeRange } from "../lib/otio/schema.js";
import { validateScene } from "../format/validate.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const fixtureTimeline = () => ({
  format: FORMAT,
  meta: { width: 1080, height: 1920, fps: 30, duration: 6000, background: "#0a0a0a" },
  layers: [
    { id: "bg", type: "color-bg", start: 0, duration: 6000, color: "#0a0a0a" },
    { id: "v1", type: "video", start: 0, duration: 3000, src: "file:///media/_library/aaa.mp4", in: 2000, out: 5000, transitionOutType: "crossfade", transitionOutDuration: 700 },
    { id: "v2", type: "video", start: 3000, duration: 3000, src: "file:///media/_library/bbb.mp4", in: 0, out: 6000, speed: 1.5, transitionInType: "crossfade", transitionInDuration: 700 },
    { id: "pip", type: "video", start: 1000, duration: 2000, src: "file:///media/_library/ccc.mp4", in: 0, out: 2000, box: { x: 0.75, y: 0.25, w: 0.4 } },
    { id: "img", type: "image", start: 4000, duration: 2000, src: "file:///media/_library/ddd.jpg", fit: "cover" },
    { id: "grp", type: "group", name: "Titles", start: 0, duration: 0 },
    { id: "t1", type: "text", start: 500, duration: 2500, text: "Hello Rio", parentId: "grp", fontFamily: "Manrope", box: { x: 0.5, y: 0.8 } },
    { id: "a1", type: "audio", start: 0, src: "file:///media/_library/eee.mp3", in: 1000, out: 7000, gain: 0.8 },
  ],
});

{
  const __t = "export -> import round-trip is lossless";

  const timeline = fixtureTimeline();
  const project = { slug: "demo", name: "Demo", kind: "video" };
  const otio = timelineToOtio({ project, timeline });
  const back = await otioToTimeline(JSON.parse(JSON.stringify(otio)));

  eq(__t + " #1", __json(back.timeline.meta), __json(timeline.meta));
  eq(__t + " #2", __json(back.timeline.layers), __json(timeline.layers));
  eq(__t + " #3", String(back.timeline.format), String(FORMAT));
  eq(__t + " #4", __json(back.project), __json({ name: "Demo", kind: "video" }));
  eq(__t + " #5", __json(back.warnings), __json([]));

  const result = validateScene(back.timeline, "roundtrip");
  eq(__t + " #6", __json(result.errors), __json([]));

}

{
  const __t = "NLE timing edits survive round-trip while styling is preserved";

  const timeline = fixtureTimeline();
  const otio = timelineToOtio({ project: { slug: "demo", name: "Demo" }, timeline });

  const v1Clip = otio.tracks.children[0].children[0];
  v1Clip.source_range = timeRange(rationalTime(90, 30), rationalTime(60, 30));

  const back = await otioToTimeline(otio);
  const v1 = back.timeline.layers.find((l) => l.id === "v1");
  eq(__t + " #1", String(v1.in), String(3000));
  eq(__t + " #2", String(v1.duration), String(2000));
  eq(__t + " #3", String(v1.out), String(5000));
  eq(__t + " #4", String(v1.transitionOutType), String("crossfade"));
  const t1 = back.timeline.layers.find((l) => l.id === "t1");
  eq(__t + " #5", String(t1.text), String("Hello Rio"));

}

const foreignClip = (name, url, startFrames, durFrames, rate) => ({
  OTIO_SCHEMA: "Clip.1",
  metadata: {},
  name,
  source_range: timeRange(rationalTime(startFrames, rate), rationalTime(durFrames, rate)),
  effects: [],
  markers: [],
  media_reference: url
    ? { OTIO_SCHEMA: "ExternalReference.1", metadata: {}, name: "", available_range: null, target_url: url }
    : { OTIO_SCHEMA: "MissingReference.1", metadata: {}, name: "", available_range: null },
});

{
  const __t = "foreign OTIO (Resolve-shaped) imports to a valid timeline";

  const rate = 24;
  const otio = {
    OTIO_SCHEMA: "Timeline.1",
    metadata: {},
    name: "Rough Cut",
    global_start_time: null,
    tracks: {
      OTIO_SCHEMA: "Stack.1",
      metadata: {},
      name: "tracks",
      children: [
        {
          OTIO_SCHEMA: "Track.1",
          metadata: {},
          name: "V1",
          kind: "Video",
          children: [
            foreignClip("shot-a", "file:///Volumes/footage/shot-a.mov", 24, 48, rate),
            {
              OTIO_SCHEMA: "Transition.1",
              metadata: {},
              name: "Cross Dissolve",
              transition_type: "SMPTE_Dissolve",
              in_offset: rationalTime(12, rate),
              out_offset: rationalTime(12, rate),
            },
            foreignClip("shot-b", "file:///Volumes/footage/shot-b.mov", 0, 48, rate),
          ],
        },
        {
          OTIO_SCHEMA: "Track.1",
          metadata: {},
          name: "A1",
          kind: "Audio",
          children: [
            { OTIO_SCHEMA: "Gap.1", metadata: {}, name: "", source_range: timeRange(rationalTime(0, rate), rationalTime(24, rate)), effects: [], markers: [] },
            foreignClip("music", "file:///Volumes/footage/music.wav", 0, 72, rate),
          ],
        },
      ],
    },
  };

  const resolveMedia = async (url) => `file:///media/_library/${url.split("/").pop()}`;
  const back = await otioToTimeline(otio, { resolveMedia });

  eq(__t + " #1", String(back.project.name), String("Rough Cut"));
  eq(__t + " #2", String(back.timeline.meta.fps), String(24));

  const [bg, shotA, shotB, music] = back.timeline.layers;
  eq(__t + " #3", String(bg.type), String("color-bg"));

  eq(__t + " #4", String(shotA.type), String("video"));
  eq(__t + " #5", String(shotA.src), String("file:///media/_library/shot-a.mov"));
  eq(__t + " #6", String(shotA.start), String(0));
  eq(__t + " #7", String(shotA.duration), String(2000));
  eq(__t + " #8", String(shotA.in), String(1000));
  eq(__t + " #9", String(shotA.transitionOutType), String("crossfade"));
  eq(__t + " #10", String(shotA.transitionOutDuration), String(1000));

  eq(__t + " #11", String(shotB.start), String(2000));
  eq(__t + " #12", String(shotB.transitionInType), String("crossfade"));

  eq(__t + " #13", String(music.type), String("audio"));
  eq(__t + " #14", String(music.start), String(1000));
  eq(__t + " #15", String(music.in), String(0));
  eq(__t + " #16", String(music.out), String(3000));

  eq(__t + " #17", String(back.timeline.meta.duration), String(4000));

  const result = validateScene(back.timeline, "foreign");
  eq(__t + " #18", __json(result.errors), __json([]));

}

{
  const __t = "unresolvable media degrades gracefully";

  const rate = 30;
  const otio = {
    OTIO_SCHEMA: "Timeline.1",
    metadata: {},
    name: "Missing",
    tracks: {
      OTIO_SCHEMA: "Stack.1",
      metadata: {},
      name: "tracks",
      children: [
        { OTIO_SCHEMA: "Track.1", metadata: {}, name: "V1", kind: "Video", children: [foreignClip("gone", "file:///nowhere/x.mov", 0, 30, rate)] },
        { OTIO_SCHEMA: "Track.1", metadata: {}, name: "A1", kind: "Audio", children: [foreignClip("gone-audio", "file:///nowhere/y.wav", 0, 30, rate)] },
      ],
    },
  };
  const back = await otioToTimeline(otio, { resolveMedia: async () => null });
  const video = back.timeline.layers.find((l) => l.type === "video");
  eq(__t + " #1", String(video.src), String(""));
  ok(__t + " #2", !back.timeline.layers.some((l) => l.type === "audio"));
  eq(__t + " #3", String(back.warnings.length), String(2));
  const result = validateScene(back.timeline, "missing");
  eq(__t + " #4", __json(result.errors), __json([]));

}

}
await main();
done();
