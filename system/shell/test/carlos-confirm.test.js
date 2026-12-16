/**
 * @file What Carlos asks before a frame tool runs: its own title as a question, who offers it
 * (carlOS's own app by name, a site or untrusted app by host and not carlOS), and the voice line;
 * a built-in message keeps its question and has no offerer.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { applyLanguage, configureI18n } from "@lightstart/i18n";
import en from "../src/locales/en.js";
import pt from "../src/locales/pt.js";
import { confirmFrom, confirmHeadline, confirmSpeech } from "../src/lib/carlos-confirm.js";

configureI18n({ locales: ["en", "pt"], defaultLocale: "en", dictionaries: { en, pt } });

const trusted = {
  kind: /** @type {const} */ ("app"),
  id: "phone",
  origin: "http://phone.apps.localhost:8471/",
  trusted: true,
  title: "Place a call",
};

const untrusted = {
  kind: /** @type {const} */ ("app"),
  id: "bank",
  origin: "http://bank.apps.localhost/",
  trusted: false,
  title: "Pay a bill",
};

const site = {
  kind: /** @type {const} */ ("site"),
  id: "",
  origin: "https://example.com/",
  trusted: false,
  title: "Book a table",
};

test("a trusted app's tool asks its title and names the app that offers it", () => {
  assert.equal(confirmHeadline("phone__place_call", {}, trusted), "Place a call?");
  assert.equal(confirmFrom(trusted, "Phone"), "From Phone");
  assert.equal(confirmSpeech("phone__place_call", {}, trusted, "Phone"), "Place a call? From Phone");
  assert.equal(confirmFrom(trusted), "From phone", "falls back to the app's id");
});

test("a tool without a title falls back to its name made readable", () => {
  assert.equal(confirmHeadline("example_com__book_table", {}, { ...site, title: "" }), "example com book table?");
});

test("an untrusted app says its host and that it is not carlOS", () => {
  assert.equal(confirmHeadline("bank__pay", {}, untrusted), "Pay a bill?");
  assert.equal(confirmFrom(untrusted, "Bank"), "From bank.apps.localhost, not carlOS");
});

test("a site's tool says its host and that it is not carlOS", () => {
  assert.equal(confirmHeadline("example_com__book_table", {}, site), "Book a table?");
  assert.equal(confirmFrom(site), "From example.com, not carlOS");
  assert.equal(confirmSpeech("example_com__book_table", {}, site), "Book a table? From example.com, not carlOS");
});

test("send_message keeps its question and has no from line", () => {
  assert.equal(confirmHeadline("send_message", { name: "Ana Souza" }), "Text Ana Souza?");
  assert.equal(confirmSpeech("send_message", { name: "Ana Souza" }), "Text Ana Souza?");
});

test("the offerer and the button word are Portuguese too", () => {
  applyLanguage("pt");
  try {
    assert.equal(confirmHeadline("phone__place_call", {}, trusted), "Place a call?");
    assert.equal(confirmFrom(trusted, "Phone"), "De Phone");
    assert.equal(confirmFrom(site), "De example.com, não é do carlOS");
    assert.equal(confirmSpeech("phone__place_call", {}, trusted, "Phone"), "Place a call? De Phone");
  } finally {
    applyLanguage("en");
  }
});
