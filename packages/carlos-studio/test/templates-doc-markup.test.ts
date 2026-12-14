// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { applyBinds, applyWhen, bindValue, cond, conditionPaths, darkenHex, evalExpr, fillText, interpolate, isBlank, isTruthy, parseExpr, parseTerm, placeholdersIn, resolvePath, setPath, stripMarkup } from "../templates/doc/markup.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const scope = {
  heading: "Sat, Oct 3 in Rio",
  handle: "@meetup.rio",
  count: 0,
  empty: "",
  items: [{ name: "Samba", time: "20:00" }, { name: "Forró", time: "" }],
  item: { name: "Samba", family: "music" },
  $page: 2,
  $pages: 3,
};

{

  {
  const __t = "tells blank from falsy";

    eq(__t + " #1", String(isBlank("")), String(true));
    eq(__t + " #2", String(isBlank("  ")), String(true));
    eq(__t + " #3", String(isBlank([])), String(true));
    eq(__t + " #4", String(isBlank(0)), String(false));
    eq(__t + " #5", String(isTruthy(0)), String(false));
    eq(__t + " #6", String(isTruthy(false)), String(false));
    eq(__t + " #7", String(isTruthy("0")), String(true));
  
}

  {
  const __t = "resolves dotted paths, list indexes, counters and fallbacks";

    eq(__t + " #1", String(resolvePath(scope, "items.1.name")), String("Forró"));
    eq(__t + " #2", String(resolvePath(scope, "$page")), String(2));
    eq(__t + " #3", String(resolvePath(scope, "items.1.time||items.0.time")), String("20:00"));
    eq(__t + " #4", String(resolvePath(scope, "nope.deeper")), String(undefined));
  
}

  {
  const __t = "parses an expression and refuses anything that is not one";

    eq(__t + " #1", __json(parseExpr("n|pad:2")), __json({ path: "n", filters: [{ name: "pad", arg: "2" }] }));
    eq(__t + " #2", String(parseExpr("not a path")), String(null));
    eq(__t + " #3", String(parseExpr('"a": 1')), String(null));
    eq(__t + " #4", String(parseExpr("name|shout")), String(null));
  
}

  {
  const __t = "runs filters in order";

    eq(__t + " #1", String(evalExpr({ n: 7 }, "n|pad:2")), String("07"));
    eq(__t + " #2", String(evalExpr(scope, "handle|bare|upper")), String("MEETUP.RIO"));
    eq(__t + " #3", String(evalExpr(scope, "handle|at")), String("@meetup.rio"));
    eq(__t + " #4", String(evalExpr(scope, "empty|prefix:'+ '")), String(""));
    eq(__t + " #5", String(evalExpr({ v: "3" }, "v|prefix:'+'|suffix:' more'")), String("+3 more"));
    eq(__t + " #6", String(evalExpr(scope, "empty|default:'Tonight'")), String("Tonight"));
    eq(__t + " #7", String(evalExpr({ c: "#ffffff" }, "c|darken:0.5")), String("#808080"));
    eq(__t + " #8" + ": " + String("a token is left alone"), String(darkenHex("token:color.accent|#ff0000", 0.5)), String("token:color.accent|#ff0000"));
  
}

  {
  const __t = "fills placeholders, escapes braces, and leaves what is not one";

    eq(__t + " #1", String(fillText("{heading} · {$page}/{$pages}", scope)), String("Sat, Oct 3 in Rio · 2/3"));
    eq(__t + " #2", String(fillText("{items.0.time} {items.0.name}", scope)), String("20:00 Samba"));
    eq(__t + " #3" + ": " + String("{{ writes a literal brace"), String(fillText("{{heading}", scope)), String("{heading}"));
    eq(__t + " #4" + ": " + String("a path that names nothing shows as typed"), String(fillText("{typo_here}", scope)), String("{typo_here}"));
    eq(__t + " #5" + ": " + String("a blank value writes nothing"), String(fillText("{empty}!", scope)), String("!"));
    eq(__t + " #6" + ": " + String("a list writes nothing"), String(fillText("{items}", scope)), String(""));
    eq(__t + " #7", String(fillText('{ "a": 1 }', scope)), String('{ "a": 1 }'));
    eq(__t + " #8", String(fillText("{missing|default:'x'}", scope)), String("x"));
  
}

  {
  const __t = "keeps flat interpolation for captions and inputs";

    eq(__t + " #1", String(interpolate("Follow {handle}", { handle: "@a" })), String("Follow @a"));
    eq(__t + " #2", String(interpolate("{unknown} stays", {})), String("{unknown} stays"));
  
}

  {
  const __t = "lists the paths a text and a condition read";

    eq(__t + " #1", __json(placeholdersIn("{a|upper} and {b.c||d} and {{e}}")), __json(["a", "b.c", "d"]));
    eq(__t + " #2", __json(conditionPaths(["!photo", "align=center", "x!=y"])), __json(["photo", "align", "x"]));
  
}

  {
  const __t = "evaluates conditions: truthiness, negation, equality, AND";

    eq(__t + " #1", String(cond(undefined, scope)), String(true));
    eq(__t + " #2", String(cond("heading", scope)), String(true));
    eq(__t + " #3", String(cond("!empty", scope)), String(true));
    eq(__t + " #4" + ": " + String("0 is not truthy"), String(cond("count", scope)), String(false));
    eq(__t + " #5", String(cond("item.family=music", scope)), String(true));
    eq(__t + " #6", String(cond("item.family!=music", scope)), String(false));
    eq(__t + " #7", String(cond(["heading", "!count"], scope)), String(true));
    eq(__t + " #8", String(cond(["heading", "count"], scope)), String(false));
    eq(__t + " #9" + ": " + String("a fallback chain is an or"), String(cond("empty||heading", scope)), String(true));
  
}

  {
  const __t = "binds a value, a lookup, or keeps the authored value";

    eq(__t + " #1", String(bindValue("item.name", scope)), String("Samba"));
    eq(__t + " #2", String(bindValue("empty", scope)), String(undefined));
    eq(__t + " #3", String(bindValue({ path: "item.family", map: { music: "#ff3d7f" }, fallback: "#fff" }, scope)), String("#ff3d7f"));
    eq(__t + " #4", String(bindValue({ path: "item.name", map: { music: "#ff3d7f" }, fallback: "#fff" }, scope)), String("#fff"));
    const layer = { id: "t", type: "text", color: "#000", opacity: 1, box: { x: 0.5, y: 0.5 }, italic: false };
    applyBinds(layer, { color: { path: "item.family", map: { music: "#ff3d7f" } }, opacity: "o", "box.y": "y", italic: "flag", id: "item.name" }, { ...scope, o: "0.5", y: "nope", flag: "true" });
    eq(__t + " #5", String(layer.color), String("#ff3d7f"));
    eq(__t + " #6", String(layer.opacity), String(0.5));
    eq(__t + " #7" + ": " + String("a value that is not a number keeps the authored number"), String(layer.box.y), String(0.5));
    eq(__t + " #8", String(layer.italic), String(true));
    eq(__t + " #9" + ": " + String("reserved targets are never bound"), String(layer.id), String("t"));
    const bare = { id: "s", type: "shape" };
    applyBinds(bare, { opacity: "o" }, { o: 0.25 });
    eq(__t + " #10" + ": " + String("a prop the layer does not set takes the value as it is"), String(bare.opacity), String(0.25));
  
}

  {
  const __t = "sets nested paths on copies and strips markup";

    const layer = { box: { x: 0.1 }, gradient: { from: "#000" } };
    const before = layer.box;
    setPath(layer, "box.y", 0.3);
    eq(__t + " #1", __json(layer.box), __json({ x: 0.1, y: 0.3 }));
    ok(__t + " #2" + ": " + String("the nested object is copied, not mutated in place"), layer.box !== before);
    eq(__t + " #3", __json(stripMarkup({ id: "a", bind: {}, showIf: "x", repeat: {}, keep: true, text: "t" })), __json({ id: "a", text: "t" }));
  
}

  {
  const __t = "compares numbers and text, through filters, with quoted operators left alone";

    const data = { name: "Salar de Uyuni", n: 7, title: "One\nTwo\nThree", tag: "a=b" };
    eq(__t + " #1" + ": " + String("14 characters is not more than 14"), String(cond("name|len>14", data)), String(false));
    eq(__t + " #2", String(cond("name|len>=14", data)), String(true));
    eq(__t + " #3", String(cond("n|mod:3=1", data)), String(true));
    eq(__t + " #4", String(cond("n|plus:1<8", data)), String(false));
    eq(__t + " #5", String(cond("title|lines>=3", data)), String(true));
    eq(__t + " #6" + ": " + String("a blank never compares"), String(cond("missing>0", data)), String(false));
    eq(__t + " #7", String(cond("tag='a=b'", data)), String(true));
    eq(__t + " #8", __json(parseTerm("x|default:'a>b'>=2")), __json({ negate: false, lhs: "x|default:'a>b'", op: ">=", rhs: "2" }));
    eq(__t + " #9", __json(conditionPaths(["name|len>14", "!photo"])), __json(["name", "photo"]));
  
}

  {
  const __t = "measures lists and text with len and lines";

    eq(__t + " #1", String(evalExpr({ list: [1, 2, 3] }, "list|len")), String(3));
    eq(__t + " #2", String(evalExpr({}, "none|len")), String(0));
    eq(__t + " #3", String(evalExpr({ t: "a\nb" }, "t|lines")), String(2));
    eq(__t + " #4", String(evalExpr({ i: -1 }, "i|mod:3")), String(2));
  
}

  {
  const __t = "applies when rules in order, before binds, skipping reserved props";

    const layer = { id: "t", box: { x: 0.1, y: 0.5, w: 0.84 }, fontSize: 100, color: "#fff" };
    applyWhen(layer, [
      { if: "photoUri", set: { "box.w": 0.56 } },
      { if: "title|len>14", set: { fontSize: 84 } },
      { if: "accent", set: { color: "{accent}", id: "nope" } },
    ], { photoUri: "x.jpg", title: "Short", accent: "#f00" });
    eq(__t + " #1", __json(layer), __json({ id: "t", box: { x: 0.1, y: 0.5, w: 0.56 }, fontSize: 100, color: "#f00" }));
  
}
  {
  const __t = "takes the first or last of a list, and leaves anything else";

    const scope = { photos: ["a", "b", "c"], none: [], one: "x" };
    eq(__t + " #1", String(evalExpr(scope, "photos|last")), String("c"));
    eq(__t + " #2", String(evalExpr(scope, "photos|first")), String("a"));
    eq(__t + " #3" + ": " + String("a chain picks, then the filter reads what it picked"), String(evalExpr(scope, "none||one|last")), String("x"));
  
}

}

}
await main();
done();
