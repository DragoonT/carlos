import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createDevHost, setDevScenario } from "../src/lib/dev.js";
import {
  choicesFrom,
  diffTextLines,
  isCommand,
  isCompletable,
  itemRoute,
  pageRoute,
  parseCommandAnswer,
  parseItem,
  parseOffers,
  parsePage,
  parseSuggestions,
  takeSuggestion,
  worthShowing,
} from "../src/lib/drive.js";

/** @param {string} value @param {string} [detail] */
const suggestion = (value, detail = "") => ({ value, label: value, detail, confirm: "" });

describe("completing the composer's text", () => {
  it("asks for a command's line and for a last @path only", () => {
    for (const text of ["/", "/mo", "/model son", "@", "read @src/a", "one\n@src"]) assert.equal(isCompletable(text), true, text);
    for (const text of ["", "hello", "/new\nmore", "me@home.dev", "read @src/a now"]) assert.equal(isCompletable(text), false, text);
  });

  it("tells a command from a message", () => {
    assert.equal(isCommand("/new"), true);
    assert.equal(isCommand("/"), false);
    assert.equal(isCommand("/ new"), false);
    assert.equal(isCommand("run /new"), false);
  });

  it("puts in a name, a value and a path", () => {
    assert.equal(takeSuggestion("/mo", suggestion("/model")), "/model ");
    assert.equal(takeSuggestion("/model son", suggestion("sonnet")), "/model sonnet");
    assert.equal(takeSuggestion("read @src/a", suggestion("src/a$&.ts")), "read @src/a$&.ts ");
  });

  it("shows nothing when the one completion is what is typed", () => {
    assert.deepEqual(worthShowing("/new", [suggestion("/new")]), []);
    assert.deepEqual(worthShowing("/model sonnet", [suggestion("sonnet")]), []);
    assert.equal(worthShowing("/ne", [suggestion("/new")]).length, 1);
    assert.equal(worthShowing("/m", [suggestion("/model"), suggestion("/mode")]).length, 2);
  });

  it("lists the choice in effect first", () => {
    const choices = [suggestion("low"), suggestion("high"), suggestion("xhigh")];
    assert.deepEqual(choicesFrom(choices, "high").map((choice) => choice.value), ["high", "low", "xhigh"]);
    assert.equal(choicesFrom(choices, "other"), choices);
  });
});

describe("reading what a session offers", () => {
  it("drops the malformed entries and fills what is missing", () => {
    assert.deepEqual(parseSuggestions({ items: [{ value: "/new" }, { label: "x" }, null] }), [suggestion("/new")]);
    assert.equal(parseOffers("no"), null);
    assert.deepEqual(parseOffers({ settings: [{ id: "/model", title: "Model", value: "opus" }, { id: "/x" }] }), {
      settings: [{ id: "/model", title: "Model", value: "opus", detail: "", confirm: "" }],
      pages: [],
      actions: [],
    });
    assert.deepEqual(parseCommandAnswer(null), { ok: false, why: "", said: "" });
  });

  it("reads a page's rows and what one opens to", () => {
    const page = parsePage({ ok: true, title: "Git", nodes: [{ id: "changes", folder: true }, { label: "no id" }, { id: "off", enabled: false }] });
    assert.deepEqual(page.nodes.map((node) => [node.id, node.label, node.folder, node.enabled]), [
      ["changes", "changes", true, true],
      ["off", "off", false, false],
    ]);
    const item = parseItem({ ok: true, kind: "agent", rows: [{ id: "r1", kind: "message", role: "agent", text: "Done" }, { id: "" }] });
    assert.equal(item.rows.length, 1);
  });

  it("tints a diff by each line's first character, a removed rule included", () => {
    assert.deepEqual(diffTextLines(" a\n---\n+b\n@@").map((line) => line.kind), ["ctx", "del", "add", "ctx"]);
  });

  it("gives every page and row an address", () => {
    assert.equal(pageRoute("c1", "k", "git"), "/session/c1/k/page/git");
    assert.equal(pageRoute("c1", "k", "git", "file:a/b%.js"), "/session/c1/k/page/git/file%3Aa%2Fb%25.js");
    assert.equal(itemRoute("c1", "k", "git", "change:a"), "/session/c1/k/item/git/change%3Aa");
  });
});

describe("the stand-in's side of driving", () => {
  it("offers, runs and refuses as a session does", async () => {
    setDevScenario("default");
    const host = createDevHost();
    const at = { computer: "studio", target: "unix" };
    assert.deepEqual(parseOffers(await host.request("computer.offers", [at]))?.settings.map((offer) => offer.id), ["/model", "/effort", "/mode"]);
    assert.equal(parseCommandAnswer(await host.request("computer.command", [{ ...at, text: "/stop" }])).said, "stopping");
    assert.equal(parseCommandAnswer(await host.request("computer.command", [{ ...at, text: "/stop" }])).said, "nothing is running");
    await assert.rejects(() => host.request("computer.offers", [{ computer: "linux", target: "rev" }]), /older/);
  });
});
