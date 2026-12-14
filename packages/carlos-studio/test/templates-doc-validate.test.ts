// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { declaredVariables, isDeclaredPath, sampleData, withDefaults } from "../templates/doc/kind.js";
import { brokenPlaceholders, validateTemplate } from "../templates/doc/validate.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1350, fps: 1, duration: 1000 };
const text = (id, value, extra = {}) => ({ id, type: "text", start: 0, duration: 1000, box: { x: 0.1, y: 0.1, w: 0.8, h: 0.1 }, text: value, fontSize: 40, color: "#ffffff", ...extra });

const KIND = {
  id: "day",
  name: "Day",
  creates: "carousel",
  variables: [
    { key: "heading", type: "text", default: "Today" },
    { key: "handle", type: "text" },
    { key: "items", type: "list", itemSchema: [{ key: "name", type: "text" }, { key: "time", type: "text", default: "TBA" }] },
  ],
  computed: [{ key: "items", type: "list", itemSchema: [{ key: "photo", type: "text" }] }, { key: "bg", type: "color" }],
  outputs: {
    feed: { label: "Feed", kind: "carousel", meta: META },
    story: { label: "Story", kind: "image", meta: { ...META, height: 1920 } },
  },
  sample: { items: [{ name: "Samba" }, { name: "Forró", time: "21:00" }] },
};

const good = () => ({
  manifest: { id: "day/classic", kind: "day", name: "Classic" },
  outputs: {
    feed: {
      project: { kind: "carousel" },
      pages: [
        { format: "studio/0.1", meta: { ...META, bind: { background: "bg" } }, showIf: "$multi", layers: [text("title", "{heading|upper}")] },
        {
          format: "studio/0.1",
          meta: META,
          repeat: { over: "items", per: 6 },
          layers: [
            text("part", "{$page}/{$pages}", { showIf: "$multi" }),
            { id: "row", type: "group", start: 0, duration: 0, showIf: "items", repeat: { over: "items", as: "event", place: { step: { x: 0, y: 0.1 } } } },
            text("name", "{$n|pad:2} {name} {event.time}", { parentId: "row", showIf: "!photo" }),
            { id: "pic", type: "image", start: 0, duration: 1000, src: "", box: { x: 0.9, y: 0.1, w: 0.1, h: 0.1 }, parentId: "row", bind: { src: "photo||handle" } },
          ],
        },
      ],
    },
    story: { project: { kind: "image" }, pages: [{ format: "studio/0.1", meta: { ...META, height: 1920 }, layers: [text("t", "{items.0.name} by {handle|at}")] }] },
  },
});

{

  {
  const __t = "passes a document that reads only what its kind declares";

    eq(__t + " #1", __json(validateTemplate(good(), KIND)), __json({ errors: [], warnings: [] }));
  
}

  {
  const __t = "checks the manifest against the kind";

    const doc = good();
    doc.manifest = { id: "Day Classic", kind: "night", name: "" };
    const { errors } = validateTemplate(doc, KIND);
    ok(__t + " #1" + ": " + String(errors.join("\n")), errors.some((e) => /id "Day Classic"/.test(e)));
    ok(__t + " #2", errors.includes("template.json: missing name"));
    ok(__t + " #3", errors.includes('template.json: kind "night" is not "day"'));
    ok(__t + " #4", validateTemplate({ ...good(), manifest: { id: "x", kind: "day", name: "X" } }, null).errors.includes('template.json: no template kind "day" is registered'));
  
}

  {
  const __t = "wants every kind output, of the right project kind, and nothing else";

    const doc = good();
    delete doc.outputs.story;
    doc.outputs.square = { project: { kind: "image" }, pages: [{ format: "studio/0.1", meta: META, layers: [] }] };
    doc.outputs.feed.project.kind = "video";
    const { errors } = validateTemplate(doc, KIND);
    ok(__t + " #1", errors.includes("story: the kind has this output, the template does not"));
    ok(__t + " #2", errors.includes('square: the kind "day" has no such output'));
    ok(__t + " #3", errors.includes('feed/project.json: kind "video" is not "carousel"'));
  
}

  {
  const __t = "reports paths the kind does not declare, in and out of a repeat";

    const doc = good();
    doc.outputs.story.pages[0].layers.push(text("x", "{venue} {items.0.venue} {$page} {$nope}"));
    doc.outputs.feed.pages[1].layers.push(text("y", "{event.venue}", { parentId: "row" }));
    doc.outputs.feed.pages[1].layers[1].showIf = "name";
    const { errors } = validateTemplate(doc, KIND);
    ok(__t + " #1" + ": " + String(errors.join("\n")), errors.includes('story/timeline.json (x): reads "venue", which the kind does not declare'));
    ok(__t + " #2", errors.includes('story/timeline.json (x): reads "items.0.venue", which the kind does not declare'));
    ok(__t + " #3", errors.includes('story/timeline.json (x): reads "$nope", which the kind does not declare'));
    ok(__t + " #4" + ": " + String("a layer may read the page counters"), !errors.some((e) => e.includes('"$page"')));
    ok(__t + " #5", errors.includes('feed/pages.json[1] (y): reads "event.venue", which the kind does not declare'));
    ok(__t + " #6" + ": " + String("a repeated layer's condition is checked before it repeats"), errors.includes('feed/pages.json[1] (row): showIf reads "name", which the kind does not declare'));
  
}

  {
  const __t = "checks markup shape and grammar";

    const doc = good();
    const page = doc.outputs.feed.pages[1];
    page.layers.push(
      text("a", "{name|shout} and {{literal}", { bind: { id: "heading", color: "not an expression" }, showIf: ["heading", 3] }),
      { id: "r2", type: "group", start: 0, duration: 0, repeat: { over: "items", place: {} } },
      text("b", "{name}", { parentId: "row", repeat: { over: "items", place: { step: { y: 0.1 } } }, cycle: { color: [] }, at: { first: {} } }),
    );
    const errors = validateTemplate(doc, KIND).errors.join("\n");
    ok(__t + " #1", (/\(a\): \{name\|shout\} does not parse/).test(String(errors)));
    ok(__t + " #2" + ": " + String("an escaped brace is text"), !(/literal/).test(String(errors)));
    ok(__t + " #3", (/\(a\): bind cannot set "id"/).test(String(errors)));
    ok(__t + " #4", (/\(a\): bind.color: "not an expression" is not an expression/).test(String(errors)));
    ok(__t + " #5", (/\(a\): showIf: a condition term must be text/).test(String(errors)));
    ok(__t + " #6", (/\(r2\): repeat.place needs step, slots or spread/).test(String(errors)));
    ok(__t + " #7", (/\(b\): a repeat inside a repeated group is not supported/).test(String(errors)));
    ok(__t + " #8", (/\(b\): cycle.color must be a non-empty list/).test(String(errors)));
    ok(__t + " #9", (/\(b\): at: "first" is not a clone index/).test(String(errors)));
  
}

  {
  const __t = "checks when rules, comparisons, placement and highlights";

    const doc = good();
    const page = doc.outputs.feed.pages[1];
    page.meta = { ...page.meta, when: [{ if: "heading|len>12", set: { duration: 2000 } }, { set: { id: "x" } }] };
    page.layers.push(
      text("w", "{heading}", { when: [{ if: "heading|len>twelve", set: { fontSize: 80 } }, { if: "handle", set: { parentId: "row", color: "{handle|shout}" } }, "nope"] }),
      { id: "fan", type: "group", start: 0, duration: 0, repeat: { over: "items", min: -1, place: { slots: [{ dx: "far" }], step: { y: 0.1 } } } },
      { id: "band", type: "group", start: 0, duration: 0, repeat: { over: "items", place: { spread: { axis: "z", from: 0.2, at: 2 } } } },
      { id: "cols", type: "group", start: 0, duration: 0, repeat: { over: "items", place: { step: { x: 0.2 }, columns: 0 } } },
      text("h", "{heading}", { highlight: [{ match: "heading", style: { color: "{handle|shout}" } }, { lines: "middle", style: {} }, { match: "heading", lines: [0], style: { italic: true } }, { match: "heading" }] }),
      { id: "img", type: "image", start: 0, duration: 1000, src: "", highlight: [] },
    );
    const errors = validateTemplate(doc, KIND).errors.join("\n");
    ok(__t + " #1", (/feed\/pages.json\[1\]: meta.when\[1\] needs if/).test(String(errors)));
    ok(__t + " #2", (/meta.when\[1\] cannot set "id"/).test(String(errors)));
    ok(__t + " #3" + ": " + String("a numeric comparison is a condition"), !(/"heading\|len>12"/).test(String(errors)));
    ok(__t + " #4", (/\(w\): when\[0\].if: "heading\|len>twelve" compares with >, which needs a number/).test(String(errors)));
    ok(__t + " #5", (/\(w\): when\[1\] cannot set "parentId"/).test(String(errors)));
    ok(__t + " #6", (/\(w\): when\[1\]: \{handle\|shout\} does not parse/).test(String(errors)));
    ok(__t + " #7", (/\(w\): when\[2\] needs set/).test(String(errors)));
    ok(__t + " #8", (/\(fan\): repeat.min must be a whole number/).test(String(errors)));
    ok(__t + " #9", (/\(fan\): repeat.place takes one of step, slots or spread, not step and slots/).test(String(errors)));
    ok(__t + " #10", (/\(band\): repeat.place.spread.axis must be x or y/).test(String(errors)));
    ok(__t + " #11", (/\(band\): repeat.place.spread.to must be a number/).test(String(errors)));
    ok(__t + " #12", (/\(band\): repeat.place.spread.at must be from 0 to 1/).test(String(errors)));
    ok(__t + " #13", (/\(cols\): repeat.place.columns must be a whole number from 1/).test(String(errors)));
    ok(__t + " #14", (/\(h\): highlight\[0\].style: \{handle\|shout\} does not parse/).test(String(errors)));
    ok(__t + " #15", (/\(h\): highlight\[1\].lines must be first, last, rest or a list of line indexes/).test(String(errors)));
    ok(__t + " #16", (/\(h\): highlight\[2\] needs one of match or lines/).test(String(errors)));
    ok(__t + " #17", (/\(h\): highlight\[3\] needs style/).test(String(errors)));
    ok(__t + " #18", (/\(img\): highlight belongs on a text/).test(String(errors)));
    const timed = good();
    timed.outputs.story.pages[0].layers.push(
      { id: "chain", type: "video", start: 0, duration: 1000, in: 0, out: 1000, src: "", repeat: { over: "items", time: "split" } },
      { id: "seq", type: "group", start: 0, duration: 0, repeat: { over: "items", time: "split" } },
      text("clock", "{name}", { repeat: { over: "items", time: "later" } }),
    );
    const timeErrors = validateTemplate(timed, KIND).errors.join("\n");
    ok(__t + " #19" + ": " + String("a repeat in time needs no place"), !(/\(chain\)/).test(String(timeErrors)));
    ok(__t + " #20", (/\(seq\): repeat.time split cuts one layer's span/).test(String(timeErrors)));
    ok(__t + " #21", (/\(clock\): repeat.time must be sequence or split/).test(String(timeErrors)));
    const slots = good();
    slots.outputs.feed.pages[1].layers[1].repeat = { over: "items", as: "event", min: 3, max: 3, place: { slots: [{ dx: 0 }, { dx: 0.3, rotation: 4 }, { dx: 0.6 }] } };
    eq(__t + " #22", __json(validateTemplate(slots, KIND).errors), __json([]));
  
}

  {
  const __t = "checks stacks, flow and attachments against the page";

    const doc = good();
    doc.outputs.story.pages[0].layers.push(
      { id: "s", type: "group", start: 0, duration: 0, stack: { y: 0.2, anchor: "t" } },
      text("s1", "{heading}", { parentId: "s", flow: { after: 20 } }),
      text("s2", "{heading}", { parentId: "s", flow: { after: "lots" } }),
      text("loose", "{heading}", { flow: { after: 10 } }),
      text("bad", "{heading}", { stack: { y: 0.2 } }),
      text("a1", "{heading}", { attach: { to: "a2", edge: "side" } }),
      text("a2", "{heading}", { attach: { to: "a1", offset: "up" } }),
      text("a3", "{heading}", { attach: { to: "nowhere" } }),
      text("a4", "{heading}", { attach: "s1" }),
      { id: "s2g", type: "group", start: 0, duration: 0, stack: { y: 0.6, anchor: "loose" } },
    );
    const errors = validateTemplate(doc, KIND).errors.join("\n");
    ok(__t + " #1", (/\(s\): stack.anchor "t" is not top, center, bottom or one of its children/).test(String(errors)));
    ok(__t + " #2", (/\(s2\): flow.after must be a number/).test(String(errors)));
    ok(__t + " #3" + ": " + String("flow outside a stack only says how the layer measures"), !(/\(loose\)/).test(String(errors)));
    ok(__t + " #4", (/\(bad\): stack belongs on a group/).test(String(errors)));
    ok(__t + " #5", (/\(a1\): attach.edge must be top, center or bottom/).test(String(errors)));
    ok(__t + " #6", (/\(a1\): attach loops back to "a1"/).test(String(errors)));
    ok(__t + " #7", (/\(a2\): attach.offset must be a number/).test(String(errors)));
    ok(__t + " #8", (/\(a3\): attach.to "nowhere" is not a layer on this page/).test(String(errors)));
    ok(__t + " #9", (/\(a4\): attach needs to/).test(String(errors)));
    ok(__t + " #10", (/\(s2g\): stack.anchor "loose" is not top, center, bottom or one of its children/).test(String(errors)));
    const feed = good();
    feed.outputs.feed.pages[1].layers.push(text("tag", "{heading}", { attach: { to: "name", edge: "bottom" } }));
    ok(__t + " #11", (/\(tag\): attach.to "name" repeats, so only a layer of the same repeat can attach to it/).test(String(validateTemplate(feed, KIND).errors.join("\n"))));
  
}

  {
  const __t = "reads declared paths in when rules, highlights and repeats inside plain groups";

    const doc = good();
    const page = doc.outputs.feed.pages[1];
    page.meta = { ...page.meta, when: [{ if: "venue", set: { duration: 2000 } }] };
    page.layers.push(
      { id: "stackg", type: "group", start: 0, duration: 0, stack: { y: 0.3 } },
      text("line", "{name} {$empty}", { parentId: "stackg", flow: {}, repeat: { over: "items", min: 2 }, when: [{ if: "time=TBA", set: { color: "{bg}" } }], highlight: [{ match: "venue", style: { color: "{bg}" } }] }),
    );
    const errors = validateTemplate(doc, KIND).errors;
    ok(__t + " #1" + ": " + String(errors.join("\n")), errors.includes('feed/pages.json[1]: meta.when reads "venue", which the kind does not declare'));
    ok(__t + " #2" + ": " + String(errors.join("\n")), errors.includes('feed/pages.json[1] (line): reads "venue", which the kind does not declare'));
    eq(__t + " #3" + ": " + String(errors.join("\n")), String(errors.length), String(2));
  
}

  {
  const __t = "checks pages that reference a template, and reads their paths";

    const doc = good();
    const bare = { format: "studio/0.1", meta: META, layers: [] };
    doc.outputs.feed.pages.push(
      { ...bare, template: { id: "cover/{heading}", inputs: "handle" } },
      { ...bare, repeat: { over: "items" }, template: { id: "item/plain", inputs: { name: "items.0.name", n: "$n", photo: "items.0.venue" } } },
      { ...bare, template: { id: "Bad Id", inputs: 3, output: "" } },
      { ...bare, meta: { ...META, bind: { background: "bg" } }, template: { id: "{heading|shout}", inputs: { title: "not a path" } } },
      { ...bare, layers: [text("kept", "{heading}")], template: { id: "Whatever", inputs: { title: "Old" } } },
    );
    const errors = validateTemplate(doc, KIND).errors;
    const at = (i) => `feed/pages.json[${i}]`;
    ok(__t + " #1" + ": " + String(errors.join("\n")), errors.includes(`${at(3)}: template reads "items.0.venue", which the kind does not declare`));
    ok(__t + " #2", errors.includes(`${at(4)}: template.id "Bad Id" is not a template id`));
    ok(__t + " #3", errors.includes(`${at(4)}: template.inputs must be a path or a map of expressions`));
    ok(__t + " #4", errors.includes(`${at(4)}: template.output must name an output`));
    ok(__t + " #5", errors.includes(`${at(5)}: template.id: {heading|shout} does not parse (unknown filter?)`));
    ok(__t + " #6", errors.includes(`${at(5)}: template.inputs.title: "not a path" is not an expression`));
    ok(__t + " #7", errors.includes(`${at(5)}: a page that references a template takes its meta from it, so its meta.bind and meta.when do nothing`));
    ok(__t + " #8" + ": " + String(errors.join("\n")), !errors.some((e) => e.startsWith(at(2)) || e.startsWith(at(6))));
    eq(__t + " #9" + ": " + String(errors.join("\n")), String(errors.length), String(7));
  
}

  {
  const __t = "keeps page repeats to carousels and page conditions off the page counters";

    const doc = good();
    doc.outputs.story.pages[0].repeat = { over: "items", per: 0 };
    doc.outputs.feed.pages[0].showIf = ["$multi", "$pages"];
    const errors = validateTemplate(doc, KIND).errors.join("\n");
    ok(__t + " #1", (/story\/timeline.json: a page repeat needs a carousel output/).test(String(errors)));
    ok(__t + " #2", (/story\/timeline.json: the page repeat's per must be a whole number from 1/).test(String(errors)));
    ok(__t + " #3", (/feed\/pages.json\[0\]: a page showIf cannot read \$pages/).test(String(errors)));
  
}

  {
  const __t = "runs the scene validator over every page as authored";

    const doc = good();
    doc.outputs.story.pages[0].layers.push({ id: "t", type: "text", start: 0, duration: 1000, text: "dup" });
    ok(__t + " #1", validateTemplate(doc, KIND).errors.some((e) => /duplicate id "t"/.test(e)));
  
}

  {
  const __t = "finds placeholders that look like expressions but do not parse";

    eq(__t + " #1", __json(brokenPlaceholders("{a|upper} {b|nope:1} {c||d|pad:2} { not one }")), __json(["{b|nope:1}"]));
  
}

  {
  const __t = "merges defaults under inputs, blanks included, down into list items";

    eq(__t + " #1", __json(withDefaults(KIND, { heading: " ", items: [{ name: "A", time: "" }] })), __json({ heading: "Today", handle: "", items: [{ name: "A", time: "TBA" }] }));
    eq(__t + " #2" + ": " + String("a variable with no default is there, blank"), __json(withDefaults(KIND, {})), __json({ heading: "Today", handle: "", items: [] }));
    eq(__t + " #3", __json(withDefaults({ variables: [{ key: "on", type: "boolean" }, { key: "data", type: "json" }, { key: "rows", type: "list", itemSchema: [{ key: "a", type: "text" }] }] }, { rows: [{}] })), __json({ on: false, data: null, rows: [{ a: "" }] }));
  
}

  {
  const __t = "declares variables, computed fields and counters";

    const vars = declaredVariables(KIND);
    ok(__t + " #1" + ": " + String("a computed item field merges into the list"), isDeclaredPath(vars, "items.0.photo"));
    ok(__t + " #2", isDeclaredPath(vars, "bg"));
    ok(__t + " #3", isDeclaredPath(vars, "$rest"));
    ok(__t + " #4", !isDeclaredPath(vars, "$rest.x"));
    ok(__t + " #5", !isDeclaredPath(vars, "items.first"));
    ok(__t + " #6", isDeclaredPath(vars, "time", { as: "item", list: vars.get("items") ?? null }));
    ok(__t + " #7", isDeclaredPath(vars, "item.photo", { as: "item", list: vars.get("items") ?? null }));
  
}

  {
  const __t = "grows or cuts the sample's lists for a preview";

    const sample = sampleData(KIND, { items: 5 });
    eq(__t + " #1", String(sample.items.length), String(5));
    eq(__t + " #2", __json(sample.items.map((i) => i.name)), __json(["Samba", "Forró", "Samba", "Forró", "Samba"]));
    eq(__t + " #3", String(sample.items[0].time), String("TBA"));
    eq(__t + " #4", String(sample.heading), String("Today"));
    eq(__t + " #5", String(sampleData(KIND, { items: 0 }).items.length), String(0));
  
}

}

}
await main();
done();
