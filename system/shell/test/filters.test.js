import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { compileScriptlets, cosmeticScripts, cosmeticSelectors, networkBlocked, parseFilters } from "../src/lib/filters.js";

describe("filter lists", () => {
  it("parses network rules, exceptions and options", () => {
    const filters = parseFilters([
      "! a comment",
      "||ads.example^$script,third-party",
      "@@||ads.example/ok.js",
      "||tracker.example/pixel.png",
      "||page.example^$domain=site.example|~private.example",
      "||third.example^$~third-party",
    ].join("\n"));
    assert.equal(filters.network.length, 4);
    assert.equal(filters.exceptions.length, 1);
    assert.equal(networkBlocked(filters, "https://cdn.ads.example/a.js", "script", "site.example"), true);
    assert.equal(networkBlocked(filters, "https://cdn.ads.example/a.js", "image", "site.example"), false, "$script only matches scripts");
    assert.equal(networkBlocked(filters, "https://cdn.ads.example/a.js", "script", "ads.example"), false, "third-party only");
    assert.equal(networkBlocked(filters, "https://ads.example/ok.js", "script", "site.example"), false, "an exception wins");
    assert.equal(networkBlocked(filters, "https://tracker.example/pixel.png", "image", "site.example"), true);
    assert.equal(networkBlocked(filters, "https://tracker.example/pixel.png", "image", "other.example"), true);
    assert.equal(networkBlocked(filters, "https://page.example/x.js", "script", "site.example"), true, "$domain applies to the page");
    assert.equal(networkBlocked(filters, "https://page.example/x.js", "script", "private.example"), false, "a ~domain excludes it");
    assert.equal(networkBlocked(filters, "https://third.example/x.js", "script", "site.example"), false, "~third-party refuses cross-site");
    assert.equal(networkBlocked(filters, "https://third.example/x.js", "script", "third.example"), true);
  });

  it("parses cosmetic rules, exceptions and scriptlets by host", () => {
    const filters = parseFilters([
      "youtube.com##.video-ads",
      "youtube.com##ytd-ad-slot-renderer",
      "youtube.com#@#.video-ads",
      "youtube.com##+js(json-prune, adPlacements playerAds)",
      "##.generic-ad",
    ].join("\n"));
    assert.deepEqual(cosmeticSelectors(filters, "www.youtube.com"), ["ytd-ad-slot-renderer", ".generic-ad"]);
    assert.deepEqual(cosmeticSelectors(filters, "example.com"), [".generic-ad"]);
    const css = cosmeticScripts(filters);
    assert.equal(css.some((script) => JSON.stringify(script).includes(".generic-ad")), true);
    const scriptlets = compileScriptlets(filters);
    assert.equal(scriptlets.length, 1);
    assert.deepEqual(scriptlets[0].domains, ["youtube.com"]);
    assert.equal(scriptlets[0].code.includes("adPlacements"), true);
  });

  it("runs json-prune on JSON.parse and Response.json", async () => {
    const filters = parseFilters("youtube.com##+js(json-prune, adPlacements playerAds)");
    const code = compileScriptlets(filters)[0].code;
    const fakeJson = { parse: JSON.parse };
    class FakeResponse {
      json() {
        return Promise.resolve({ adPlacements: [1], playerAds: [2], keep: "yes" });
      }
    }
    new Function("JSON", "Response", "host", code)(fakeJson, FakeResponse, "youtube.com");
    assert.deepEqual(fakeJson.parse('{"adPlacements":[1],"keep":2}'), { keep: 2 });
    assert.deepEqual(await new FakeResponse().json(), { keep: "yes" });
  });
});
