/**
 * @file The tools controller's pure parts: front tag resolution, grouping and front tools, the
 * front owner, the turn's front-first order and the model's line about what is in front.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { frameKey, frontContext, frontFirst, frontOwnerOf, frontTagOf, siteNameOf, toolsByTag, toolsInFront } from "../src/lib/tools-front.js";

/** @import { WebMcpTool } from "../../backend/contract.ts" */

/** @param {Partial<WebMcpTool>} fields @returns {WebMcpTool} */
const tool = (fields) => ({
  frame: "s1/f1",
  tag: "site-tag",
  owner: { kind: "site", id: "", origin: "https://largo.rio" },
  name: "book",
  title: "Book",
  description: "Book a table",
  inputSchema: { type: "object" },
  outputSchema: null,
  annotations: { readOnly: true, consequential: false, untrustedContent: false },
  ...fields,
});

test("the front tag is the Browser's active tab or the front app window", () => {
  const tags = new Map([
    [frameKey("tab", "tab-2"), "tab-tag"],
    [frameKey("window", "app:video"), "video-tag"],
  ]);
  assert.equal(frontTagOf("browser", "tab-2", tags), "tab-tag");
  assert.equal(frontTagOf("browser", "tab-1", tags), null);
  assert.equal(frontTagOf("app:video", "tab-2", tags), "video-tag");
  assert.equal(frontTagOf("app:audio", "tab-2", tags), null);
  assert.equal(frontTagOf(null, "tab-2", tags), null);
});

test("tools group by tag, null tags left out, and the front ones are those with its tag", () => {
  const site = tool({});
  const tagged = tool({ tag: "video-tag", name: "cut", owner: { kind: "app", id: "video", origin: "http://video.apps.localhost/" } });
  const untagged = tool({ tag: null, name: "old" });
  const all = [site, tagged, untagged];
  const byTag = toolsByTag(all);
  assert.deepEqual([...byTag.keys()], ["site-tag", "video-tag"]);
  assert.deepEqual(byTag.get("site-tag"), [site]);
  assert.deepEqual(byTag.get("video-tag"), [tagged]);
  assert.deepEqual(toolsInFront(all, "video-tag"), [tagged]);
  assert.deepEqual(toolsInFront(all, null), []);
});

test("the front owner comes from the front tools, else the Browser tab or the app window", () => {
  const siteTool = tool({});
  const appTool = tool({ tag: "video-tag", owner: { kind: "app", id: "video", origin: "http://video.apps.localhost/" } });
  assert.deepEqual(
    frontOwnerOf({ front: "browser", activeTabOrigin: "https://largo.rio/menu", appId: "", appName: "", frontTools: [siteTool] }),
    { kind: "site", id: "", origin: "https://largo.rio", name: "largo.rio" },
  );
  assert.deepEqual(
    frontOwnerOf({ front: "app:video", activeTabOrigin: "", appId: "video", appName: "Video", frontTools: [appTool] }),
    { kind: "app", id: "video", origin: "http://video.apps.localhost/", name: "Video" },
  );
  assert.deepEqual(
    frontOwnerOf({ front: "browser", activeTabOrigin: "https://largo.rio", appId: "", appName: "", frontTools: [] }),
    { kind: "site", id: "", origin: "https://largo.rio", name: "largo.rio" },
  );
  assert.deepEqual(
    frontOwnerOf({ front: "app:video", activeTabOrigin: "", appId: "video", appName: "Video", frontTools: [] }),
    { kind: "app", id: "video", origin: "", name: "Video" },
  );
  assert.equal(frontOwnerOf({ front: null, activeTabOrigin: "https://largo.rio", appId: "", appName: "", frontTools: [] }), null);
  assert.equal(frontOwnerOf({ front: "browser", activeTabOrigin: "", appId: "", appName: "", frontTools: [] }), null);
});

test("the model's line says what is in front, and is absent when nothing is", () => {
  assert.equal(frontContext({ kind: "site", id: "", origin: "https://largo.rio", name: "largo.rio" }), "(The person is in largo.rio, a website, not carlOS. Its tools come first.)");
  assert.equal(frontContext({ kind: "app", id: "video", origin: "", name: "Video" }), "(The person is in Video, carlOS's own app.)");
  assert.equal(frontContext(null), undefined);
  assert.equal(frontContext({ kind: "site", id: "", origin: "", name: "" }), undefined);
  assert.equal(siteNameOf("https://www.example.com:8080/path"), "www.example.com:8080");
});

test("the front frame's tools come first without dropping the others", () => {
  const a = { name: "a", tag: "one" };
  const b = { name: "b", tag: "two" };
  const c = { name: "c", tag: null };
  const d = { name: "d", tag: "two" };
  assert.deepEqual(frontFirst([a, b, c, d], "two").map((entry) => entry.name), ["b", "d", "a", "c"]);
  assert.deepEqual(frontFirst([a, b, c, d], null).map((entry) => entry.name), ["a", "b", "c", "d"]);
  assert.deepEqual(frontFirst([a, b, c, d], "none").map((entry) => entry.name), ["a", "b", "c", "d"]);
});
