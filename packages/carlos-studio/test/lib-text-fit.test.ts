// node-only
import { done, eq, eqn, ok, throws } from "@lightstart/test/assert.ts";
import { ELLIPSIS, applyCase, clampLines, ellipsize, fitSizes, fitText, lineHeightOf, textAnchorFrac, wrapText } from "../lib/text-fit.js";

/** JSON with object keys sorted, so a deep comparison ignores key order like deepEqual did. */
const __json = (v) => JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);

async function main() {


const measureAt = (/** @type {number} */ size) => (/** @type {string} */ s) => s.length * size * 0.5;

{

  {
  const __t = "changes case, and leaves text alone for none or anything else";

    eq(__t + " #1", String(applyCase("Samba na Lapa", "uppercase")), String("SAMBA NA LAPA"));
    eq(__t + " #2", String(applyCase("Samba na Lapa", "lowercase")), String("samba na lapa"));
    eq(__t + " #3", String(applyCase("Samba na Lapa", "none")), String("Samba na Lapa"));
    eq(__t + " #4", String(applyCase("Samba na Lapa", undefined)), String("Samba na Lapa"));
  
}

  {
  const __t = "reads a text's line height, and where its anchor sits in its block of lines";

    eq(__t + " #1", String(lineHeightOf({})), String(1.15));
    eq(__t + " #2", String(lineHeightOf({ lineHeight: 0.95 })), String(0.95));
    eq(__t + " #3", String(lineHeightOf({ lineHeight: 0 })), String(1.15));
    eq(__t + " #4", __json(["top-left", "top", "center", "left", "bottom", "bottom-right", undefined].map((anchor) => textAnchorFrac({ anchor }))), __json([0, 0, 0.5, 0.5, 1, 1, 0.5]));
    eq(__t + " #5", String(textAnchorFrac(null)), String(0.5));
  
}

  {
  const __t = "wraps at word boundaries within the width, keeping its own line breaks";

    eq(__t + " #1", __json(wrapText("one two three\nfour", 40, measureAt(10))), __json(["one two", "three", "four"]));
    eq(__t + " #2", __json(wrapText("one two three", 0, measureAt(10))), __json(["one two three"]));
    eq(__t + " #3" + ": " + String("a word wider than the width keeps its line"), __json(wrapText("unbreakable", 10, measureAt(10))), __json(["unbreakable"]));
  
}

  {
  const __t = "tries its own size first, then a ladder below it, largest first";

    eq(__t + " #1", __json(fitSizes(40, { maxLines: 1, sizes: [30, 34, 40, 50] })), __json([40, 34, 30]));
    eq(__t + " #2", __json(fitSizes(100, { maxLines: 1, minSize: 84 })), __json([100, 92, 84]));
    eq(__t + " #3" + ": " + String("no smallest size means no shrinking"), __json(fitSizes(40, { maxLines: 1 })), __json([40]));
  
}

  {
  const __t = "steps down until the text fits its lines";

    const text = "Baile Charme do Viaduto";
    const out = fitText({ text, size: 40, maxWidth: 400, fit: { maxLines: 1, sizes: [34, 30] }, measureAt });
    eq(__t + " #1", String(out.size), String(34));
    eq(__t + " #2", __json(out.lines), __json([text]));
  
}

  {
  const __t = "cuts the rest behind an ellipsis when even the smallest size does not fit";

    const out = fitText({ text: "Baile Charme do Viaduto de Madureira", size: 40, maxWidth: 400, fit: { maxLines: 1, sizes: [34, 30] }, measureAt });
    eq(__t + " #1", String(out.size), String(30));
    eq(__t + " #2", String(out.lines.length), String(1));
    ok(__t + " #3", out.lines[0].endsWith(ELLIPSIS));
    ok(__t + " #4", measureAt(30)(out.lines[0]) <= 400);
  
}

  {
  const __t = "keeps several lines when asked for them, and wraps normally with no fit";

    const out = fitText({ text: "one two three four five six", size: 20, maxWidth: 100, fit: { maxLines: 2, minSize: 20 }, measureAt });
    eq(__t + " #1", String(out.lines.length), String(2));
    ok(__t + " #2", out.lines[1].endsWith(ELLIPSIS));
    eq(__t + " #3", __json(fitText({ text: "one two", size: 20, maxWidth: 40, fit: null, measureAt }).lines), __json(["one", "two"]));
    eq(__t + " #4", __json(fitText({ text: "one two", size: 20, maxWidth: 40, fit: { maxLines: 0 }, measureAt }).lines), __json(["one", "two"]));
  
}

  {
  const __t = "clamps lines and ellipsizes within a width, or just appends with none";

    eq(__t + " #1", __json(clampLines(["a", "b", "c"], 2, 0, measureAt(10))), __json(["a", `b${ELLIPSIS}`]));
    eq(__t + " #2", __json(clampLines(["a", "b"], 2, 0, measureAt(10))), __json(["a", "b"]));
    eq(__t + " #3", String(ellipsize("abcdef", 15, measureAt(10))), String(`ab${ELLIPSIS}`));
  
}

}

}
await main();
done();
