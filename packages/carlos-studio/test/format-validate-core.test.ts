// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { createValidator, FORMAT } from "../format/validate-core.js";

const { validateScene } = createValidator({
  LAYER_TYPES: ["text", "color-bg", "image", "group", "audio"],
  ANIMATION_IDS: ["fade-in"],
  FILTER_IDS: ["grain"],
  FONTS: ["Anton", "Manrope"],
  SHAPES: ["rect"],
  TRANSITIONS: ["crossfade"],
  EASING_NAMES: ["easeOut"],
  MEDIA_URI_PREFIX: "file:///media/",
});

/** @param {Record<string, unknown>} layer */
const sceneWith = (layer) => ({
  format: FORMAT,
  meta: { width: 1080, height: 1920, fps: 30, duration: 5000 },
  layers: [{ id: "t1", type: "text", start: 0, duration: 1000, text: "Hook", ...layer }],
});

{
  const out = validateScene(sceneWith({ fontFamily: "token:font.heading|Anton" }));
  eq("a brand token stands in for a font family", JSON.stringify(out.errors), "[]");
}

eq("a registered family still passes", JSON.stringify(validateScene(sceneWith({ fontFamily: "Anton" })).errors), "[]");

{
  const out = validateScene(sceneWith({ fontFamily: "Comic Sans" }));
  eqn("an unknown bare family errors once", out.errors.length, 1);
  ok("an unknown bare family names the font", /unknown font "Comic Sans"/.test(out.errors[0]));
}

{
  const out = validateScene(sceneWith({ spans: [{ text: "Hook", fontFamily: "token:font.body|Manrope" }] }));
  eq("a span takes a token too", JSON.stringify(out.errors), "[]");
}

{
  const out = validateScene(sceneWith({ spans: [{ text: "Hook", fontFamily: "Papyrus" }] }));
  eqn("an unknown family in a span errors once", out.errors.length, 1);
  ok("an unknown family in a span names the span", /spans\[0\] unknown font "Papyrus"/.test(out.errors[0]));
}

{
  const scene = { ...sceneWith({}), markers: [{ id: "m-a1b2c3", ms: 400 }] };
  eq("a marker needs only a string id", JSON.stringify(validateScene(scene).errors), "[]");
  const bad = { ...sceneWith({}), markers: [{ id: 3, ms: 400 }, { id: "m-x", ms: -1 }] };
  eqn("two bad markers error twice", validateScene(bad).errors.length, 2);
}

/** @param {string} src */
const imageScene = (src) => ({
  format: FORMAT,
  meta: { width: 1080, height: 1080, fps: 1, duration: 1000 },
  layers: [{ id: "p", type: "image", start: 0, duration: 1000, src }],
});

for (const src of ["file:///media/_library/ab.jpg", "https://example.com/a.jpg", "/assets/place-images/bar.jpg"])
  eq(`an image from ${src} passes`, JSON.stringify(validateScene(imageScene(src)).errors), "[]");

for (const src of ["//cdn.example.com/a.jpg", "{photo}", "assets/a.jpg"]) {
  const out = validateScene(imageScene(src));
  eqn(`an image src ${src} is refused once`, out.errors.length, 1);
  ok(`an image src ${src} names the served-path rule`, /a path the app serves/.test(out.errors[0]));
}

{
  eq(
    "a text may fit its lines and change its case",
    JSON.stringify(validateScene(sceneWith({ autoFit: { maxLines: 1, minSize: 30, sizes: [40, 34, 30] }, textTransform: "uppercase" })).errors),
    "[]",
  );
  const out = validateScene(sceneWith({ autoFit: { maxLines: 1.5, minSize: -2, sizes: ["a"] }, textTransform: "shout" }));
  eqn("bad autoFit and textTransform error four times", out.errors.length, 4);
}

{
  const scene = {
    ...sceneWith({ text: "{name}", showIf: ["name", "!hidden"], bind: { color: "tone", opacity: { path: "level", map: { low: 0.5 }, fallback: 1 } }, cycle: { color: ["#fff"] }, at: { 0: { opacity: 0.5 } } }),
    showIf: "$multi",
    repeat: { over: "items", per: 6 },
  };
  scene.meta = { ...scene.meta, bind: { background: "bg" }, when: [{ if: "items|len>6", set: { duration: 2000 } }] };
  scene.layers.push({ id: "g", type: "group", start: 0, duration: 0, keep: true, stack: { y: 0.2 }, repeat: { over: "items", place: { step: { y: 0.1 } } } });
  scene.layers.push({ ...scene.layers[0], id: "t2", parentId: "g", flow: { after: 10 }, attach: { to: "t1" }, when: [], highlight: [{ match: "name", style: { italic: true } }] });
  eq("template markup passes when it is well formed", JSON.stringify(validateScene(scene).errors), "[]");
}

{
  const scene = {
    ...sceneWith({ showIf: 3, bind: ["color"], repeat: { place: {} }, cycle: [], at: "first", keep: "yes", when: { if: "a" }, highlight: "hl", stack: [], flow: false, attach: "t0" }),
    showIf: [1],
    repeat: { over: "items", per: 0 },
  };
  scene.meta = { ...scene.meta, bind: { background: 5 }, when: {} };
  const errors = validateScene(scene).errors.join("\n");
  for (const [name, pattern] of [
    ["scene showIf", /scene: showIf must be a condition/],
    ["scene repeat.per", /scene: repeat.per must be a whole number from 1/],
    ["scene.meta bind", /scene.meta: bind.background must be an expression/],
    ["layer showIf", /\(t1\): showIf must be a condition/],
    ["layer bind", /\(t1\): bind must map props to expressions/],
    ["layer repeat", /\(t1\): repeat needs over/],
    ["layer cycle", /\(t1\): cycle must be an object/],
    ["layer at", /\(t1\): at must be an object/],
    ["layer keep", /\(t1\): keep must be true or false/],
    ["layer when", /\(t1\): when must be a list of rules/],
    ["layer highlight", /\(t1\): highlight must be a list of rules/],
    ["layer stack", /\(t1\): stack must be an object/],
    ["layer flow", /\(t1\): flow must be an object/],
    ["layer attach", /\(t1\): attach must be an object/],
    ["scene.meta when", /scene.meta: when must be a list of rules/],
  ])
    ok(`template markup of the wrong shape refuses ${name}`, pattern.test(errors));
}

{
  const scene = sceneWith({});
  scene.layers.push({ id: "a1", type: "audio", src: "", bind: { src: "audioSrc" }, start: 0, in: 0, out: 1000 });
  eq("a template's audio may leave its src to a bind", JSON.stringify(validateScene(scene).errors.filter((e) => e.includes("(a1)"))), "[]");
  scene.layers.push({ id: "a2", type: "audio", src: "", start: 0, in: 0, out: 1000 });
  ok("audio with no src and no bind errors", /\(a2\): audio needs/.test(validateScene(scene).errors.join("\n")));
}

done();
