// node-only
import { done, ok } from "@lightstart/test/assert.ts";
import { boxToRect, boxCenter, fitRect } from "../clips/geometry.js";

const META = { width: 1080, height: 1350 };
/** @param {string} label @param {number} a @param {number} b @param {number} [eps] */
const near = (label, a, b, eps = 0.5) => ok(label, Math.abs(a - b) <= eps);
/** @param {string} label @param {any} r @param {any} o */
const rectNear = (label, r, o) => {
  near(`${label} x`, r.x, o.x);
  near(`${label} y`, r.y, o.y);
  near(`${label} w`, r.w, o.w);
  near(`${label} h`, r.h, o.h);
};

rectNear("boxToRect: centered box → top-left pixel rect",
  boxToRect({ x: 0.5, y: 0.5, w: 0.5, h: 0.4, anchor: "center" }, META),
  { x: 540 - 270, y: 675 - 270, w: 540, h: 540 });

rectNear("boxToRect: top-left anchor",
  boxToRect({ x: 0, y: 0, w: 0.5, h: 0.5, anchor: "top-left" }, META),
  { x: 0, y: 0, w: 540, h: 675 });
rectNear("boxToRect: bottom-right anchor",
  boxToRect({ x: 1, y: 1, w: 0.5, h: 0.5, anchor: "bottom-right" }, META),
  { x: 1080 - 540, y: 1350 - 675, w: 540, h: 675 });

rectNear("boxToRect: missing box → full canvas", boxToRect(undefined, META), { x: 0, y: 0, w: 1080, h: 1350 });

{
  const r = boxToRect({ x: 0.5, y: 0.5, w: 0.5, anchor: "center" }, META);
  near("boxToRect: w is half the canvas", r.w, 540);
  near("boxToRect: h defaults to w's fraction", r.h, 0.5 * 1350);
}

{
  const c = boxCenter({ x: 0.5, y: 0.4, w: 0.6, h: 0.5, anchor: "center" }, META);
  near("boxCenter: x is the box centre", c.x, 540);
  near("boxCenter: y is the box centre", c.y, 0.4 * 1350);
}

{
  const box = { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" };
  const cover = fitRect(1920, 1080, box, META, "cover", 1);
  const s = Math.max(1080 / 1920, 1350 / 1080);
  near("fitRect: cover fills width", cover.w, 1920 * s);
  near("fitRect: cover fills height", cover.h, 1080 * s);
  const contain = fitRect(1920, 1080, box, META, "contain", 1);
  const sc = Math.min(1080 / 1920, 1350 / 1080);
  near("fitRect: contain letterboxes width", contain.w, 1920 * sc);
  near("fitRect: contain letterboxes height", contain.h, 1080 * sc);
}

done();
