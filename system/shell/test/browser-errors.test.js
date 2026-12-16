import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { detailsOf, errorKind, errorPage } from "../src/lib/browser-errors.js";

describe("errorKind", () => {
  it("maps offline reasons", () => {
    assert.equal(errorKind("ERR_INTERNET_DISCONNECTED"), "offline");
    assert.equal(errorKind("ERR_NETWORK_CHANGED"), "offline");
    assert.equal(errorKind("ERR_NETWORK_IO_SUSPENDED"), "offline");
  });

  it("maps unreachable reasons", () => {
    for (const name of [
      "ERR_NAME_NOT_RESOLVED",
      "ERR_NAME_RESOLUTION_FAILED",
      "ERR_CONNECTION_REFUSED",
      "ERR_CONNECTION_TIMED_OUT",
      "ERR_CONNECTION_RESET",
      "ERR_CONNECTION_CLOSED",
      "ERR_TIMED_OUT",
      "ERR_ADDRESS_UNREACHABLE",
      "ERR_EMPTY_RESPONSE",
    ]) {
      assert.equal(errorKind(name), "unreachable", name);
    }
  });

  it("maps certificate reasons", () => {
    assert.equal(errorKind("ERR_CERT_AUTHORITY_INVALID"), "certificate");
    assert.equal(errorKind("ERR_CERT_COMMON_NAME_INVALID"), "certificate");
    assert.equal(errorKind("ERR_SSL_PROTOCOL_ERROR"), "certificate");
    assert.equal(errorKind("ERR_BAD_SSL_CLIENT_AUTH_CERT"), "certificate");
  });

  it("maps blocked reasons", () => {
    assert.equal(errorKind("ERR_BLOCKED_BY_CLIENT"), "blocked");
    assert.equal(errorKind("ERR_BLOCKED_BY_RESPONSE"), "blocked");
    assert.equal(errorKind("ERR_BLOCKED_BY_ADMINISTRATOR"), "blocked");
  });

  it("handles the net:: prefix", () => {
    assert.equal(errorKind("net::ERR_INTERNET_DISCONNECTED"), "offline");
    assert.equal(errorKind("net::ERR_CERT_AUTHORITY_INVALID"), "certificate");
    assert.equal(errorKind("net::ERR_BLOCKED_BY_CLIENT"), "blocked");
  });

  it("is null for aborted navigations and unknown reasons", () => {
    assert.equal(errorKind("ERR_ABORTED"), null);
    assert.equal(errorKind("net::ERR_ABORTED"), null);
    assert.equal(errorKind("ERR_SOMETHING_ELSE"), null);
    assert.equal(errorKind(""), null);
  });
});

describe("errorPage", () => {
  it("offline offers retry and wifi", () => {
    const page = errorPage("offline", { host: "largo.rio", online: false });
    assert.equal(page.kind, "offline");
    assert.equal(page.icon, "globe");
    assert.equal(page.title.key, "browserErrors.offline.title");
    assert.deepEqual(page.title.values, { host: "largo.rio" });
    assert.equal(page.body.key, "browserErrors.offline.body");
    assert.deepEqual(page.actions.map((a) => [a.id, a.solid]), [["retry", true], ["wifi", false]]);
  });

  it("unreachable offers retry and back", () => {
    const page = errorPage("unreachable", { host: "example.com" });
    assert.deepEqual(page.actions.map((a) => [a.id, a.solid]), [["retry", true], ["back", false]]);
  });

  it("certificate offers back and details, never proceed", () => {
    const page = errorPage("certificate", { host: "example.com" });
    assert.deepEqual(page.actions.map((a) => [a.id, a.solid]), [["back", true], ["details", false]]);
    assert.equal(page.actions.some((a) => /proceed|continue/i.test(a.id)), false);
  });

  it("blocked offers back", () => {
    const page = errorPage("blocked", { host: "ads.example" });
    assert.deepEqual(page.actions.map((a) => [a.id, a.solid]), [["back", true]]);
  });
});

describe("detailsOf", () => {
  it("keeps the raw reason", () => {
    assert.equal(detailsOf("net::ERR_CERT_AUTHORITY_INVALID"), "net::ERR_CERT_AUTHORITY_INVALID");
    assert.equal(detailsOf("ERR_TIMED_OUT"), "ERR_TIMED_OUT");
  });
});
