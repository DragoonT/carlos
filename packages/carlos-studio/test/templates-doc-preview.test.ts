// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { previewPage, previewScope } from "../templates/doc/preview.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const META = { width: 1080, height: 1350, fps: 1, duration: 1000 };
const text = (id, value, extra = {}) => ({ id, type: "text", start: 0, duration: 1000, text: value, box: { x: 0.1, y: 0.2, w: 0.8, h: 0.1 }, ...extra });

const listPage = {
  format: "studio/0.1",
  meta: { ...META, bind: { background: "bg" } },
  repeat: { over: "items", per: 2 },
  layers: [
    text("title", "{heading} {$page}/{$pages}"),
    text("more", "+{$rest}", { showIf: "$rest" }),
    { id: "row", type: "group", start: 0, duration: 0, repeat: { over: "items", place: { step: { x: 0, y: 0.1 } } } },
    text("name", "{$n}. {name}", { parentId: "row" }),
    text("tag", "{tag}", { parentId: "row", showIf: "tag" }),
    text("after", "end"),
  ],
};
const cover = { format: "studio/0.1", meta: META, showIf: "$multi", layers: [text("cover", "{heading}")] };
const output = { project: { kind: "carousel" }, pages: [cover, listPage] };
const spec = { label: "Feed", kind: "carousel", meta: META };
const data = { heading: "Rio", bg: "#123456", items: [{ name: "A", tag: "new" }, { name: "B" }, { name: "C", tag: "hot" }] };

{

  {
  const __t = "previews a page in the scope of its first showing expansion";

    const ctx = previewScope(output, spec, data, 1);
    eq(__t + " #1", String(ctx.shown), String(true));
    eq(__t + " #2" + ": " + String("the cover shows, so the list is page 2"), String(ctx.scope.$page), String(2));
    eq(__t + " #3", __json(ctx.scope.items.map((i) => i.name)), __json(["A", "B"]));
    const hidden = previewScope({ ...output, pages: [cover, { ...listPage, repeat: { over: "items", per: 5 } }] }, spec, data, 0);
    eq(__t + " #4" + ": " + String("one list page leaves the cover hidden"), String(hidden.shown), String(false));
    const alone = previewScope({ ...output, pages: [cover] }, spec, data, 0);
    eq(__t + " #5" + ": " + String("a page the fill keeps only because every page hid is not shown"), String(alone.shown), String(false));
  
}

  {
  const __t = "keeps every authored layer, in order, with its id and box";

    const ctx = previewScope(output, spec, data, 1);
    const page = previewPage(listPage, ctx.scope, { pageList: ctx.pageList });
    const authored = page.layers.filter((l) => !l.id.includes("~"));
    eq(__t + " #1", __json(authored.map((l) => l.id)), __json(["title", "more", "row", "name", "tag", "after"]));
    eq(__t + " #2", __json(page.layers.find((l) => l.id === "name").box), __json(listPage.layers[3].box));
    eq(__t + " #3", String(page.meta.background), String("#123456"));
    eq(__t + " #4", String(page.repeat), String(undefined));
  
}

  {
  const __t = "fills placeholders in place and hides what its condition hides";

    const ctx = previewScope(output, spec, data, 1);
    const page = previewPage(listPage, ctx.scope, { pageList: ctx.pageList });
    const byId = (id) => page.layers.find((l) => l.id === id);
    eq(__t + " #1", String(byId("title").text), String("Rio 2/3"));
    eq(__t + " #2", String(byId("name").text), String("1. A"));
    eq(__t + " #3", String(byId("more").text), String("+1"));
    eq(__t + " #4", String(byId("more").hidden), String(undefined));
    eq(__t + " #5", String(byId("tag").text), String("new"));
  
}

  {
  const __t = "draws the further clones as ghosts after their block";

    const ctx = previewScope(output, spec, data, 1);
    const page = previewPage(listPage, ctx.scope, { pageList: ctx.pageList });
    const ids = page.layers.map((l) => l.id);
    eq(__t + " #1" + ": " + String("B has no tag, so its tag ghost is skipped"), __json(ids), __json(["title", "more", "row", "name", "tag", "row~1", "name~1", "after"]));
    const ghost = page.layers.find((l) => l.id === "name~1");
    eq(__t + " #2", String(ghost.text), String("2. B"));
    eq(__t + " #3", String(ghost.box.y), String(0.3));
    eq(__t + " #4", String(ghost.parentId), String("row~1"));
  
}

  {
  const __t = "shows an authored row even when the sample list is empty";

    const empty = previewScope(output, spec, { ...data, items: [] }, 1);
    const page = previewPage(listPage, empty.scope, { pageList: empty.pageList });
    const name = page.layers.find((l) => l.id === "name");
    eq(__t + " #1", String(name.hidden), String(undefined));
    eq(__t + " #2" + ": " + String("an item field with nothing to fill shows as typed"), String(name.text), String("1. {name}"));
    ok(__t + " #3", !page.layers.some((l) => l.id.includes("~")));
  
}

  {
  const __t = "hides a whole repeat whose own condition fails";

    const page = previewPage({ ...listPage, layers: listPage.layers.map((l) => (l.id === "row" ? { ...l, showIf: "!items" } : l)) }, { ...data, $page: 1, $pages: 1 });
    eq(__t + " #1", String(page.layers.find((l) => l.id === "name").hidden), String(true));
    ok(__t + " #2", !page.layers.some((l) => l.id.includes("~")));
  
}
  {
  const __t = "places the first clone in its slot and lays stacks out like the fill";

    const page = {
      format: "studio/0.1",
      meta: META,
      layers: [
        { id: "fan", type: "group", start: 0, duration: 0, repeat: { over: "items", place: { slots: [{ dx: 0.05, rotation: -4 }, { dx: 0.4, rotation: 3 }] } } },
        text("card", "{name}", { parentId: "fan" }),
        { id: "s", type: "group", start: 0, duration: 0, stack: { y: 0.5, anchor: "top" } },
        text("a", "{heading}", { parentId: "s", flow: { height: 100, after: 35 } }),
        text("b", "{heading}", { parentId: "s", flow: { height: 50 } }),
        text("tag", "tag", { attach: { to: "b", edge: "bottom", offset: 0.01, from: "top" } }),
      ],
    };
    const out = previewPage(page, { ...data, heading: "Rio" });
    const byId = (id) => out.layers.find((l) => l.id === id);
    eq(__t + " #1" + ": " + String("the authored layer shows slot 0"), __json([byId("card").box.x, byId("card").rotation]), __json([0.15, -4]));
    eq(__t + " #2", __json([byId("card~1").box.x, byId("card~1").rotation]), __json([0.5, 3]));
    const px = (id) => Math.round(byId(id).box.y * 1350 * 10) / 10;
    eq(__t + " #3", String(px("a")), String(675 + 50));
    eq(__t + " #4", String(px("b")), String(675 + 135 + 25));
    eq(__t + " #5" + ": " + String("the tag's top sits under b"), String(px("tag")), String(Math.round((675 + 185 + 13.5 + (64 * 1.15) / 2) * 10) / 10));
    ok(__t + " #6", !out.layers.some((l) => "stack" in l || "flow" in l || "attach" in l));
  
}

}

}
await main();
done();
