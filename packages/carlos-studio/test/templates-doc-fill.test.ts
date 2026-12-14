// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { validateScene } from "../format/validate.js";
import { chunkList, fillPage, fillTemplate, placeOffset } from "../templates/doc/fill.js";
import { MARKUP_KEYS } from "../templates/doc/markup.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1350, fps: 1, duration: 1000, background: "#111111" };
const at = (id, x, y, extra = {}) => ({ id, start: 0, duration: 1000, box: { x, y, w: 0.4, h: 0.05, anchor: "left" }, ...extra });
const text = (id, value, x, y, extra = {}) => ({ ...at(id, x, y), type: "text", text: value, fontSize: 40, color: "#ffffff", ...extra });

const rowLayers = (repeat) => [
  { id: "row", type: "group", name: "Row", start: 0, duration: 0, repeat: { over: "items", place: { step: { x: 0, y: 0.1 } }, ...repeat } },
  { ...at("chip", 0.05, 0.2), type: "shape", shape: "rect", color: "#999999", parentId: "row", cycle: { color: ["#ff0000", "#00ff00", "#0000ff"] }, at: { 0: { opacity: 0.5 }, "-1": { opacity: 0.25 } } },
  text("time", "{time}", 0.1, 0.2, { parentId: "row" }),
  text("name", "{$n|pad:2}. {item.name}", 0.3, 0.2, { parentId: "row" }),
  text("venue", "{venue}", 0.7, 0.2, { parentId: "row" }),
  { ...at("photo", 0.9, 0.2), type: "image", src: "", bind: { src: "photo" }, parentId: "row" },
];

const doc = () => ({
  manifest: { id: "day-test", kind: "day", name: "Day" },
  outputs: {
    feed: {
      project: { kind: "carousel" },
      pages: [
        {
          format: "studio/0.1",
          meta: { ...META, bind: { background: "bg" } },
          showIf: "$multi",
          layers: [
            { ...at("cover-bg", 0.5, 0.5), type: "color-bg", color: "#000000", bind: { color: "bg" } },
            text("cover-title", "{heading}", 0.1, 0.4),
            text("cover-count", "{count} events", 0.1, 0.5),
          ],
        },
        {
          format: "studio/0.1",
          meta: { ...META },
          repeat: { over: "items", per: 6 },
          layers: [
            text("heading", "{heading}", 0.1, 0.08),
            text("part", "{$page}/{$pages}", 0.9, 0.08, { showIf: "$multi" }),
            ...rowLayers({}),
            text("empty", "Nothing today", 0.1, 0.5, { showIf: "!items" }),
          ],
        },
      ],
    },
    story: {
      project: { kind: "image" },
      pages: [
        {
          format: "studio/0.1",
          meta: { ...META, height: 1920 },
          layers: [
            text("heading", "{heading}", 0.1, 0.08),
            ...rowLayers({ max: 8 }),
            text("more", "+{$rest} more", 0.1, 0.95, { showIf: "$rest" }),
          ],
        },
      ],
    },
  },
});

const KIND = {
  id: "day",
  name: "Day",
  creates: "carousel",
  variables: [],
  sample: {},
  outputs: {
    feed: { label: "Feed", kind: "carousel", meta: META, maxPages: 20 },
    story: { label: "Story", kind: "image", meta: { ...META, height: 1920 } },
  },
};

const items = (n) => Array.from({ length: n }, (_, i) => ({
  time: `${String(18 + (i % 5)).padStart(2, "0")}:00`,
  name: String.fromCharCode(65 + i),
  venue: i % 2 ? "" : `Venue ${i}`,
  photo: i === 1 ? "/assets/place-images/b.jpg" : "",
}));

const data = (n) => ({ heading: "Saturday in Rio", count: n, bg: "#202020", items: items(n) });
const texts = (page) => page.layers.filter((l) => l.type === "text").map((l) => l.text);
const byId = (page, id) => page.layers.find((l) => l.id === id);

const walkMarkup = (value, path = "") => {
  if (Array.isArray(value)) return value.flatMap((v, i) => walkMarkup(v, `${path}[${i}]`));
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([k, v]) => [...(MARKUP_KEYS.includes(k) ? [`${path}.${k}`] : []), ...walkMarkup(v, `${path}.${k}`)]);
};

{

  {
  const __t = "cuts a list into balanced pages, the longer ones first";

    const sizes = (n, per, balance) => chunkList(Array.from({ length: n }, (_, i) => i), per, balance).map((c) => c.items.length);
    eq(__t + " #1", __json(sizes(6, 6)), __json([6]));
    eq(__t + " #2", __json(sizes(7, 6)), __json([4, 3]));
    eq(__t + " #3", __json(sizes(9, 6)), __json([5, 4]));
    eq(__t + " #4", __json(sizes(12, 6)), __json([6, 6]));
    eq(__t + " #5", __json(sizes(13, 6)), __json([5, 4, 4]));
    eq(__t + " #6", __json(sizes(9, 6, false)), __json([6, 3]));
    eq(__t + " #7" + ": " + String("an empty list is one empty page"), __json(chunkList([], 6)), __json([{ items: [], offset: 0 }]));
    eq(__t + " #8", __json(chunkList([1, 2, 3], 2).map((c) => c.offset)), __json([0, 2]));
  
}

  {
  const __t = "places clones along a step, in rows when there are columns";

    eq(__t + " #1", __json(placeOffset({ step: { x: 0, y: 0.1 } }, 3)), __json({ dx: 0, dy: 0.30000000000000004 }));
    eq(__t + " #2", __json(placeOffset({ step: { x: 0.5, y: 0.2 }, columns: 2 }, 3)), __json({ dx: 0.5, dy: 0.2 }));
  
}

  {
  const __t = "fills one page without a cover, as an image, when the list fits";

    const { outputs, warnings } = fillTemplate(doc(), data(6), { kind: KIND });
    eq(__t + " #1", __json(warnings), __json([]));
    eq(__t + " #2" + ": " + String("a carousel that fills to one page is an image"), String(outputs.feed.kind), String("image"));
    eq(__t + " #3", String(outputs.feed.pages.length), String(1));
    const page = outputs.feed.pages[0];
    eq(__t + " #4" + ": " + String("the list page has no meta bind"), String(page.meta.background), String("#111111"));
    eq(__t + " #5" + ": " + String("the part marker needs $multi"), String(byId(page, "part")), String(undefined));
    eq(__t + " #6", __json(page.layers.filter((l) => l.id.startsWith("time~")).map((l) => l.id)), __json(["time~0", "time~1", "time~2", "time~3", "time~4", "time~5"]));
    eq(__t + " #7", __json(page.layers.filter((l) => l.id.startsWith("time~")).map((l) => l.box.y)), __json([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]));
    eq(__t + " #8", String(byId(page, "name~2").text), String("03. C"));
    ok(__t + " #9" + ": " + String("the repeated group dissolves"), !page.layers.some((l) => l.type === "group"));
    ok(__t + " #10" + ": " + String("its clones leave it"), !page.layers.some((l) => "parentId" in l));
    eq(__t + " #11", String(byId(page, "empty")), String(undefined));
  
}

  {
  const __t = "adds the cover and numbers pages and rows across a long list";

    const { outputs } = fillTemplate(doc(), data(9), { kind: KIND });
    const feed = outputs.feed;
    eq(__t + " #1", String(feed.kind), String("carousel"));
    eq(__t + " #2", String(feed.pages.length), String(3));
    eq(__t + " #3", __json(texts(feed.pages[0])), __json(["Saturday in Rio", "9 events"]));
    eq(__t + " #4" + ": " + String("meta.bind sets the background"), String(feed.pages[0].meta.background), String("#202020"));
    eq(__t + " #5", String(byId(feed.pages[0], "cover-bg").color), String("#202020"));
    eq(__t + " #6", String(byId(feed.pages[1], "part").text), String("2/3"));
    eq(__t + " #7", String(byId(feed.pages[2], "part").text), String("3/3"));
    eq(__t + " #8", String(feed.pages[1].layers.filter((l) => l.id.startsWith("name~")).length), String(5));
    eq(__t + " #9" + ": " + String("rows keep counting on the next page"), String(byId(feed.pages[2], "name~0").text), String("06. F"));
    eq(__t + " #10" + ": " + String("each page starts its rows at the top"), String(byId(feed.pages[2], "name~0").box.y), String(0.2));
  
}

  {
  const __t = "fills an empty list as one page that can say so";

    const { outputs } = fillTemplate(doc(), data(0), { kind: KIND });
    eq(__t + " #1", String(outputs.feed.pages.length), String(1));
    eq(__t + " #2", String(byId(outputs.feed.pages[0], "empty").text), String("Nothing today"));
    ok(__t + " #3", !outputs.feed.pages[0].layers.some((l) => l.id.includes("~")));
  
}

  {
  const __t = "caps a repeat and counts the rest";

    const long = fillTemplate(doc(), data(11), { kind: KIND }).outputs.story;
    eq(__t + " #1", String(long.kind), String("image"));
    eq(__t + " #2", String(long.pages[0].layers.filter((l) => l.id.startsWith("time~")).length), String(8));
    eq(__t + " #3", String(byId(long.pages[0], "more").text), String("+3 more"));
    const fits = fillTemplate(doc(), data(8), { kind: KIND }).outputs.story;
    eq(__t + " #4", String(byId(fits.pages[0], "more")), String(undefined));
  
}

  {
  const __t = "drops what fills empty and keeps an authored fallback";

    const page = fillTemplate(doc(), data(4), { kind: KIND }).outputs.feed.pages[0];
    eq(__t + " #1", String(byId(page, "venue~0").text), String("Venue 0"));
    eq(__t + " #2" + ": " + String("a blank text goes"), String(byId(page, "venue~1")), String(undefined));
    eq(__t + " #3", String(byId(page, "photo~1").src), String("/assets/place-images/b.jpg"));
    eq(__t + " #4" + ": " + String("an image with no src goes"), String(byId(page, "photo~0")), String(undefined));
    const withFallback = doc();
    const photo = withFallback.outputs.feed.pages[1].layers.find((l) => l.id === "photo");
    photo.src = "/assets/fallback.jpg";
    const filled = fillTemplate(withFallback, data(2), { kind: KIND }).outputs.feed.pages[0];
    eq(__t + " #5" + ": " + String("the authored src is the fallback"), String(byId(filled, "photo~0").src), String("/assets/fallback.jpg"));
    eq(__t + " #6", String(byId(filled, "photo~1").src), String("/assets/place-images/b.jpg"));
  
}

  {
  const __t = "cycles values per clone and sets the first and the last";

    const page = fillTemplate(doc(), data(4), { kind: KIND }).outputs.feed.pages[0];
    eq(__t + " #1", __json([0, 1, 2, 3].map((i) => byId(page, `chip~${i}`).color)), __json(["#ff0000", "#00ff00", "#0000ff", "#ff0000"]));
    eq(__t + " #2", __json([0, 1, 2, 3].map((i) => byId(page, `chip~${i}`).opacity)), __json([0.5, undefined, undefined, 0.25]));
  
}

  {
  const __t = "keeps a group that asks to be kept, one per clone";

    const kept = doc();
    kept.outputs.story.pages[0].layers.find((l) => l.id === "row").keep = true;
    const page = fillTemplate(kept, data(2), { kind: KIND }).outputs.story.pages[0];
    eq(__t + " #1", __json(page.layers.filter((l) => l.type === "group").map((l) => [l.id, l.name])), __json([["row~0", "Row 1"], ["row~1", "Row 2"]]));
    eq(__t + " #2", String(byId(page, "time~1").parentId), String("row~1"));
  
}

  {
  const __t = "hides a group's children with it and remaps masks inside a clone";

    const page = fillPage({
      format: "studio/0.1",
      meta: META,
      layers: [
        { id: "g", type: "group", start: 0, duration: 0, showIf: "flag" },
        text("inside", "hi", 0.1, 0.1, { parentId: "g" }),
        { id: "r", type: "group", start: 0, duration: 0, repeat: { over: "list", place: { step: { x: 0.2, y: 0 } } } },
        { ...at("shape", 0.1, 0.5), type: "shape", shape: "rect", color: "#ffffff", parentId: "r" },
        text("masked", "{item}", 0.1, 0.5, { parentId: "r", mask: { type: "alpha", source: "shape" } }),
      ],
    }, { flag: false, list: ["a", "b"] });
    eq(__t + " #1", String(byId(page, "inside")), String(undefined));
    eq(__t + " #2", String(byId(page, "g")), String(undefined));
    eq(__t + " #3", String(byId(page, "masked~1").mask.source), String("shape~1"));
    eq(__t + " #4", String(byId(page, "masked~1").text), String("b"));
    eq(__t + " #5", String(byId(page, "shape~1").box.x), String(0.3));
  
}

  {
  const __t = "caps the pages an output may have, and says so";

    const kind = { ...KIND, outputs: { ...KIND.outputs, feed: { ...KIND.outputs.feed, maxPages: 2 } } };
    const { outputs, warnings } = fillTemplate(doc(), data(13), { kind });
    eq(__t + " #1", String(outputs.feed.pages.length), String(2));
    ok(__t + " #2", (/feed: 4 pages filled, the first 2 are kept/).test(String(warnings.join(" "))));
  
}

  {
  const __t = "fills only the outputs asked for, and warns about a missing one";

    const { outputs, warnings } = fillTemplate(doc(), data(3), { kind: KIND, outputs: ["story", "square"] });
    eq(__t + " #1", __json(Object.keys(outputs)), __json(["story"]));
    eq(__t + " #2", __json(warnings), __json(["square: the template has no such output"]));
  
}

  {
  const __t = "leaves no markup, validates, and fills the same way twice without touching the document";

    const source = doc();
    const before = structuredClone(source);
    const first = fillTemplate(source, data(13), { kind: KIND });
    const second = fillTemplate(source, data(13), { kind: KIND });
    eq(__t + " #1", __json(first), __json(second));
    eq(__t + " #2", __json(source), __json(before));
    eq(__t + " #3", __json(walkMarkup(first.outputs)), __json([]));
    for (const [name, output] of Object.entries(first.outputs))
      output.pages.forEach((page, i) => eq(__t + " #4", __json(validateScene(page, `${name}[${i}]`).errors), __json([])));
  
}

}

}
await main();
done();
