import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MODEL_CAPS, capabilityRefusal, capsOf, eventAllowed, filterRows, fitnessModel, planOf, restrictRemove, rowOwned, rowTime, stampWrite, usesModels } from "../src/lib/host-rows.js";

/** @param {string} id @param {string} name @param {unknown} payload @returns {Record<string, unknown>} */
const request = (id, name, payload) => ({ kind: "request", id, name, payload });

/** @param {string} action @param {string} model @returns {Record<string, unknown>} */
const command = (action, model) => request("r1", "model", { action, model, payload: {} });

describe("the rows an app in a frame may see", () => {
  it("serves a model its capabilities name", () => {
    assert.deepEqual(capsOf("photo"), { read: "photos:read", write: "photos:write" });
    assert.deepEqual(capsOf("album"), { read: "music:read", write: "" });
    assert.deepEqual(capsOf("track"), { read: "music:read", write: "" });
    assert.deepEqual(capsOf("person"), { read: "people:all", write: "" });
    assert.deepEqual(capsOf("record"), { read: "people:all", write: "" });
    assert.deepEqual(capsOf("link"), { read: "people:all", write: "" });
    assert.deepEqual(capsOf("call"), { read: "calls:all", write: "" });
    assert.deepEqual(capsOf("conversation"), { read: "messages:all", write: "" });
    assert.deepEqual(capsOf("message"), { read: "messages:all", write: "" });
    assert.equal(capsOf("contact"), null);
    assert.equal(usesModels(["photos:read"]), true);
    assert.equal(usesModels(["photos:write"]), true);
    assert.equal(usesModels(["music:read"]), true);
    assert.equal(usesModels(["people:all"]), true);
    assert.equal(usesModels(["calls:all"]), true);
    assert.equal(usesModels(["messages:all"]), true);
    assert.equal(usesModels(["fitness:read"]), true);
    assert.equal(usesModels(["fitness:write"]), true);
    assert.equal(usesModels(["notifications"]), false);
    assert.deepEqual(Object.keys(MODEL_CAPS), ["photo", "album", "track", "person", "record", "link", "call", "conversation", "message", "workout", "route", "day", "pulse", "count"]);
    assert.deepEqual(capsOf("workout"), { read: "fitness:read", write: "fitness:write" });
    assert.deepEqual(capsOf("day"), { read: "fitness:read", write: "" });
  });

  it("allows a read the app may make, and opens the shell's stores without naming a model", () => {
    assert.deepEqual(planOf(command("MODEL:QUERY", "photo")), {
      action: "forward",
      name: "model",
      payload: { action: "MODEL:QUERY", model: "photo", payload: {} },
      model: "photo",
      capability: "photos:read",
    });
    assert.deepEqual(planOf(command("MODEL:ADD", "photo")), {
      action: "forward",
      name: "model",
      payload: { action: "MODEL:ADD", model: "photo", payload: {} },
      model: "photo",
      capability: "photos:write",
    });
    assert.deepEqual(planOf(request("r1", "open", { memoryOnly: false })), { action: "open" });
    assert.deepEqual(planOf(request("r1", "store.close", {})), { action: "close" });
  });

  it("gives no related rows: a query asking for includes is refused", () => {
    const asking = request("r1", "model", { action: "MODEL:QUERY", model: "photo", payload: { options: { includes: ["album"] } } });
    assert.deepEqual(planOf(asking), { error: "carlOS gives an app no related rows (includes)" });
    const none = request("r1", "model", { action: "MODEL:QUERY", model: "photo", payload: { options: { includes: [] } } });
    const plan = planOf(none);
    assert.equal("action" in plan ? plan.action : null, "forward");
  });

  it("refuses a write without the write capability", () => {
    const plan = planOf(command("MODEL:EDIT", "photo"));
    assert.equal(capabilityRefusal(plan, ["photos:read"]), "the app has not been given photos:write");
    assert.equal(capabilityRefusal(plan, ["photos:read", "photos:write"]), null);
  });

  it("serves the library's rows read-only and refuses a write to a track", () => {    assert.deepEqual(planOf(command("MODEL:QUERY", "track")), {
      action: "forward",
      name: "model",
      payload: { action: "MODEL:QUERY", model: "track", payload: {} },
      model: "track",
      capability: "music:read",
    });
    assert.deepEqual(planOf(command("MODEL:EDIT", "track")), { error: "carlOS does not give an app to change the track rows" });
    assert.deepEqual(planOf(command("MODEL:ADD", "album")), { error: "carlOS does not give an app to change the album rows" });
    assert.deepEqual(planOf(request("r1", "store.addMany", { model: "track", rows: [] })), { error: "carlOS does not give an app to change the track rows" });
  });

  it("serves people, calls and messages read-only, and refuses a write", () => {
    for (const [model, capability] of [
      ["person", "people:all"],
      ["record", "people:all"],
      ["link", "people:all"],
      ["call", "calls:all"],
      ["conversation", "messages:all"],
      ["message", "messages:all"],
    ]) {
      const plan = planOf(command("MODEL:QUERY", model));
      assert.equal("action" in plan ? plan.action : null, "forward", model);
      assert.equal("capability" in plan ? plan.capability : null, capability, model);
      assert.deepEqual(planOf(command("MODEL:EDIT", model)), { error: "carlOS does not give an app to change the " + model + " rows" }, model);
    }
    const plan = planOf(command("MODEL:QUERY", "person"));
    assert.equal(capabilityRefusal(plan, ["people:read"]), "the app has not been given people:all");
    assert.equal(capabilityRefusal(plan, ["people:all"]), null);
    assert.equal(eventAllowed("person", ["people:all"]), true);
    assert.equal(eventAllowed("person", ["people:read"]), false);
  });

  it("refuses a model that is not in the table, and a call it does not answer", () => {
    assert.deepEqual(planOf(command("MODEL:QUERY", "contact")), { error: "carlOS does not give an app the contact rows" });
    assert.deepEqual(planOf(command("MODEL:EXPLODE", "photo")), { error: "the store channel does not answer MODEL:EXPLODE" });
    assert.deepEqual(planOf(request("r1", "store.drop", {})), { error: "the store channel does not answer store.drop" });
    assert.deepEqual(planOf({ kind: "event", event: "modelChanged" }), { error: "the store channel answers requests only" });
  });

  it("serves the fitness record's rows, reads only the granted kinds and since, and keeps day write-free", () => {
    for (const model of ["workout", "route", "day", "pulse", "count"]) assert.equal(fitnessModel(model), model, model);
    assert.equal(fitnessModel("photo"), null);
    const readPlan = planOf(command("MODEL:QUERY", "workout"));
    const writePlan = planOf(command("MODEL:ADD", "workout"));
    assert.equal("capability" in readPlan ? readPlan.capability : null, "fitness:read");
    assert.equal("capability" in writePlan ? writePlan.capability : null, "fitness:write");
    assert.deepEqual(planOf(command("MODEL:ADD", "day")), { error: "carlOS does not give an app to change the day rows" });

    const rows = [
      { id: "w1", app: "fitness", start: 100 },
      { id: "w2", app: "runs", start: 500 },
    ];
    assert.equal(rowTime("workout", rows[0]), 100);
    assert.equal(rowTime("pulse", { at: 42 }), 42);
    assert.equal(rowTime("route", { points: [[7, 1, 2, 3]] }), 7);
    assert.equal(rowTime("day", { date: "2026-01-02" }), Date.parse("2026-01-02T00:00:00Z"));
    /** @param {unknown} value @returns {{ rows: Array<Record<string, unknown>> }} */
    const page = (value) => /** @type {{ rows: Array<Record<string, unknown>> }} */ (value);
    assert.deepEqual(page(filterRows("workout", { rows, total: 2 }, { kinds: ["workout"], since: 0 })).rows.map((row) => row["id"]), ["w1", "w2"]);
    assert.deepEqual(page(filterRows("workout", { rows, total: 2 }, { kinds: [], since: 0 })).rows, []);
    assert.deepEqual(page(filterRows("workout", { rows, total: 2 }, { kinds: ["workout"], since: 200 })).rows.map((row) => row["id"]), ["w2"]);
    const routePage = page(filterRows("route", { rows: [{ id: "r1", app: "fitness", points: [[1, 0, 0, 0], [9, 1, 1, 1]] }], total: 1 }, { kinds: ["route"], since: 5 }));
    assert.deepEqual(routePage.rows[0]?.["points"], [[9, 1, 1, 1]]);
  });

  it("stamps a write with its app and keeps an app to its own rows", () => {
    assert.equal(rowOwned({ app: "fitness" }, "fitness"), true);
    assert.equal(rowOwned({ app: "runs" }, "fitness"), false);
    assert.equal(rowOwned(null, "fitness"), false);
    assert.deepEqual(stampWrite("workout", "MODEL:ADD", { row: { id: "w1" } }, "fitness"), { value: { row: { id: "w1", app: "fitness" } } });
    assert.deepEqual(stampWrite("count", "MODEL:ADD_MANY", { rows: [{ id: "c1" }, { id: "c2" }] }, "fitness"), { value: { rows: [{ id: "c1", app: "fitness" }, { id: "c2", app: "fitness" }] } });
    assert.deepEqual(stampWrite("workout", "MODEL:EDIT", { id: "w1", patch: { title: "Run" } }, "fitness"), { value: { id: "w1", patch: { title: "Run", app: "fitness" } } });
    assert.deepEqual(stampWrite("day", "MODEL:ADD", { row: {} }, "fitness"), { error: "an app may not write the day rows" });
    assert.deepEqual(restrictRemove({ where: { app: "runs" } }, "fitness"), { value: { where: { app: "fitness" } } });
  });

  it("relays a model's changes only to an app that may read it", () => {
    assert.equal(eventAllowed("photo", ["photos:read"]), true);
    assert.equal(eventAllowed("photo", ["photos:write"]), false);
    assert.equal(eventAllowed("photo", []), false);
    assert.equal(eventAllowed("track", ["music:read"]), true);
    assert.equal(eventAllowed("album", []), false);
    assert.equal(eventAllowed("contact", ["contacts:read"]), false);
  });
});
