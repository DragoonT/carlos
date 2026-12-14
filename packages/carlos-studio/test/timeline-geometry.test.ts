// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { LABEL_WIDTH, MS_PER_PX, PX_PER_SEC, ROW_HEIGHT, ROW_SPAN, ZOOM_MAX, ZOOM_MIN, clampZoom, clipsIntersecting, msPerPxAt, msToPx, snapMs, zoomToFit } from "../timeline/geometry.js";

const overFirstRow = { startX: LABEL_WIDTH + 1, startY: 1, endX: LABEL_WIDTH + 400, endY: ROW_HEIGHT - 1 };
/** @param {any} layer */
const row = (layer) => ({ layer });

/** @param {string} label @param {number} actual @param {number} expected */
const near = (label, actual, expected) => ok(label, Math.abs(actual - expected) < 1e-9);

{
  near("a second of timeline is a fixed number of pixels", msToPx(1000), PX_PER_SEC);
  near("the millisecond round trip", MS_PER_PX * PX_PER_SEC, 1000);
  eqn("nothing measures as nothing", msToPx(0), 0);
  eqn("undefined measures as nothing, not NaN", msToPx(undefined), 0);
  ok("the conversion is binary floating point, so never compare it for equality", msToPx(1000) !== PX_PER_SEC);
}

{
  eqn("snapping rounds down", snapMs(149), 100);
  eqn("snapping rounds up", snapMs(151), 200);
  eqn("snapping stays signed", snapMs(-149), -100);
  eqn("undefined snaps to zero", snapMs(undefined), 0);
}

eq("a marquee over a row's block selects it", JSON.stringify(clipsIntersecting(overFirstRow, [row({ id: "a", start: 0, duration: 5000 })])), JSON.stringify(["a"]));

{
  const later = row({ id: "a", start: 60000, duration: 5000 });
  eq("a marquee that stops short of a clip's start selects nothing", JSON.stringify(clipsIntersecting(overFirstRow, [later])), "[]");
}

{
  const inLabels = { startX: 0, startY: 1, endX: LABEL_WIDTH - 1, endY: ROW_HEIGHT - 1 };
  eq("a marquee in the label column touches no block", JSON.stringify(clipsIntersecting(inLabels, [row({ id: "a", start: 0, duration: 5000 })])), "[]");
}

{
  const rows = [row({ id: "h", hidden: true, start: 0, duration: 5000 }), row({ id: "g", type: "group", start: 0, duration: 5000 })];
  eq("a hidden row and a group head are not selectable", JSON.stringify(clipsIntersecting(overFirstRow, rows)), "[]");
}

{
  const rows = [row({ id: "a", type: "audio", start: 0, in: 0, out: 5000, duration: 999999 })];
  eq("an audio row is as long as the part of its source it plays", JSON.stringify(clipsIntersecting(overFirstRow, rows)), JSON.stringify(["a"]));
  const past = { startX: LABEL_WIDTH + msToPx(6000), startY: 1, endX: LABEL_WIDTH + msToPx(9000), endY: ROW_HEIGHT - 1 };
  eq("beyond an audio row's out point there is nothing to hit", JSON.stringify(clipsIntersecting(past, rows)), "[]");
}

{
  const tiny = { startX: LABEL_WIDTH, startY: 1, endX: LABEL_WIDTH + 3, endY: ROW_HEIGHT - 1 };
  eq("a clip with no duration still has a grabbable sliver", JSON.stringify(clipsIntersecting(tiny, [row({ id: "a", start: 0, duration: 0 })])), JSON.stringify(["a"]));
}

{
  const rows = [row({ id: "first", start: 0, duration: 5000 }), row({ id: "second", start: 0, duration: 5000 })];
  const secondRow = { startX: LABEL_WIDTH + 1, startY: ROW_SPAN + 1, endX: LABEL_WIDTH + 400, endY: ROW_SPAN + ROW_HEIGHT - 1 };
  eq("rows are hit by their vertical position", JSON.stringify(clipsIntersecting(secondRow, rows)), JSON.stringify(["second"]));
  const inTheGap = { startX: LABEL_WIDTH + 1, startY: ROW_HEIGHT + 1, endX: LABEL_WIDTH + 400, endY: ROW_SPAN - 1 };
  eq("the gap between rows is not part of either", JSON.stringify(clipsIntersecting(inTheGap, rows)), "[]");
}

{
  const backwards = { startX: LABEL_WIDTH + 400, startY: ROW_HEIGHT - 1, endX: LABEL_WIDTH + 1, endY: 1 };
  eq("a marquee drawn right to left and bottom to top selects the same rows", JSON.stringify(clipsIntersecting(backwards, [row({ id: "a", start: 0, duration: 5000 })])), JSON.stringify(["a"]));
}

{
  const rows = [row({ id: "a", start: 0, duration: 5000 }), row({ id: "b", start: 0, duration: 5000 })];
  const tall = { startX: LABEL_WIDTH + 1, startY: 1, endX: LABEL_WIDTH + 400, endY: ROW_SPAN + ROW_HEIGHT };
  eq("a marquee over several rows selects them in row order", JSON.stringify(clipsIntersecting(tall, rows)), JSON.stringify(["a", "b"]));
}

{
  near("zoom 1 is the base scale", msPerPxAt(1), MS_PER_PX);
  near("zoom 2 shows twice the pixels per second", msPerPxAt(2), MS_PER_PX / 2);
  eqn("a zoom past the maximum is the maximum", msPerPxAt(100), msPerPxAt(ZOOM_MAX));
  eqn("a zero zoom reads as the base scale", msPerPxAt(0), msPerPxAt(1));
  eqn("a zoom below the minimum is the minimum", clampZoom(0.01), ZOOM_MIN);
}

{
  near("ten seconds in 600px is the base scale", zoomToFit(10000, 600), 1);
  near("five seconds in 600px doubles", zoomToFit(5000, 600), 2);
  eqn("a long timeline in a narrow panel stops at the minimum", zoomToFit(600000, 100), ZOOM_MIN);
  eqn("an empty timeline stops at the maximum", zoomToFit(0, 600), ZOOM_MAX);
}

{
  const rows = [row({ id: "a", start: 4000, duration: 1000 })];
  const nearStart = { startX: LABEL_WIDTH + 1, startY: 1, endX: LABEL_WIDTH + 200, endY: ROW_HEIGHT - 1 };
  eq("at the base scale the clip starts 240px in", JSON.stringify(clipsIntersecting(nearStart, rows)), "[]");
  eq("zoomed out it starts at 120px", JSON.stringify(clipsIntersecting(nearStart, rows, msPerPxAt(0.5))), JSON.stringify(["a"]));
}

done();
