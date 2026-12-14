import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { RELAYED } from "../index.js";

describe("the client's relayed events", () => {
  it("are every event the carlOS API relays, so `on` hears each of them", () => {
    const current = JSON.parse(readFileSync(new URL("../../../docs/api/current.json", import.meta.url), "utf8"));
    const events = Array.isArray(current.events) ? current.events.map((entry) => (typeof entry === "string" ? entry : entry.name)) : Object.keys(current.events);
    assert.deepEqual([...RELAYED].sort(), [...events].sort());
  });
});
