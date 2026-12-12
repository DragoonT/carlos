import assert from "node:assert/strict";
import test from "node:test";
import { injectRoute, relativeHtml, routeScript } from "../lib/paths.js";

/** Run a route script against a fake location and history, answering the address it replaced. */
const run = (script, search, hash = "") => {
  const calls = [];
  const location = { search, hash };
  const history = {
    state: { kept: true },
    replaceState(state, title, url) {
      calls.push({ state, title, url });
    },
  };
  new Function("location", "history", script)(location, history);
  return calls;
};

test("the route script puts the route under the base and keeps the query and hash", () => {
  const calls = run(routeScript("/apps/files"), "?__route=%2Fphoto%2Fcat&size=large", "#top");
  assert.deepEqual(calls, [{ state: { kept: true }, title: "", url: "/apps/files/photo/cat?size=large#top" }]);
});

test("a route with its own query gets the rest after an &", () => {
  assert.equal(run(routeScript("/apps/files"), "?__route=%2Ffolder%3Fsort%3Dname&size=large")[0].url, "/apps/files/folder?sort=name&size=large");
});

test("the route script does nothing without __route", () => {
  assert.deepEqual(run(routeScript("/apps/files"), "?size=large"), []);
});

test("an empty route falls back to the base's slash", () => {
  assert.equal(run(routeScript("/apps/files/"), "?__route=")[0].url, "/apps/files/");
});

test("the route script is put at the start of head", () => {
  const html = '<!doctype html>\n<html><head><link rel="x">\n<body></body></html>';
  const out = injectRoute(html, "/apps/notes");
  assert.ok(out.startsWith('<!doctype html>\n<html><head><script>'));
  assert.ok(out.includes('"/apps/notes"'));
  assert.ok(out.indexOf("<script>") < out.indexOf('<link rel="x">'));
});

test("component asset paths become relative", () => {
  const html = '<link rel="stylesheet" href="/style.css"><script src="/a.js"></script><a href="//x">';
  assert.equal(relativeHtml(html), '<link rel="stylesheet" href="./style.css"><script src="./a.js"></script><a href=".//x">');
});
