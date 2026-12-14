// node-only
import { FORMAT } from "../format/validate-core.js";
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { OP_SPECS, applyOps, buildClipDefaults, stateFiles, validateEditState } from "../timeline/edit.js";
import BUILTINS from "../data/builtin-templates.js";
import KINDS from "../data/template-kinds.js";
import { docFromModule } from "../templates/doc/library.js";
import { kindData } from "../templates/doc/kind.js";

const videoState = () => ({
  project: { slug: "demo", name: "Demo", kind: "video" },
  timeline: {
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 5000 },
    layers: [
      { id: "a", type: "color-bg", start: 0, duration: 5000, color: "#0a0a0a" },
      { id: "b", type: "text", start: 0, duration: 2000, text: "Hook", box: { x: 0.5, y: 0.4 } },
    ],
  },
  pages: null,
  page: 0,
});

/** @param {string} text @param {string} background */
const page = (text, background) => ({
  format: FORMAT,
  meta: { width: 1080, height: 1440, fps: 1, duration: 1000, background },
  layers: [{ id: `p-${text}`, type: "text", start: 0, duration: 1000, text }],
});

/** @param {any[]} [pages] */
const carouselState = (pages = [page("One", "#111111"), page("Two", "#222222")]) => ({
  project: { slug: "deck", name: "Deck", kind: "carousel", activePage: 0 },
  timeline: null,
  pages,
  page: 0,
});

const designs = new Map(BUILTINS.map((module) => [module.manifest.id, docFromModule(module)]));
const kinds = new Map(KINDS.map((kind) => [kind.id, kind]));
/** @param {string} id */
const getTemplate = (id) => {
  const doc = designs.get(id);
  const kind = doc ? kinds.get(doc.manifest.kind) ?? null : null;
  return doc ? { doc, kind, data: (/** @type {Record<string, unknown>} */ inputs) => (kind ? kindData(kind, inputs) : inputs) } : null;
};
const ctx = { getSnippet: () => null, getTemplate, playheadMs: 1500, slug: "demo" };
const ctx0 = { ...ctx, playheadMs: 0 };

/** @param {any} state @param {any[]} ops @param {any} [c] @param {string} [label] */
const run = (state, ops, c = ctx, label = "ops") => {
  const r = applyOps(state, ops, c);
  eq(`${label}: ops apply cleanly`, JSON.stringify(r.errors), "[]");
  return r;
};

/** @param {any} scene */
const layerIds = (scene) => scene.layers.map((/** @type {any} */ l) => l.id);

{
  const names = OP_SPECS.map((s) => s.op);
  eqn("OP_SPECS names every op exactly once", new Set(names).size, names.length);
  for (const spec of OP_SPECS) {
    ok(`OP_SPECS ${spec.op} has a known scope`, ["scene", "pages", "project"].includes(spec.scope));
    ok(`OP_SPECS ${spec.op} declares args and a note`, spec.args.length > 0 && spec.note.length > 0);
  }
}

{
  const r = run(videoState(), [{ op: "add_layer", layer: { type: "text", text: "Second", box: { x: 0.5, y: 0.8 } } }], ctx, "add_layer");
  const added = r.state.timeline.layers.at(-1);
  eq("add_layer fills the type defaults", added.type, "text");
  eq("add_layer keeps the text", added.text, "Second");
  eq("add_layer keeps the box", JSON.stringify(added.box), JSON.stringify({ x: 0.5, y: 0.8 }));
  eqn("add_layer starts at the playhead", added.start, 1500);
  eq("add_layer reports the new id", JSON.stringify(r.newIds), JSON.stringify([added.id]));
  eq("add_layer labels the edit", JSON.stringify(r.labels), JSON.stringify(["Add Text overlay"]));
  eq("add_layer touches the timeline", JSON.stringify(r.touched), JSON.stringify(["timeline"]));

  const placed = run(videoState(), [{ op: "add_layer", layer: { type: "text", text: "Back" }, index: 0 }], ctx, "add_layer at index 0");
  eq("add_layer can place itself in z-order", placed.state.timeline.layers[0].text, "Back");
}

{
  const r = applyOps(videoState(), [{ op: "add_layer", layer: { type: "hologram" } }], ctx);
  ok("add_layer refuses a type that is not a clip type", /^ops\[0\] add_layer: unknown layer type "hologram"/.test(r.errors[0]));
}

{
  const one = run(videoState(), [{ op: "patch_layer", id: "b", patch: { text: "New" } }], ctx, "patch_layer");
  eq("patch_layer merges", one.state.timeline.layers[1].text, "New");
  eq("patch_layer labels the edit", JSON.stringify(one.labels), JSON.stringify(["Edit clip"]));

  const many = run(videoState(), [{ op: "patch_layers", ids: ["a", "b"], patch: { opacity: 0.5 } }], ctx, "patch_layers");
  eq("patch_layers merges into each id", JSON.stringify(many.state.timeline.layers.map((l) => l.opacity)), JSON.stringify([0.5, 0.5]));
  eq("patch_layers labels the edit", JSON.stringify(many.labels), JSON.stringify(["Edit clips"]));

  const bad = applyOps(videoState(), [{ op: "patch_layer", id: "zz", patch: {} }], ctx);
  eq("patch_layer names a missing id", bad.errors[0], 'ops[0] patch_layer: no layer "zz"');
}

{
  const grouped = run(videoState(), [{ op: "group_layers", ids: ["a", "b"], name: "Both" }], ctx, "group_layers");
  const groupId = grouped.newIds[0];
  const r = run(grouped.state, [{ op: "remove_layer", id: groupId }], ctx, "remove_layer");
  eq("remove_layer takes a group's children with it", JSON.stringify(layerIds(r.state.timeline)), "[]");
  eq("remove_layer labels the edit", JSON.stringify(r.labels), JSON.stringify(["Delete layer"]));
}

{
  const forms = [
    [{ op: "move_layer", id: "b", to: 0 }, "Reorder layer"],
    [{ op: "move_layer", id: "a", to: "front" }, "Bring to front"],
    [{ op: "move_layer", id: "b", to: "back" }, "Send to back"],
    [{ op: "move_layer", id: "a", to: "up" }, "Bring forward"],
    [{ op: "move_layer", id: "b", to: "down" }, "Send backward"],
  ];
  for (const [op, label] of forms) {
    const r = run(videoState(), [op], ctx, `move_layer ${op.to}`);
    eq(`move_layer ${op.to} reorders`, JSON.stringify(layerIds(r.state.timeline)), JSON.stringify(["b", "a"]));
    eq(`move_layer ${op.to} labels the edit`, JSON.stringify(r.labels), JSON.stringify([label]));
  }
  const bad = applyOps(videoState(), [{ op: "move_layer", id: "a", to: "sideways" }], ctx);
  ok("move_layer refuses an unknown target", /to must be a number or one of front, back, up, down/.test(bad.errors[0]));
}

{
  const grouped = run(videoState(), [{ op: "group_layers", ids: ["b"], name: "Text" }], ctx, "group_layers");
  const groupId = grouped.newIds[0];
  const r = run(grouped.state, [{ op: "move_layer", id: groupId, to: 0 }], ctx, "move group");
  eq("a numeric move carries a group's children along", JSON.stringify(layerIds(r.state.timeline)), JSON.stringify([groupId, "b", "a"]));
  eq("moving a group labels the edit", JSON.stringify(r.labels), JSON.stringify(["Reorder group"]));
}

{
  const r = run(videoState(), [{ op: "duplicate_layer", id: "a" }], ctx, "duplicate_layer");
  eqn("duplicate_layer adds a layer", r.state.timeline.layers.length, 3);
  eq("duplicate_layer copies above the original", r.state.timeline.layers[1].id, r.newIds[0]);
  eq("duplicate_layer keeps the type", r.state.timeline.layers[1].type, "color-bg");
  eq("duplicate_layer labels the edit", JSON.stringify(r.labels), JSON.stringify(["Duplicate layer"]));
}

{
  const grouped = run(videoState(), [{ op: "group_layers", ids: ["a", "b"], name: "Both" }], ctx, "group_layers");
  const groupId = grouped.newIds[0];
  const r = run(grouped.state, [{ op: "duplicate_layer", id: groupId }], ctx, "duplicate group");
  const layers = r.state.timeline.layers;
  const copyId = r.newIds[0];
  ok("the copied group gets a fresh id", copyId !== groupId);
  const copies = layers.filter((l) => l.parentId === copyId);
  eqn("both children are copied", copies.length, 2);
  eq("the copies keep their order", JSON.stringify(copies.map((l) => l.type)), JSON.stringify(["color-bg", "text"]));
  ok("the copies get fresh ids", copies.every((c) => c.id !== "a" && c.id !== "b"));
  eqn("the original keeps its children", layers.filter((l) => l.parentId === groupId).length, 2);
  const copyIdx = layers.findIndex((l) => l.id === copyId);
  const lastOriginal = Math.max(...layers.map((l, i) => (l.id === groupId || l.parentId === groupId ? i : -1)));
  ok("the copy sits after the whole original group", copyIdx > lastOriginal);
  eq("the copied group is named copy", layers.find((l) => l.id === copyId).name, "Both copy");
}

{
  const grouped = run(videoState(), [{ op: "group_layers", ids: ["a", "b"], name: "Both" }], ctx, "group_layers");
  const groupId = grouped.newIds[0];
  const group = grouped.state.timeline.layers.find((l) => l.id === groupId);
  eq("group_layers names the group", group.name, "Both");
  eq("group_layers labels the edit", JSON.stringify(grouped.labels), JSON.stringify(["Group layers"]));

  const loosened = run(grouped.state, [{ op: "remove_from_group", id: "b" }], ctx, "remove_from_group");
  ok("remove_from_group clears the parentId", loosened.state.timeline.layers.find((l) => l.id === "b").parentId === undefined);
  eq("remove_from_group labels the edit", JSON.stringify(loosened.labels), JSON.stringify(["Remove from group"]));

  const flat = run(loosened.state, [{ op: "ungroup", id: groupId }], ctx, "ungroup");
  eq("ungroup flattens the group", JSON.stringify(layerIds(flat.state.timeline)), JSON.stringify(["a", "b"]));
  eq("ungroup labels the edit", JSON.stringify(flat.labels), JSON.stringify(["Ungroup"]));

  const bad = applyOps(videoState(), [{ op: "ungroup", id: "a" }], ctx);
  eq("ungroup names a missing group", bad.errors[0], 'ops[0] ungroup: no group "a"');
}

{
  const snip = {
    id: "lower-third",
    name: "Lower third",
    build: () => [
      { type: "shape", shape: "rect", start: 0, duration: 1000 },
      { type: "text", start: 0, duration: 1000, text: "Name" },
    ],
  };
  const r = run(videoState(), [{ op: "apply_snippet", snippetId: "lower-third", atMs: 800 }], { ...ctx, getSnippet: () => snip }, "apply_snippet");
  const added = r.state.timeline.layers.slice(2);
  eqn("apply_snippet wraps more than one partial in a group", added.length, 3);
  eq("the wrapper is a group", added[0].type, "group");
  eq("the wrapper takes the snippet name", added[0].name, "Lower third");
  eq("the children point at the wrapper", JSON.stringify(added.slice(1).map((l) => l.parentId)), JSON.stringify([added[0].id, added[0].id]));
  eq("apply_snippet labels the edit", JSON.stringify(r.labels), JSON.stringify(["Add Lower third"]));
  eqn("apply_snippet reports every new id", r.newIds.length, 3);
}

{
  const snip = { id: "one", name: "One", build: () => [{ type: "text", start: 0, duration: 1000, text: "Hi" }] };
  const r = run(videoState(), [{ op: "apply_snippet", snippetId: "one" }], { ...ctx, getSnippet: () => snip }, "apply_snippet one");
  eqn("apply_snippet leaves a single partial ungrouped", r.state.timeline.layers.length, 3);
  eq("the single partial keeps its type", r.state.timeline.layers[2].type, "text");
  ok("the single partial has no parentId", r.state.timeline.layers[2].parentId === undefined);
}

{
  const snip = { id: "capture", name: "Capture", action() {} };
  const r = applyOps(videoState(), [{ op: "apply_snippet", snippetId: "capture" }], { ...ctx, getSnippet: () => snip });
  eq("apply_snippet refuses an interactive snippet", r.errors[0], 'ops[0] apply_snippet: snippet "capture" starts an interactive flow and cannot be applied by a tool');

  const missing = applyOps(videoState(), [{ op: "apply_snippet", snippetId: "nope" }], ctx);
  eq("apply_snippet refuses an unknown snippet", missing.errors[0], 'ops[0] apply_snippet: unknown snippet "nope"');
}

{
  const r = run(videoState(), [{ op: "patch_meta", patch: { duration: 8000 } }], ctx, "patch_meta");
  eqn("patch_meta merges into the scene meta", r.state.timeline.meta.duration, 8000);
  eqn("patch_meta keeps the other meta fields", r.state.timeline.meta.width, 1080);
  eq("patch_meta labels the edit", JSON.stringify(r.labels), JSON.stringify(["Edit scene"]));
}

{
  const r = run(videoState(), [
    { op: "add_layer", layer: { type: "image", src: "file:///media/x.png", duration: 2000 } },
    { op: "fit_duration" },
  ], ctx0, "fit_duration");
  eqn("fit_duration trims the scene to its last media layer", r.state.timeline.meta.duration, 2000);
  eq("fit_duration labels both edits", JSON.stringify(r.labels), JSON.stringify(["Add Image (Ken-Burns)", "Fit duration to content"]));
}

{
  const scene = { format: FORMAT, meta: { width: 100, height: 100, fps: 1, duration: 1000 }, layers: [] };
  const r = run(videoState(), [{ op: "replace_scene", timeline: scene }], ctx, "replace_scene");
  eq("replace_scene swaps the whole scene", JSON.stringify(r.state.timeline), JSON.stringify(scene));
  eq("replace_scene labels the edit", JSON.stringify(r.labels), JSON.stringify(["Replace scene"]));

  const bad = applyOps(videoState(), [{ op: "replace_scene", timeline: { meta: {} } }], ctx);
  ok("replace_scene refuses a scene without layers", /timeline must be an object with a layers array/.test(bad.errors[0]));
}

{
  const state = carouselState();
  state.page = 1;
  state.project.activePage = 1;
  const r = run(state, [{ op: "patch_layer", id: "p-Two", patch: { text: "Edited" } }], ctx, "carousel patch");
  eq("a scene op on a carousel touches pages", JSON.stringify(r.touched), JSON.stringify(["pages"]));
  eq("a scene op lands on the active page", r.state.pages[1].layers[0].text, "Edited");
  eq("a scene op leaves the other page alone", r.state.pages[0].layers[0].text, "One");
}

{
  const blank = run(carouselState(), [{ op: "add_page" }], ctx, "add_page blank");
  eqn("add_page inserts a page", blank.state.pages.length, 3);
  eqn("add_page becomes the active page", blank.state.page, 2);
  eqn("add_page records the active page on the project", blank.state.project.activePage, 2);
  eq("add_page touches the project and pages", JSON.stringify(blank.touched), JSON.stringify(["project", "pages"]));
  eq("add_page labels the edit", JSON.stringify(blank.labels), JSON.stringify(["Add page"]));

  const designed = run(carouselState(), [{ op: "add_page", templateId: "cta/standard", at: 1 }], ctx, "add_page designed");
  eqn("a designed add_page inserts a page", designed.state.pages.length, 3);
  eqn("a designed add_page becomes active", designed.state.page, 1);
  eq("a designed add_page records its template", designed.state.pages[1].template.id, "cta/standard");
  eq("a design fills its own defaults", designed.state.pages[1].layers.find((l) => l.type === "text").text, "Follow for more 🌍");

  const bad = applyOps(carouselState(), [{ op: "add_page", templateId: "nope/nope" }], ctx);
  ok("add_page refuses an unknown design", /^ops\[0\] add_page: unknown slide design "nope\/nope"/.test(bad.errors[0]));
}

{
  const dup = run(carouselState(), [{ op: "duplicate_page", idx: 0 }], ctx, "duplicate_page");
  eqn("duplicate_page adds a page", dup.state.pages.length, 3);
  eq("duplicate_page copies the page", dup.state.pages[1].layers[0].text, "One");
  eqn("duplicate_page selects the copy", dup.state.page, 1);
  eq("duplicate_page labels the edit", JSON.stringify(dup.labels), JSON.stringify(["Duplicate page"]));

  const moved = run(carouselState(), [{ op: "move_page", from: 0, to: 1 }], ctx, "move_page");
  eq("move_page reorders the deck", JSON.stringify(moved.state.pages.map((p) => p.layers[0].text)), JSON.stringify(["Two", "One"]));
  eqn("move_page selects the moved page", moved.state.page, 1);
  eq("move_page labels the edit", JSON.stringify(moved.labels), JSON.stringify(["Move page"]));

  const replaced = run(carouselState(), [{ op: "replace_pages", pages: [page("Only", "#333333")] }], ctx, "replace_pages");
  eqn("replace_pages swaps the deck", replaced.state.pages.length, 1);
  eq("replace_pages labels the edit", JSON.stringify(replaced.labels), JSON.stringify(["Replace pages"]));

  const bad = applyOps(carouselState(), [{ op: "move_page", from: 0, to: 9 }], ctx);
  ok("move_page refuses an out-of-range target", /from and to must be 0\.\.1/.test(bad.errors[0]));
}

{
  const r = run(carouselState(), [{ op: "remove_page", idx: 0 }], ctx, "remove_page");
  eq("remove_page drops a page", JSON.stringify(r.state.pages.map((p) => p.layers[0].text)), JSON.stringify(["Two"]));
  eqn("remove_page selects the first page", r.state.page, 0);
  eq("remove_page labels the edit", JSON.stringify(r.labels), JSON.stringify(["Remove page"]));

  const last = run(carouselState([page("Only", "#333333")]), [{ op: "remove_page", idx: 0 }], ctx, "remove last page");
  eqn("remove_page leaves a one-page deck alone", last.state.pages.length, 1);
  eq("the one-page deck keeps its page", last.state.pages[0].layers[0].text, "Only");
}

{
  const r = run(carouselState(), [{ op: "apply_design", idx: 1, templateId: "cta/standard", inputs: { text: "Follow" } }], ctx, "apply_design");
  eq("apply_design keeps the page size and takes the design's timing", JSON.stringify(r.state.pages[1].meta), JSON.stringify({ width: 1080, height: 1440, fps: 1, duration: 1000, background: "#222222" }));
  eq("apply_design records the template", JSON.stringify(r.state.pages[1].template), JSON.stringify({ id: "cta/standard", inputs: { text: "Follow" } }));
  eq("apply_design fills the design text", r.state.pages[1].layers.find((l) => l.type === "text").text, "Follow");
  eq("apply_design leaves the other page alone", r.state.pages[0].layers[0].text, "One");
  eq("apply_design labels the edit", JSON.stringify(r.labels), JSON.stringify(["Apply design"]));
  const clip = run(carouselState(), [{ op: "apply_design", idx: 0, templateId: "cover/big-title", inputs: { title: "Moving", videoUri: "file:///media/_library/clip.mp4" } }], ctx, "apply_design video");
  eq("a video design makes the page a clip on its own background", JSON.stringify([clip.state.pages[0].meta.fps, clip.state.pages[0].meta.duration, clip.state.pages[0].meta.animated, clip.state.pages[0].meta.background]), JSON.stringify([30, 3000, true, "#111111"]));
}

{
  const set = run(carouselState(), [{ op: "patch_page", patch: { repeat: { over: "items", per: 6 }, showIf: "$multi" } }], ctx, "patch_page set");
  eq("patch_page sets repeat", JSON.stringify(set.state.pages[0].repeat), JSON.stringify({ over: "items", per: 6 }));
  eq("patch_page sets showIf", set.state.pages[0].showIf, "$multi");
  ok("patch_page leaves the other page alone", set.state.pages[1].repeat === undefined);
  eq("patch_page touches pages", JSON.stringify(set.touched), JSON.stringify(["pages"]));
  const designed = run(set.state, [{ op: "apply_design", idx: 0, templateId: "cta/standard", inputs: { text: "Follow" } }], ctx, "apply_design keeps markup");
  eq("apply_design keeps repeat", JSON.stringify(designed.state.pages[0].repeat), JSON.stringify({ over: "items", per: 6 }));
  eq("apply_design keeps showIf", designed.state.pages[0].showIf, "$multi");
  const cleared = run(set.state, [{ op: "patch_page", idx: 0, patch: { showIf: null } }], ctx, "patch_page clear");
  ok("patch_page clears a key set to null", !("showIf" in cleared.state.pages[0]));
  const refused = applyOps(carouselState(), [{ op: "patch_page", patch: { layers: [] } }], ctx);
  ok("patch_page refuses a key it cannot set", /"layers" not settable; allowed keys: repeat, showIf/.test(refused.errors[0]));
}

{
  const r = applyOps(videoState(), [{ op: "add_page" }], ctx);
  eq("a carousel-only op on a video project errors", r.errors[0], "ops[0] add_page: this project is not a carousel");
}

{
  const good = run(videoState(), [{ op: "patch_project", patch: { name: "Renamed", coverMs: 1200 } }], ctx, "patch_project");
  eq("patch_project takes the allowed keys (name)", good.state.project.name, "Renamed");
  eqn("patch_project takes the allowed keys (coverMs)", good.state.project.coverMs, 1200);
  eq("patch_project touches the project", JSON.stringify(good.touched), JSON.stringify(["project"]));
  eq("patch_project labels the edit", JSON.stringify(good.labels), JSON.stringify(["Edit project"]));

  const bad = applyOps(videoState(), [{ op: "patch_project", patch: { slug: "other" } }], ctx);
  eq(
    "patch_project names the keys when refusing",
    bad.errors[0],
    'ops[0] patch_project: "slug" not editable; allowed keys: name, caption, objective, coverMs, perSlideCaptions, slideCaptions, activePage, elementToggles, experimentId, variant',
  );
}

{
  const r = applyOps(videoState(), [{ op: "frobnicate" }], ctx);
  ok("an unknown op lists the valid ones", /^ops\[0\] frobnicate: unknown op; valid ops: add_layer, patch_layer, /.test(r.errors[0]));
  ok("the valid-op list ends with patch_project", /patch_project$/.test(r.errors[0]));
}

{
  const input = videoState();
  const before = structuredClone(input);
  const r = applyOps(input, [
    { op: "patch_layer", id: "a", patch: { color: "#ffffff" } },
    { op: "patch_layer", id: "b", patch: { text: "Changed" } },
    { op: "patch_layer", id: "ghost", patch: { text: "nope" } },
  ], ctx);
  eq("one bad op leaves the whole batch unapplied", JSON.stringify(r.errors), JSON.stringify(['ops[2] patch_layer: no layer "ghost"']));
  eq("a failed batch touches nothing", JSON.stringify(r.touched), "[]");
  eq("a failed batch labels nothing", JSON.stringify(r.labels), "[]");
  eq("a failed batch reports no ids", JSON.stringify(r.newIds), "[]");
  eq("a failed batch leaves its state", JSON.stringify(r.state), JSON.stringify(before));
  eq("a failed batch leaves the input", JSON.stringify(input), JSON.stringify(before));
}

{
  const input = videoState();
  const before = structuredClone(input);
  run(input, [{ op: "patch_layer", id: "b", patch: { text: "Changed" } }], ctx, "never mutate");
  eq("applyOps never mutates the state handed in", JSON.stringify(input), JSON.stringify(before));
}

{
  const video = buildClipDefaults("video", {}, { kind: "video", playheadMs: 1500 });
  eqn("buildClipDefaults sets the playhead on video", video.start, 1500);
  eq("buildClipDefaults labels a video placeholder", JSON.stringify(video.placeholder), JSON.stringify({ label: "Clip 1" }));

  for (const kind of ["image", "carousel"]) {
    const still = buildClipDefaults("image", {}, { kind, playheadMs: 1500 });
    eqn(`buildClipDefaults starts a ${kind} at zero`, still.start, 0);
    eqn(`buildClipDefaults zeroes the ${kind} fade in`, still.fadeIn, 0);
    eqn(`buildClipDefaults zeroes the ${kind} fade out`, still.fadeOut, 0);
  }

  const withSrc = buildClipDefaults("image", { src: "file:///media/x.png" }, { kind: "video", playheadMs: 0 });
  eq("buildClipDefaults keeps an explicit src", withSrc.src, "file:///media/x.png");
  ok("buildClipDefaults leaves no placeholder with a src", withSrc.placeholder === undefined);

  ok("buildClipDefaults answers null for an unknown type", buildClipDefaults("hologram", {}, {}) === null);
}

{
  const timeline = { layers: [{ type: "video" }, { type: "image" }, { type: "text" }] };
  eq("buildClipDefaults counts existing media for the placeholder label", JSON.stringify(buildClipDefaults("video", {}, { timeline }).placeholder), JSON.stringify({ label: "Clip 3" }));
}

{
  const clean = run(videoState(), [{ op: "patch_layer", id: "b", patch: { text: "Fine" } }], ctx, "validateEditState clean");
  eq("validateEditState reports on the touched parts only", JSON.stringify(validateEditState(clean.state, clean.touched)), JSON.stringify({ errors: [], warnings: [] }));

  const broken = run(videoState(), [{ op: "patch_meta", patch: { duration: 0 } }], ctx, "validateEditState broken");
  const out = validateEditState(broken.state, broken.touched);
  ok("validateEditState names a bad duration", /timeline\.json: meta\.duration must be a positive number/.test(out.errors[0]));

  eq("validateEditState with no touched parts is clean", JSON.stringify(validateEditState(broken.state, [])), JSON.stringify({ errors: [], warnings: [] }));
}

{
  const r = run(carouselState(), [{ op: "patch_meta", patch: { fps: 0 } }], ctx, "validateEditState pages");
  const out = validateEditState(r.state, r.touched);
  eqn("validateEditState walks every page of a carousel", out.errors.length, 1);
  ok("validateEditState names the page", /^pages\.json\[0\]: meta\.fps/.test(out.errors[0]));
}

{
  const scene = run(videoState(), [{ op: "patch_layer", id: "b", patch: { text: "Fine" } }], ctx, "stateFiles scene");
  eq("stateFiles writes only what the ops touched (scene)", JSON.stringify(Object.keys(stateFiles(scene.state, scene.touched))), JSON.stringify(["timeline.json"]));

  const project = run(videoState(), [{ op: "patch_project", patch: { name: "Renamed" } }], ctx, "stateFiles project");
  eq("stateFiles writes only what the ops touched (project)", JSON.stringify(Object.keys(stateFiles(project.state, project.touched))), JSON.stringify(["project.json"]));

  const deck = run(carouselState(), [{ op: "add_page" }], ctx, "stateFiles deck");
  eq("stateFiles writes only what the ops touched (deck)", JSON.stringify(Object.keys(stateFiles(deck.state, deck.touched))), JSON.stringify(["project.json", "pages.json"]));
  eqn("stateFiles writes every page", JSON.parse(stateFiles(deck.state, deck.touched)["pages.json"]).length, 3);

  eq("stateFiles with nothing touched is empty", JSON.stringify(stateFiles(videoState(), [])), "{}");
}

{
  const timeline = {
    format: FORMAT,
    meta: { width: 1080, height: 1920, fps: 30, duration: 3000, background: "#000" },
    layers: [
      { id: "a", type: "color-bg", start: 0, duration: 3000, color: "#000" },
      { id: "b", type: "text", start: 0, duration: 3000, text: "b" },
      { id: "c", type: "text", start: 0, duration: 3000, text: "c" },
    ],
  };
  const state = { project: { slug: "t", name: "t", kind: "video" }, timeline, pages: null, page: 0 };
  const localCtx = { getSnippet: () => null, playheadMs: 0, slug: "t" };
  const moved = applyOps(state, [{ op: "move_layers", ids: ["b", "c"], to: 0 }], localCtx);
  eq("move_layers acts on a block", JSON.stringify(moved.errors), "[]");
  eq("move_layers reorders the block", JSON.stringify(moved.state.timeline.layers.map((l) => l.id)), JSON.stringify(["b", "c", "a"]));
  eq("move_layers labels the block", JSON.stringify(moved.labels), JSON.stringify(["Reorder 2 layers"]));
  const removed = applyOps(state, [{ op: "remove_layers", ids: ["b", "c"] }], localCtx);
  eq("remove_layers removes the block", JSON.stringify(removed.state.timeline.layers.map((l) => l.id)), JSON.stringify(["a"]));
  eq("remove_layers labels the block", JSON.stringify(removed.labels), JSON.stringify(["Delete 2 layers"]));
  ok("remove_layers names a missing layer", /no layer "zz"/.test(applyOps(state, [{ op: "remove_layers", ids: ["zz"] }], localCtx).errors[0]));
  ok("move_layers refuses a symbolic target", /to must be a number/.test(applyOps(state, [{ op: "move_layers", ids: ["b"], to: "front" }], localCtx).errors[0]));
}

{
  const r = run(videoState(), [{ op: "split_layer", id: "b" }], ctx, "split_layer");
  const layers = /** @type {any[]} */ (r.state.timeline.layers);
  eqn("split_layer adds a layer", layers.length, 3);
  eq("split_layer keeps the left half's id", layers[1].id, "b");
  eqn("split_layer cuts at the playhead", layers[1].duration, 1500);
  eq("split_layer reports the new id", layers[2].id, r.newIds[0]);
  eqn("split_layer starts the right half at the playhead", layers[2].start, 1500);
  eqn("split_layer keeps the right half's duration", layers[2].duration, 500);
  eq("the right half is the same clip", layers[2].text, "Hook");
  eq("split_layer labels the edit", JSON.stringify(r.labels), JSON.stringify(["Split layer"]));
}

{
  const state = videoState();
  /** @type {any[]} */ (state.timeline.layers).push({ id: "v", type: "video", start: 1000, duration: 3000, in: 500, src: "media://x.mp4" });
  const r = run(state, [{ op: "split_layer", id: "v", at: 2000 }], ctx, "split_layer media");
  const layers = /** @type {any[]} */ (r.state.timeline.layers);
  const left = layers.find((l) => l.id === "v");
  const right = layers.find((l) => l.id === r.newIds[0]);
  eqn("split_layer shortens the left half", left.duration, 1000);
  eqn("split_layer keeps the left in point", left.in, 500);
  eqn("split_layer starts the right half at the cut", right.start, 2000);
  eqn("split_layer keeps the right duration", right.duration, 2000);
  eqn("split_layer advances the right in point", right.in, 1500);
  ok("split_layer refuses a cut outside the layer", /inside the layer/.test(applyOps(videoState(), [{ op: "split_layer", id: "b", at: 2000 }], ctx).errors[0]));
  const grouped = run(videoState(), [{ op: "group_layers", ids: ["b"] }], ctx, "group for split");
  ok("split_layer refuses a group", /group cannot be split/.test(applyOps(grouped.state, [{ op: "split_layer", id: grouped.newIds[0] }], ctx).errors[0]));
}

{
  const r = run(videoState(), [{ op: "add_marker", label: "Beat" }, { op: "add_marker", ms: 300 }], ctx, "markers");
  const markers = /** @type {any} */ (r.state.timeline).markers;
  eq("markers land at the playhead by default, in time order", JSON.stringify(markers.map((/** @type {any} */ m) => m.ms)), JSON.stringify([300, 1500]));
  eq("a marker keeps its label", markers[1].label, "Beat");
  eq("add_marker labels each edit", JSON.stringify(r.labels), JSON.stringify(["Add marker", "Add marker"]));
  const gone = run(r.state, [{ op: "remove_marker", id: r.newIds[0] }], ctx, "remove_marker");
  eq("remove_marker goes by id", JSON.stringify(/** @type {any} */ (gone.state.timeline).markers.map((/** @type {any} */ m) => m.ms)), JSON.stringify([300]));
  ok("remove_marker names a missing marker", /no marker/.test(applyOps(r.state, [{ op: "remove_marker", id: "nope" }], ctx).errors[0]));
}

done();
