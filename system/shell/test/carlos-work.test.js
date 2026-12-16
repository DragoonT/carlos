import assert from "node:assert/strict";
import test from "node:test";
import { applyLanguage, configureI18n } from "@lightstart/i18n";
import en from "../src/locales/en.js";
import pt from "../src/locales/pt.js";
import { endedSteps, notDoneText, shortOutcome, sourceWhere, stepText, stripSummary, takeOverNote, toolWord } from "../src/lib/carlos-work.js";

configureI18n({ locales: ["en", "pt"], defaultLocale: "en", dictionaries: { en, pt } });

/** @param {string} origin @returns {{ kind: "site", id: string, origin: string, trusted: boolean, title: string }} */
const site = (origin) => ({ kind: "site", id: "", origin, trusted: false, title: "Site" });

test("a tool reads as words and a step has a short outcome", () => {
  assert.equal(toolWord("set_brightness"), "set brightness");
  assert.equal(stepText("running", ""), "working");
  assert.equal(stepText("done", "Brightness set to 40%."), "Brightness set to 40%.");
  assert.equal(shortOutcome("first line\nsecond line"), "first line");
  assert.equal(shortOutcome("x".repeat(70), 10), "xxxxxxxxx…");
});

test("where a step ran is the site's host or the app's name, and nothing for carlOS", () => {
  assert.equal(sourceWhere(site("https://largo.rio/booking")), "largo.rio");
  assert.equal(sourceWhere({ kind: "app", id: "people", origin: "http://people.apps.localhost/", trusted: true, title: "People" }, "People"), "People");
  assert.equal(sourceWhere({ kind: "app", id: "bank", origin: "http://bank.apps.localhost/", trusted: false, title: "Pay" }, "Bank"), "bank.apps.localhost");
  assert.equal(sourceWhere(undefined), "");
});

test("the strip says Step N with the previous outcome, and After step N while paused", () => {
  const steps = [
    { type: /** @type {const} */ ("step"), tool: "pick_time", input: {}, status: /** @type {const} */ ("done"), text: "Picked tomorrow, 2 people" },
    { type: /** @type {const} */ ("step"), tool: "set_time", input: {}, status: /** @type {const} */ ("running"), text: "" },
  ];
  assert.deepEqual(stripSummary(steps), { stepNumber: 2, previous: "Picked tomorrow, 2 people", outcome: "" });
  assert.deepEqual(stripSummary(steps, { paused: true }), { stepNumber: 2, previous: "", outcome: "" });
  const after = [
    { type: /** @type {const} */ ("step"), tool: "check", input: {}, status: /** @type {const} */ ("done"), text: "3 free tables\nmore" },
  ];
  assert.deepEqual(stripSummary(after, { paused: true }), { stepNumber: 1, previous: "", outcome: "3 free tables" });
});

test("the take-over note names where the person changed things", () => {
  assert.equal(takeOverNote("largo.rio"), "The person changed things in largo.rio while you waited; look again before going on.");
  assert.equal(takeOverNote(""), "The person changed things in the app while you waited; look again before going on.");
});

test("ended steps come from the loop's records or from the step events, and not-done names the pending step", () => {
  const records = [{ id: 1, tool: "set_brightness", input: {}, text: "Brightness set to 40%.", isError: false }];
  assert.deepEqual(endedSteps(records, []).map((step) => step.status), ["done"]);
  const steps = [{ type: /** @type {const} */ ("step"), tool: "set_volume", input: {}, status: /** @type {const} */ ("stopped"), text: "Stopped." }];
  assert.equal(endedSteps([], steps)[0]?.status, "stopped");
  assert.equal(notDoneText(steps), "set volume was not done");
  assert.equal(notDoneText([]), "nothing was done");
});

test("the new words are Portuguese too", () => {
  applyLanguage("pt");
  try {
    assert.equal(takeOverNote("largo.rio"), "The person changed things in largo.rio while you waited; look again before going on.");
    assert.equal(stepText("refused", ""), "desbloqueie para fazer isso");
  } finally {
    applyLanguage("en");
  }
});
