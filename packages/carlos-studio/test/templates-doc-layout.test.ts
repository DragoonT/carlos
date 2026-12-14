// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { fillPage, fillTemplate } from "../templates/doc/fill.js";
import { layerHeight } from "../templates/doc/layout.js";
import { estLines } from "../templates/measure.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1440, fps: 1, duration: 1000 };
const text = (id, value, extra = {}) => ({ id, type: "text", start: 0, duration: 1000, text: value, fontSize: 40, box: { x: 0.09, y: 0.5, w: 0.84, anchor: "center" }, ...extra });
const rect = (id, extra = {}) => ({ id, type: "shape", shape: "rect", start: 0, duration: 1000, color: "#fff", box: { x: 0.2, y: 0.5, w: 0.1, h: 12 / 1440, anchor: "center" }, ...extra });
const page = (layers, meta = META) => ({ format: "studio/0.1", meta, layers });
const byId = (p, id) => p.layers.find((l) => l.id === id);
const y = (p, id) => byId(p, id).box.y;
const near = (a, b, msg) => ok("check #1" + ": " + String(`${msg ?? ""} ${a} vs ${b}`), Math.abs(a - b) < 1e-6);

{

  {
  const __t = "measures a text by estimated lines, size and leading";

    const layer = text("t", "A headline long enough to wrap onto a second line", { fontSize: 90, box: { x: 0.09, y: 0.5, w: 0.56 }, flow: { charWidth: 0.56, leading: 1.1 } });
    eq(__t + " #1", String(layerHeight(layer, META)), String(estLines(layer.text, 90, 0.56, 1080, 0.56) * 90 * 1.1));
    eq(__t + " #2", String(layerHeight(rect("r", { flow: { height: 12 } }), META)), String(12));
    eq(__t + " #3", String(layerHeight(rect("r"), META)), String(12));
  
}

  {
  const __t = "wraps the estimate at word boundaries, as the renderer does";

    eq(__t + " #1", String(estLines("Pedra do Arpoador", 100, 0.5, 1000, 0.5)), String(2));
    eq(__t + " #2", String(estLines("Pedra do Arpoador", 100, 0, 1000, 0.5)), String(1));
    eq(__t + " #3", String(estLines("one\ntwo", 100, 0, 1000, 0.5)), String(2));
  
}

  {
  const __t = "measures a text at the size its autoFit settles on, held to its lines, at its line height";

    const name = (value, extra = {}) => text("n", value, { fontSize: 150, box: { x: 0.08, y: 0.5, w: 0.84, anchor: "bottom" }, lineHeight: 1.02, flow: { charWidth: 0.44 }, autoFit: { maxLines: 2, sizes: [132, 116, 100] }, ...extra });
    eq(__t + " #1", String(layerHeight(name("MIRANTE DONA MARTA"), META)), String(2 * 150 * 1.02));
    eq(__t + " #2", String(layerHeight(name("BAR BIP BIP"), META)), String(150 * 1.02));
    eq(__t + " #3", String(layerHeight(name("PRAIA VERMELHA E PÃO DE AÇÚCAR"), META)), String(2 * 132 * 1.02));
    eq(__t + " #4" + ": " + String("held to its lines at the smallest size"), String(layerHeight(name("A NAME FAR TOO LONG TO EVER FIT ON TWO LINES OF THIS PAGE"), META)), String(2 * 100 * 1.02));
    eq(__t + " #5" + ": " + String("flow.leading wins"), String(layerHeight(name("BAR BIP BIP", { flow: { charWidth: 0.44, leading: 1.3 } }), META)), String(150 * 1.3));
  
}

  {
  const __t = "stacks flow children from the top, a gap being after plus before, skipping what is not there";

    const layers = [
      { id: "s", type: "group", start: 0, duration: 0, stack: { y: 0.13, anchor: "top" } },
      text("eyebrow", "{eyebrow}", { parentId: "s", fontSize: 24, flow: { height: 24 * 1.15, after: 34 } }),
      rect("square", { parentId: "s", attach: { to: "eyebrow" } }),
      text("head", "{title}", { parentId: "s", fontSize: 90, box: { x: 0.09, y: 0, w: 0.84 }, flow: { charWidth: 0.56, leading: 1.1, after: 26 } }),
      rect("strip", { parentId: "s", flow: { height: 12, after: 30 } }),
      text("body", "{body}", { parentId: "s", fontSize: 32, box: { x: 0.09, y: 0, w: 0.64 }, flow: { charWidth: 0.5, leading: 1.3 } }),
    ];
    const H = 1440;
    const data = { eyebrow: "Kicker", title: "A headline", body: "Some body text" };
    const full = fillPage(page(layers), data);
    let cursor = H * 0.13;
    near(y(full, "eyebrow"), (cursor + 24 * 1.15 / 2) / H, "eyebrow");
    near(y(full, "square"), y(full, "eyebrow"), "the square sits on the eyebrow");
    cursor += 24 * 1.15 + 34;
    const hBlock = estLines("A headline", 90, 0.84, 1080, 0.56) * 90 * 1.1;
    near(y(full, "head"), (cursor + hBlock / 2) / H, "head");
    cursor += hBlock + 26;
    near(y(full, "strip"), (cursor + 6) / H, "strip");
    cursor += 12 + 30;
    near(y(full, "body"), (cursor + estLines("Some body text", 32, 0.64, 1080, 0.5) * 32 * 1.3 / 2) / H, "body");
    const bare = fillPage(page(layers), { eyebrow: "", title: "A headline", body: "" });
    eq(__t + " #1", String(byId(bare, "eyebrow")), String(undefined));
    near(y(bare, "head"), (H * 0.13 + hBlock / 2) / H, "without an eyebrow the head starts the stack");
    ok(__t + " #2" + ": " + String("layout keys are stripped"), !bare.layers.some((l) => "flow" in l || "stack" in l || "attach" in l));
    ok(__t + " #3" + ": " + String("a stack group dissolves"), !bare.layers.some((l) => l.type === "group"));
  
}

  {
  const __t = "centers a stack, bottoms one, or holds it on a named child";

    const base = (anchor) => [
      { id: "s", type: "group", start: 0, duration: 0, stack: { y: 0.5, anchor } },
      text("a", "One", { parentId: "s", flow: { height: 100, after: 20 } }),
      text("b", "Two", { parentId: "s", flow: { height: 60 } }),
    ];
    const H = 1440;
    const center = fillPage(page(base("center")), {});
    near(y(center, "a"), (H * 0.5 - 90 + 50) / H, "centered");
    const bottom = fillPage(page(base("bottom")), {});
    near(y(bottom, "b"), (H * 0.5 - 30) / H, "bottom anchored");
    const held = fillPage(page(base("b")), {});
    near(y(held, "b"), 0.5, "the named child sits at y");
    near(y(held, "a"), (H * 0.5 - 30 - 20 - 50) / H, "the rest flows around it");
  
}

  {
  const __t = "attaches to a target's edges with an offset, following a chain";

    const layers = [
      text("title", "{title}", { fontSize: 88, box: { x: 0.5, y: 0.74, w: 0.88 }, flow: { charWidth: 0.5 } }),
      text("eyebrow", "{eyebrow}", { fontSize: 26, attach: { to: "title", edge: "top", offset: -0.06 } }),
      rect("rule", { attach: { to: "eyebrow", offset: 0.032 } }),
      text("sub", "{sub}", { fontSize: 32, attach: { to: "title", edge: "bottom", offset: 0.05 } }),
    ];
    const p = fillPage(page(layers), { title: "A title", eyebrow: "Eye", sub: "Sub" });
    const half = (estLines("A title", 88, 0.88, 1080, 0.5) * 88 * 1.15) / 2 / 1440;
    near(y(p, "eyebrow"), 0.74 - half - 0.06);
    near(y(p, "rule"), y(p, "eyebrow") + 0.032);
    near(y(p, "sub"), 0.74 + half + 0.05);
  
}

  {
  const __t = "stacks repeated children in flow, and a clone carries its stack to its slot";

    const blocks = [
      { id: "s", type: "group", start: 0, duration: 0, stack: { y: 0.4 } },
      text("head", "{title}", { parentId: "s", flow: { height: 50, after: 40 } }),
      text("block", "{text}", { parentId: "s", repeat: { over: "blocks", place: { step: { y: 0 } } }, flow: { height: 30, after: 24 } }),
    ];
    const p = fillPage(page(blocks), { title: "T", blocks: [{ text: "one" }, { text: "two" }] });
    const H = 1440;
    near(y(p, "block~0"), (H * 0.4 + 50 + 40 + 15) / H);
    near(y(p, "block~1"), (H * 0.4 + 50 + 40 + 30 + 24 + 15) / H);
    const tips = [
      { id: "tip", type: "group", start: 0, duration: 0, stack: { y: 0.23 }, repeat: { over: "tips", max: 2, place: { slots: [{ dy: 0 }, { dy: 0.38 }] } } },
      text("tip-head", "{title}", { parentId: "tip", flow: { height: 60, after: 14 } }),
      text("tip-lead", "{lead}", { parentId: "tip", flow: { height: 40 } }),
    ];
    const two = fillPage(page(tips), { tips: [{ title: "A", lead: "a" }, { title: "B", lead: "b" }, { title: "C" }] });
    near(y(two, "tip-head~1"), (H * 0.61 + 30) / H, "the second block starts at its slot");
    eq(__t + " #1" + ": " + String("no more clones than slots"), String(byId(two, "tip-head~2")), String(undefined));
  
}

}

{

  {
  const __t = "applies when rules before binds, conditions and all";

    const p = fillPage(page([text("t", "{title}", { fontSize: 100, when: [{ if: "title|len>14", set: { fontSize: 84 } }, { if: "photoUri", set: { "box.w": 0.56 } }], bind: { color: "titleColor" } })]), { title: "A title longer than fourteen", photoUri: "p.jpg", titleColor: "#abc" });
    eq(__t + " #1", String(byId(p, "t").fontSize), String(84));
    eq(__t + " #2", String(byId(p, "t").box.w), String(0.56));
    eq(__t + " #3", String(byId(p, "t").color), String("#abc"));
  
}

  {
  const __t = "fills at least min clones, keeping placeholder photos, and places clones in slots with their rotation";

    const fan = [
      { id: "print", type: "group", start: 0, duration: 0, repeat: { over: "photos", as: "photo", min: 5, place: { slots: [{ dx: 0, rotation: -5 }, { dx: 0.19, rotation: 3 }, { dx: 0.38, rotation: -2 }, { dx: 0.57, rotation: 4 }, { dx: 0.76, rotation: -3 }] } } },
      rect("card", { parentId: "print", box: { x: 0.12, y: 0.55, w: 0.17, h: 0.16, anchor: "center" } }),
      { id: "pic", type: "image", start: 0, duration: 1000, src: "", bind: { src: "photo" }, pivotX: 0.12, pivotY: 0.55, placeholder: { color: "#9ca3af", label: " " }, parentId: "print", box: { x: 0.12, y: 0.54, w: 0.15, h: 0.12, anchor: "center" } },
    ];
    const p = fillPage(page(fan), { photos: ["a.jpg", "b.jpg"] });
    eq(__t + " #1", __json(p.layers.filter((l) => l.type === "image").map((l) => [l.src, l.rotation, l.box.x, l.pivotX])), __json([
      ["a.jpg", -5, 0.12, 0.12], ["b.jpg", 3, 0.31, 0.31], ["", -2, 0.5, 0.5], ["", 4, 0.69, 0.69], ["", -3, 0.88, 0.88],
    ]));
    const named = fillPage(page([
      { id: "row", type: "group", start: 0, duration: 0, repeat: { over: "items", min: 3, max: 3, place: { step: { y: 0.1 } } } },
      text("name", "{name}", { parentId: "row" }),
      text("n", "{$n}.", { parentId: "row", showIf: "!$empty" }),
    ]), { items: [{ name: "One" }] });
    eq(__t + " #2", __json(named.layers.map((l) => [l.id, l.text])), __json([["name~0", "One"], ["n~0", "1."]]));
  
}

  {
  const __t = "spreads rows over a band";

    const rows = [
      { id: "row", type: "group", start: 0, duration: 0, repeat: { over: "items", place: { spread: { axis: "y", from: 0.26, to: 0.88, at: 0.4 } } } },
      rect("icon", { parentId: "row", box: { x: 0.1, y: 0.26, w: 0.04, h: 0.03, anchor: "center" } }),
    ];
    const p = fillPage(page(rows), { items: [{}, {}] });
    near(byId(p, "icon~0").box.y, 0.26 + 0.62 * 0.4 / 2);
    near(byId(p, "icon~1").box.y, 0.26 + 0.62 * 1.4 / 2);
  
}

  {
  const __t = "puts a template's defaults under the data";

    const doc = { manifest: { id: "d", kind: "k", name: "D", defaults: { accent: "#22c55e", titleSize: 88 } }, outputs: { page: { project: { kind: "image" }, pages: [page([text("t", "{title}", { bind: { color: "accent", fontSize: "titleSize" } })])] } } };
    const [p] = fillTemplate(doc, { title: "Hi", accent: " " }).outputs.page.pages;
    eq(__t + " #1", String(byId(p, "t").color), String("#22c55e"));
    eq(__t + " #2", String(byId(p, "t").fontSize), String(88));
  
}

  {
  const __t = "highlights occurrences, the first per line, whole lines, and sets props on a match";

    const all = fillPage(page([text("t", "Go big, go home", { highlight: [{ match: "hl", style: { color: "{accent}" }, set: { highlightColor: "{accent}" } }] })]), { hl: "go", accent: "#f00" });
    eq(__t + " #1", __json(byId(all, "t").spans), __json([{ text: "Go", color: "#f00" }, { text: " big, " }, { text: "go", color: "#f00" }, { text: " home" }]));
    eq(__t + " #2", String(byId(all, "t").highlightColor), String("#f00"));
    const none = fillPage(page([text("t", "Nothing here", { highlight: [{ match: "hl", style: { color: "#f00" }, set: { highlightColor: "#f00" } }] })]), { hl: "zzz" });
    eq(__t + " #3", String(byId(none, "t").spans), String(undefined));
    eq(__t + " #4" + ": " + String("set applies only on a match"), String(byId(none, "t").highlightColor), String(undefined));
    const lines = fillPage(page([text("t", "How to start\nas a travel\ncreator", {
      highlight: [{ lines: "first", style: { fontWeight: 700 } }, { lines: "rest", style: { fontWeight: 400 } }, { match: "hl", perLine: true, style: { italic: true, bgColor: "{accent}" } }],
    })]), { hl: "travel", accent: "#c0531f" });
    eq(__t + " #5", __json(byId(lines, "t").spans), __json([
      { text: "How to start", fontWeight: 700 }, { text: "\n" }, { text: "as a ", fontWeight: 400 },
      { text: "travel", fontWeight: 400, italic: true, bgColor: "#c0531f" }, { text: "\n" }, { text: "creator", fontWeight: 400 },
    ]));
    const exact = fillPage(page([text("t", "The BEST best", { highlight: [{ match: "hl", first: true, caseSensitive: true, style: { italic: true } }] })]), { hl: "best" });
    eq(__t + " #6", __json(byId(exact, "t").spans), __json([{ text: "The BEST " }, { text: "best", italic: true }]));
  
}

  {
  const __t = "keeps bound spans over highlight rules";

    const p = fillPage(page([text("t", "Plain", { bind: { spans: "spans" }, highlight: [{ match: "hl", style: { color: "#f00" } }] })]), { hl: "Plain", spans: [{ text: "Bound", color: "#0f0" }] });
    eq(__t + " #1", __json(byId(p, "t").spans), __json([{ text: "Bound", color: "#0f0" }]));
  
}
  {
  const __t = "keeps a layer marked keep even when it fills empty";

    const p = fillPage(page([text("footer", "{brand|default:' '}", { keep: true }), text("gone", "{brand}")]), { brand: "" });
    eq(__t + " #1", __json(p.layers.map((l) => [l.id, l.text, l.keep])), __json([["footer", " ", undefined]]));
  
}

}

}
await main();
done();
