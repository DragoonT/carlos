/**
 * @file The shared types that can be pointed at: each names a model, its label field and where it
 * belongs, and none collides with a name the page's structure gives.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { models } from "../index.ts";
import { STRUCTURE_TYPES, things } from "../things.ts";

describe("things", () => {
  it("is frozen", () => {
    assert.equal(Object.isFrozen(things), true);
  });

  it("names only models that exist", () => {
    for (const key of Object.keys(things)) assert.ok(key in models, `${key} is not a model`);
  });

  it("names a field of each model for its label", () => {
    for (const [key, thing] of Object.entries(things)) {
      const schema = models[key as keyof typeof models].schema;
      assert.equal(thing.label.startsWith("$"), false, `${key}.label is a directive`);
      assert.ok(Object.hasOwn(schema, thing.label), `${key}.label ${thing.label} is not a field`);
    }
  });

  it("has every partOf as a thing itself", () => {
    for (const [key, thing] of Object.entries(things)) {
      if (thing.partOf !== undefined) assert.ok(thing.partOf in things, `${key}.partOf ${thing.partOf} is not a thing`);
    }
  });

  it("takes no structure type's name", () => {
    for (const key of Object.keys(things)) assert.equal((STRUCTURE_TYPES as readonly string[]).includes(key), false, `${key} is a structure type`);
  });
});
