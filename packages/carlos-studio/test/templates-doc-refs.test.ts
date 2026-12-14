// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { fillTemplate, pageRef, refInputs } from "../templates/doc/fill.js";
import { previewPage } from "../templates/doc/preview.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1350, fps: 1, duration: 1000 };
const text = (id, value, extra = {}) => ({ id, type: "text", start: 0, duration: 1000, text: value, box: { x: 0.5, y: 0.5, w: 0.8 }, ...extra });
const scene = (layers, meta = META) => ({ format: "studio/0.1", meta, layers });
const design = (id, layers, extra = {}) => ({
  manifest: { id, kind: "slide", name: id, ...extra },
  outputs: { slide: { project: { kind: "image" }, pages: [scene(layers)] } },
});
const DESIGNS = {
  "cover/big": design("cover/big", [text("title", "{title|upper}", { bind: { color: "accent" } })], { defaults: { accent: "#fabd2f" } }),
  "cover/quiet": design("cover/quiet", [text("title", "{title}")]),
  "item/plain": design("item/plain", [text("n", "{n}."), text("name", "{name}")]),
};
const SLIDE_KIND = { id: "slide", outputs: { slide: { label: "Slide", kind: "image", meta: META } } };
const resolver = (docs = DESIGNS) => (id) => (docs[id] ? { doc: docs[id], kind: SLIDE_KIND, data: (inputs) => ({ n: "?", ...inputs }) } : null);
const listicle = {
  manifest: { id: "listicle", kind: "list", name: "Listicle" },
  outputs: {
    feed: {
      project: { kind: "carousel" },
      pages: [
        { ...scene([]), template: { id: "{coverStyle}", inputs: "cover" } },
        { ...scene([]), repeat: { over: "entries" }, template: { id: "item/plain", inputs: { name: "entries.0.name", n: "$n" } } },
        { ...scene([text("thanks", "Thanks {handle}")]), template: { id: "cover/big", inputs: { title: "Old" } } },
      ],
    },
  },
};
const data = { coverStyle: "cover/big", cover: { title: "Top places" }, handle: "@rio", entries: [{ name: "Iceland" }, { name: "Bali" }] };

{

  {
  const __t = "knows a reference from a page that records its design";

    eq(__t + " #1", __json(pageRef(listicle.outputs.feed.pages[0])), __json({ id: "{coverStyle}", inputs: "cover" }));
    eq(__t + " #2" + ": " + String("a page with layers only records where it came from"), String(pageRef(listicle.outputs.feed.pages[2])), String(null));
    eq(__t + " #3", __json(refInputs({ id: "x", inputs: "cover" }, data)), __json({ title: "Top places" }));
    eq(__t + " #4", __json(refInputs({ id: "x", inputs: { name: "entries.1.name", gone: "nope", n: "$n" } }, { ...data, $n: 2 })), __json({ name: "Bali", n: 2 }));
  
}

  {
  const __t = "fills each reference from its inputs, stamped with where it came from";

    const { outputs, warnings, missing } = fillTemplate(listicle, data, { resolve: resolver() });
    eq(__t + " #1", __json(warnings), __json([]));
    eq(__t + " #2", __json(missing), __json([]));
    const pages = outputs.feed.pages;
    eq(__t + " #3", String(pages.length), String(4));
    eq(__t + " #4" + ": " + String("the referenced template's defaults apply"), __json(pages[0].layers.map((l) => [l.text, l.color])), __json([["TOP PLACES", "#fabd2f"]]));
    eq(__t + " #5", __json(pages[0].template), __json({ id: "cover/big", inputs: { title: "Top places" } }));
    eq(__t + " #6", __json(pages.slice(1, 3).map((p) => p.layers.map((l) => l.text))), __json([["1.", "Iceland"], ["2.", "Bali"]]));
    eq(__t + " #7", __json(pages[2].template), __json({ id: "item/plain", inputs: { name: "Bali", n: 2 } }));
    eq(__t + " #8", __json(pages[3].layers.map((l) => l.text)), __json(["Thanks @rio"]));
    eq(__t + " #9", __json(pages[3].template), __json({ id: "cover/big", inputs: { title: "Old" } }));
  
}

  {
  const __t = "swaps a design through a placeholder id";

    const { outputs } = fillTemplate(listicle, { ...data, coverStyle: "cover/quiet" }, { resolve: resolver() });
    eq(__t + " #1", __json(outputs.feed.pages[0].layers.map((l) => l.text)), __json(["Top places"]));
  
}

  {
  const __t = "reports what it cannot resolve and leaves a blank page in its place";

    const { outputs, warnings, missing } = fillTemplate(listicle, { ...data, coverStyle: "cover/gone" }, { resolve: resolver() });
    eq(__t + " #1", __json(missing), __json(["cover/gone"]));
    ok(__t + " #2" + ": " + String(warnings.join("\n")), warnings.includes('feed: no template "cover/gone"'));
    eq(__t + " #3", __json(outputs.feed.pages[0].layers), __json([]));
    eq(__t + " #4", String(outputs.feed.pages.length), String(4));
    eq(__t + " #5", __json(fillTemplate(listicle, data).missing.sort()), __json(["cover/big", "item/plain"]));
  
}

  {
  const __t = "stops a reference that loops";

    const loop = { manifest: { id: "loop", kind: "slide", name: "Loop" }, outputs: { slide: { pages: [{ ...scene([]), template: { id: "loop" } }] } } };
    const { warnings } = fillTemplate(loop, {}, { resolve: () => ({ doc: loop }) });
    ok(__t + " #1" + ": " + String(warnings.join("\n")), warnings.some((w) => /referenced more than 4 deep/.test(w)));
  
}

  {
  const __t = "previews a reference as the page it stands for";

    const missing = new Set();
    const out = previewPage(listicle.outputs.feed.pages[0], data, { resolve: resolver(), missing });
    eq(__t + " #1", __json(out.layers.map((l) => l.text)), __json(["TOP PLACES"]));
    const blank = previewPage(listicle.outputs.feed.pages[0], { ...data, coverStyle: "cover/new" }, { resolve: resolver(), missing });
    eq(__t + " #2", __json(blank.layers), __json([]));
    eq(__t + " #3", __json([...missing]), __json(["cover/new"]));
  
}

}

}
await main();
done();
