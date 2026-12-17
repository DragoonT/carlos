import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEFAULT_SITE_AGENTS, siteAgentFor } from "../src/lib/identity.js";

describe("site agents", () => {
  it("uses the machine default unless a host or parent has a choice or built-in default", () => {
    assert.equal(siteAgentFor("m.youtube.com", {}, "mobile"), "mobile");
    assert.equal(siteAgentFor("www.example.com", {}, "desktop"), "desktop");
    assert.equal(siteAgentFor("web.whatsapp.com", {}, "mobile"), "desktop", "WhatsApp Web needs the desktop identity");
    assert.equal(siteAgentFor("web.whatsapp.com", { "web.whatsapp.com": "mobile" }, "desktop"), "mobile", "the person's choice wins");
    assert.equal(siteAgentFor("m.youtube.com", { "youtube.com": "desktop" }, "mobile"), "desktop", "a parent domain's choice applies");
    assert.equal(siteAgentFor("notwhatsapp.com", {}, "mobile"), "mobile");
    assert.equal(Object.keys(DEFAULT_SITE_AGENTS).includes("web.whatsapp.com"), true);
  });
});
