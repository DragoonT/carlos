// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { fillPage, pinTime } from "../templates/doc/fill.js";
import { previewPage } from "../templates/doc/preview.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1920, fps: 30, duration: 18000 };
const fade = { type: "crossfade", duration: 700, easing: "easeInOut" };
const video = (extra = {}) => ({
  id: "bg", type: "video", start: 0, duration: 18000, in: 0, out: 18000, src: "", slot: "bg1",
  box: { x: 0.5, y: 0.5, w: 1, h: 1, anchor: "center" }, transitionIn: fade, transitionOut: fade,
  bind: { slot: "slot" }, repeat: { over: "slots", time: "split" }, ...extra,
});
const text = (id, value, extra = {}) => ({ id, type: "text", start: 0, duration: 3000, text: value, box: { x: 0.5, y: 0.4, w: 0.8 }, ...extra });
const page = (layers, meta = META) => ({ format: "studio/0.1", meta, layers });
const slots = (n) => Array.from({ length: n }, (_, i) => ({ slot: `bg${i + 1}` }));
const times = (p, type) => p.layers.filter((l) => l.type === type).map((l) => [l.id, l.start, l.duration]);

{

  {
  const __t = "splits a clip's span into crossfaded parts, as the reel chains do";

    const p = fillPage(page([video()]), { slots: slots(4) });
    eq(__t + " #1", __json(times(p, "video")), __json([["bg~0", 0, 5200], ["bg~1", 4500, 5200], ["bg~2", 9000, 5200], ["bg~3", 13500, 4500]]));
    eq(__t + " #2", __json(p.layers.map((l) => l.slot)), __json(["bg1", "bg2", "bg3", "bg4"]));
    eq(__t + " #3" + ": " + String("each part plays its whole length"), __json(p.layers.map((l) => l.out)), __json([5200, 5200, 5200, 4500]));
    eq(__t + " #4", __json(p.layers.map((l) => [!!l.transitionIn, !!l.transitionOut])), __json([[false, true], [true, true], [true, true], [true, false]]));
    const one = fillPage(page([video()]), { slots: slots(1) });
    eq(__t + " #5", __json(times(one, "video")), __json([["bg~0", 0, 18000]]));
    eq(__t + " #6", String(one.layers[0].transitionIn), String(undefined));
    eq(__t + " #7", String(one.layers[0].transitionOut), String(undefined));
  
}

  {
  const __t = "cuts without overlap when the transition is not a crossfade";

    const close = { type: "horizontal-close", duration: 600 };
    const p = fillPage(page([video({ transitionIn: close, transitionOut: close, start: 3000, duration: 9000, out: 9000 })]), { slots: slots(3) });
    eq(__t + " #1", __json(times(p, "video")), __json([["bg~0", 3000, 3000], ["bg~1", 6000, 3000], ["bg~2", 9000, 3000]]));
  
}

  {
  const __t = "runs clones in sequence, each block kept in a group named from its item";

    const layers = [
      { id: "item", type: "group", name: "{$n}. {name}", collapsed: true, keep: true, repeat: { over: "places", time: "sequence" } },
      text("caption", "{$n}. {name}", { parentId: "item", start: 2500, duration: 2400, bind: { duration: "itemMs" } }),
    ];
    const p = fillPage(page(layers), { itemMs: 2000, places: [{ name: "Iceland" }, { name: "Bali" }, { name: "Bagan" }] });
    eq(__t + " #1", __json(times(p, "text")), __json([["caption~0", 2500, 2000], ["caption~1", 4500, 2000], ["caption~2", 6500, 2000]]));
    eq(__t + " #2", __json(p.layers.filter((l) => l.type === "group").map((l) => [l.id, l.name, l.collapsed])), __json([["item~0", "1. Iceland", true], ["item~1", "2. Bali", true], ["item~2", "3. Bagan", true]]));
    ok(__t + " #3", p.layers.filter((l) => l.type === "text").every((l, i) => l.parentId === `item~${i}`));
  
}

  {
  const __t = "overlaps a sequence by the crossfade that ends each clone";

    const p = fillPage(page([video({ start: 1000, duration: 3000, out: 3000, repeat: { over: "slots", time: "sequence" } })]), { slots: slots(3) });
    eq(__t + " #1", __json(times(p, "video")), __json([["bg~0", 1000, 3000], ["bg~1", 3300, 3000], ["bg~2", 5600, 3000]]));
  
}

  {
  const __t = "pins layers to a duration the data moves";

    const layers = [
      { id: "bgc", type: "color-bg", start: 0, duration: 18000, color: "#000" },
      video(),
      text("hook", "Hook"),
      text("cta", "Follow", { start: 16200, duration: 1800 }),
      { id: "bed", type: "audio", src: "file:///media/a.mp3", start: 0, in: 0, out: 18000 },
      { id: "sting", type: "audio", src: "file:///media/s.mp3", start: 17000, in: 200, out: 1200 },
    ];
    const meta = { ...META, bind: { duration: "durationMs" } };
    const p = fillPage(page(layers, meta), { durationMs: 12000, slots: slots(2) });
    const byId = (id) => p.layers.find((l) => l.id === id);
    eq(__t + " #1", String(p.meta.duration), String(12000));
    eq(__t + " #2", String(byId("bgc").duration), String(12000));
    eq(__t + " #3", __json([byId("hook").start, byId("hook").duration]), __json([0, 3000]));
    eq(__t + " #4", __json([byId("cta").start, byId("cta").duration]), __json([10200, 1800]));
    eq(__t + " #5", String(byId("bed").out), String(12000));
    eq(__t + " #6", String(byId("sting").start), String(11000));
    eq(__t + " #7" + ": " + String("a split runs over the pinned span"), __json(times(p, "video")), __json([["bg~0", 0, 6700], ["bg~1", 6000, 6000]]));
    eq(__t + " #8" + ": " + String("an unmoved duration leaves layers as they are"), String(pinTime(layers[2], 18000, 18000)), String(layers[2]));
  
}

  {
  const __t = "previews clones in time, the authored layer as the first";

    const out = previewPage(page([video()]), { slots: slots(3) });
    eq(__t + " #1", __json(out.layers.map((l) => [l.id, l.start, l.duration])), __json([["bg", 0, 6700], ["bg~1", 6000, 6700], ["bg~2", 12000, 6000]]));
  
}

}

}
await main();
done();
