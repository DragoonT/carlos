// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { catalogFor, categoriesFor, defaultCategory, filterCategory, rememberInsert, searchItems } from "../lib/insert-catalog.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const snippets = /** @type {any[]} */ ([
  { id: "headline-bounce", name: "Bouncing headline", category: "headline", icon: "arrow-down-up" },
  { id: "lower-name", name: "Name + role", category: "lower-third", inputs: [{ key: "name" }] },
  { id: "trans-fade", name: "Fade to black", category: "transition" },
  { id: "bg-sweep", name: "Animated gradient", category: "background" },
  { id: "capture-screen", name: "Record screen…", category: "capture" },
  { id: "mine", name: "My quote", category: "headline", isUserDefined: true },
]);

{
  const __t = "the Text tab offers plain text, then the headline, lower third and saved snippets";

  const items = catalogFor("text", { kind: "video", snippets });
  eq(__t + " #1", String(items[0].id), String("clip:text"));
  eq(__t + " #2", __json(items.map((i) => i.id)), __json(["clip:text", "snippet:headline-bounce", "snippet:mine", "snippet:lower-name", "snippet:mine"]));
  eq(__t + " #3" + ": " + String("a snippet with inputs asks before inserting"), String(items.find((i) => i.id === "snippet:lower-name")?.configurable), String(true));
  eq(__t + " #4", String(filterCategory(items, "user").map((i) => i.id).join()), String("snippet:mine"));

}

{
  const __t = "the Shapes tab lists the five shapes, the colour background and the background and logo snippets";

  const items = catalogFor("shapes", { kind: "image", snippets });
  eq(__t + " #1", __json(items.slice(0, 5).map((i) => i.shape)), __json(["rect", "ellipse", "polygon", "icon", "svg-path"]));
  ok(__t + " #2", items.some((i) => i.id === "clip:color-bg"));
  ok(__t + " #3", items.some((i) => i.id === "snippet:bg-sweep"));

}

{
  const __t = "transitions and screen capture belong to a video, and a still has no transition chip";

  eq(__t + " #1", __json(catalogFor("effects", { kind: "video", snippets }).map((i) => i.id)), __json(["snippet:trans-fade"]));
  eq(__t + " #2", __json(catalogFor("effects", { kind: "carousel", snippets })), __json([]));
  eq(__t + " #3", __json(catalogFor("media", { kind: "video", snippets }).map((i) => i.id)), __json(["snippet:capture-screen"]));
  ok(__t + " #4", categoriesFor("effects", "video").some((c) => c.id === "transition"));
  ok(__t + " #5", !categoriesFor("effects", "image").some((c) => c.id === "transition"));
  eq(__t + " #6" + ": " + String("a chip a still lacks falls back to the first"), String(defaultCategory("effects", "transition", "image")), String("filters"));

}

{
  const __t = "search matches the label or the description, and recent inserts move to the front";

  const items = catalogFor("text", { kind: "video", snippets });
  eq(__t + " #1", __json(searchItems(items, "bounc").map((i) => i.id)), __json(["snippet:headline-bounce"]));
  eq(__t + " #2", String(searchItems(items, "").length), String(items.length));
  eq(__t + " #3", __json(rememberInsert(["a", "b"], "b")), __json(["b", "a"]));
  eq(__t + " #4", String(rememberInsert(Array.from({ length: 12 }, (_, i) => String(i)), "new").length), String(12));

}

}
await main();
done();
