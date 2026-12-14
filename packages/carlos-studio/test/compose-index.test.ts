// node-only
import { FORMAT } from "../format/validate-core.js";
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { newIdFactory, at, seq, stagger, kf, springKf, withKeyframes, buildTimeline } from "../compose/index.js";
import { sampleSpring } from "@lightstart/anim";
import { interpChannel } from "@lightstart/anim";
import { validateScene } from "../format/validate.js";

{
  const id = newIdFactory();
  eq("newIdFactory: sequential per factory (first)", id(), "l1");
  eq("newIdFactory: sequential per factory (second)", id(), "l2");
  eq("newIdFactory: a prefix starts its own sequence", newIdFactory("s")(), "s1");
}

{
  const partial = { type: "text", start: 5, duration: 100 };
  eqn("at: pins start without mutating (new)", at(300, partial).start, 300);
  eqn("at: pins start without mutating (original)", partial.start, 5);
}

{
  const out = seq([
    { type: "text", duration: 1000 },
    { type: "text", duration: 500 },
    { type: "text", duration: 200 },
  ], { startMs: 100, gapMs: 50 });
  eq("seq: cumulative starts with gap", JSON.stringify(out.map((p) => p.start)), JSON.stringify([100, 1150, 1700]));
}

{
  const out = stagger([{ duration: 1 }, null, { duration: 1 }, { duration: 1 }], { startMs: 200, stepMs: 300 });
  eq("stagger: fixed step, drops falsy items", JSON.stringify(out.map((p) => p.start)), JSON.stringify([200, 500, 800]));
}

{
  const entry = kf("opacity", [[0, 0], [400, 1, "easeOut"], { t: 800, value: 0.5 }], { easing: "easeIn" });
  eq("kf: names its prop", entry.prop, "opacity");
  eq(
    "kf: tuples, objects, and default easing",
    JSON.stringify(entry.channel),
    JSON.stringify([
      { t: 0, value: 0, easing: "easeIn" },
      { t: 400, value: 1, easing: "easeOut" },
      { t: 800, value: 0.5, easing: "easeIn" },
    ]),
  );
}

{
  const base = withKeyframes({ type: "text" }, kf("opacity", [[0, 0], [300, 1]]));
  const out = withKeyframes(base, springKf("scale", { from: 0.8, to: 1 }));
  eqn("withKeyframes: appends to existing entries", out.keyframes.length, 2);
  eq("withKeyframes: keeps the prop order", JSON.stringify(out.keyframes.map((e) => e.prop)), JSON.stringify(["opacity", "scale"]));
}

{
  const timeline = buildTimeline({
    meta: { width: 1080, height: 1920, fps: 30, duration: 3000 },
    layers: [
      { type: "color-bg", start: 0, duration: 3000, color: "#000" },
      [
        { id: "g1", type: "group", name: "Group" },
        { type: "text", start: 0, duration: 1000, text: "hi", parentId: "g1" },
      ],
      null,
    ],
  });
  eq("buildTimeline: stamps the format", timeline.format, FORMAT);
  eq("buildTimeline: stamps ids, preserves pre-assigned ids, flattens", JSON.stringify(timeline.layers.map((l) => l.id)), JSON.stringify(["l1", "g1", "l2"]));
}

{
  const id = newIdFactory();
  const timeline = buildTimeline({
    id,
    meta: { width: 1080, height: 1920, fps: 30, duration: 4000, background: "#0a0a0a" },
    layers: [
      { type: "color-bg", start: 0, duration: 4000, color: "#0a0a0a" },
      ...stagger(
        ["one", "two", "three"].map((text) => withKeyframes(
          { type: "text", duration: 1200, text, fontSize: 72, box: { x: 0.5, y: 0.4, w: 0.8, anchor: "center" } },
          springKf("scale", { from: 0.7, to: 1, damping: 14 }),
          kf("opacity", [[0, 0], [250, 1, "easeOut"]]),
        )),
        { startMs: 400, stepMs: 500 },
      ),
    ],
  });
  const result = validateScene(timeline, "compose-test");
  eq("composed timeline with baked spring passes validateScene", JSON.stringify(result.errors), "[]");
  const scaleChannel = /** @type {any} */ (timeline.layers[1]).keyframes[0].channel;
  const replayed = interpChannel(scaleChannel, scaleChannel[scaleChannel.length - 1].t);
  eqn("a baked spring replays to its final value", replayed, 1);
}

{
  const config = { from: 0, to: 1, damping: 14 };
  const dense = sampleSpring(config);
  const baked = springKf("scale", config).channel;
  ok("springKf: a baked spring is less than half the dense sample", baked.length < dense.length / 2);
  for (const p of dense) {
    const replayed = interpChannel(baked, p.t) ?? NaN;
    ok(`springKf: replays faithfully at t=${p.t}`, Math.abs(replayed - p.value) <= 0.02);
  }
}

done();
