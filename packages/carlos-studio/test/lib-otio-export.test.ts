// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { FORMAT } from "../format/validate-core.js";
import { timelineToOtio, packLayerTracks } from "../lib/otio/export.js";
import { schemaName } from "../lib/otio/schema.js";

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
  const __t = "packLayerTracks keeps overlapping layers on higher tracks";

  const layers = fixtureTimeline().layers.filter((l) => ["video", "image"].includes(l.type));
  const tracks = packLayerTracks(layers);
  eq(__t + " #1", String(tracks.length), String(2));
  eq(__t + " #2", __json(tracks[0].map((l) => l.id)), __json(["v1", "v2"]));
  eq(__t + " #3", __json(tracks[1].map((l) => l.id)), __json(["pip", "img"]));

}

{
  const __t = "timelineToOtio produces a valid OTIO structure";

  const timeline = fixtureTimeline();
  const otio = timelineToOtio({ project: { slug: "demo", name: "Demo", kind: "video" }, timeline });

  eq(__t + " #1", String(otio.OTIO_SCHEMA), String("Timeline.1"));
  eq(__t + " #2", String(otio.name), String("Demo"));
  eq(__t + " #3", String(schemaName(otio.tracks)), String("Stack"));

  const tracks = otio.tracks.children;
  eq(__t + " #4", __json(tracks.map((t) => t.kind)), __json(["Video", "Video", "Audio"]));
  eq(__t + " #5", __json(tracks.map((t) => t.name)), __json(["V1", "V2", "A1"]));

  const v1Items = tracks[0].children.map(schemaName);
  eq(__t + " #6", __json(v1Items), __json(["Clip", "Transition", "Clip"]));

  const clipA = tracks[0].children[0];
  eq(__t + " #7", String(clipA.source_range.start_time.value), String(60));
  eq(__t + " #8", String(clipA.source_range.duration.value), String(90));
  eq(__t + " #9", String(clipA.media_references.DEFAULT_MEDIA.target_url), String("file:///media/_library/aaa.mp4"));
  eq(__t + " #10", String(clipA.metadata.studio.id), String("v1"));

  const dissolve = tracks[0].children[1];
  eq(__t + " #11", String(dissolve.in_offset.value), String(21));
  eq(__t + " #12", String(dissolve.out_offset.value), String(21));

  const clipB = tracks[0].children[2];
  eq(__t + " #13", String(clipB.effects.length), String(1));
  eq(__t + " #14", String(clipB.effects[0].effect_name), String("LinearTimeWarp"));
  eq(__t + " #15", String(clipB.effects[0].time_scalar), String(1.5));

  const v2Items = tracks[1].children.map(schemaName);
  eq(__t + " #16", __json(v2Items), __json(["Gap", "Clip", "Gap", "Clip"]));
  eq(__t + " #17", String(tracks[1].children[0].source_range.duration.value), String(30));
  eq(__t + " #18", String(tracks[1].children[2].source_range.duration.value), String(30));

  const audioClip = tracks[2].children[0];
  eq(__t + " #19", String(audioClip.source_range.start_time.value), String(30));
  eq(__t + " #20", String(audioClip.source_range.duration.value), String(180));

  const stored = otio.metadata.studio;
  eq(__t + " #21", String(stored.meta.fps), String(30));
  eq(__t + " #22", __json(stored.layerOrder), __json(["bg", "v1", "v2", "pip", "img", "grp", "t1", "a1"]));
  eq(__t + " #23", __json(stored.passthroughLayers.map((l) => l.id)), __json(["bg", "grp", "t1"]));

  eq(__t + " #24", String(otio.tracks.markers.length), String(2));
  ok(__t + " #25", (/text: "Hello Rio"/).test(String(otio.tracks.markers[1].name)));

}

{
  const __t = "timelineToOtio applies the mediaUrl mapper";

  const otio = timelineToOtio({
    timeline: fixtureTimeline(),
    mediaUrl: (src) => src.replace("file:///media/", "file:///home/user/ws/media/"),
  });
  const clip = otio.tracks.children[0].children[0];
  eq(__t + " #1", String(clip.media_references.DEFAULT_MEDIA.target_url), String("file:///home/user/ws/media/_library/aaa.mp4"));
  eq(__t + " #2", String(clip.metadata.studio.src), String("file:///media/_library/aaa.mp4"));

}

{
  const __t = "hidden editorial layers ride in passthrough, not tracks";

  const timeline = fixtureTimeline();
  timeline.layers.find((l) => l.id === "pip").hidden = true;
  const otio = timelineToOtio({ timeline });
  eq(__t + " #1", __json(otio.tracks.children.map((t) => t.kind)), __json(["Video", "Video", "Audio"]));
  const clipIds = otio.tracks.children.flatMap((t) => t.children)
    .filter((c) => schemaName(c) === "Clip")
    .map((c) => c.metadata.studio.id);
  ok(__t + " #2", !clipIds.includes("pip"));
  ok(__t + " #3", otio.metadata.studio.passthroughLayers.some((l) => l.id === "pip"));

}

}
await main();
done();
