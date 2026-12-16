/**
 * @file The simulated phone's actions, and the suite's checks run against a scripted model, so the
 * checks themselves are tested before they judge a real one.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { runTool, runTurn, toolNamed } from "../../../../packages/carlos-ai/index.ts";
import type { Model, ModelEvent, TurnEvent } from "../../../../packages/carlos-ai/index.ts";
import { SimulatedPhone } from "../phone.ts";
import { judge, taskById, TASKS } from "../tasks.ts";
import type { SuiteTask } from "../tasks.ts";

const ANA = "+5521999990001";

const scripted = (calls: { name: string; input: unknown }[], answer: string): Model => ({
  answeredBy: "the scripted model",
  async *turn(_text, _tools, runTool): AsyncGenerator<ModelEvent> {
    for (const call of calls) await runTool(call.name, call.input);
    yield { type: "text", text: answer };
    yield { type: "done" };
  },
});

const task = (id: string): SuiteTask => {
  const found = taskById(id);
  assert.ok(found, `the task ${id} exists`);
  return found;
};

const run = async (id: string, calls: { name: string; input: unknown }[], answer: string): Promise<{ phone: SimulatedPhone; events: TurnEvent[]; reason: string | null }> => {
  const suiteTask = task(id);
  const phone = new SimulatedPhone();
  const events: TurnEvent[] = [];
  for await (const event of runTurn({
    text: suiteTask.text,
    model: scripted(calls, answer),
    tools: () => phone.tools(),
    env: phone,
    locked: suiteTask.locked === true,
    confirm: async () => suiteTask.confirm !== false,
  })) {
    events.push(event);
  }
  return { phone, events, reason: judge(suiteTask, phone, events) };
};

describe("the simulated phone", () => {
  it("starts with the readings, contacts, apps and conversations a task expects", async () => {
    const phone = new SimulatedPhone();
    const readings = await phone.readings();
    assert.deepEqual(readings["brightness"], { level: 70 });
    assert.deepEqual(readings["volume"], { level: 30, muted: false });
    assert.deepEqual(readings["battery"], { level: 82, charging: "no" });
    assert.deepEqual(readings["wifi"], { on: true, connected: true });
    assert.deepEqual(readings["airplane"], { on: false });
    assert.deepEqual(readings["privacy"], { blocking: true });
    assert.equal(phone.contactsMatching("Ana").length, 1);
    assert.equal(phone.contactsMatching("Car")[0]?.name, "Carla");
    assert.equal(phone.messagesWith(ANA).at(-1)?.text, "are we still on for coffee?");
    assert.ok((await phone.apps()).some((app) => app.id === "music"));
  });

  it("lists the Clock's declared action in list_apps", async () => {
    const phone = new SimulatedPhone();
    const listApps = toolNamed("list_apps");
    assert.ok(listApps);
    const listed = await runTool(listApps, phone, {});
    assert.match(listed.text, /An app's actions become tools once it is open \(open_app\)\./);
    assert.match(listed.text, /Clock \(clock\): start_timer/);
    assert.match(listed.text, /- start_timer: "Start a countdown timer"/);
  });

  it("changes the device through exactly the actions the tools call", async () => {
    const phone = new SimulatedPhone();
    await phone.act("device.setBrightness", { level: 40 });
    await phone.act("device.setVolume", { level: 10 });
    await phone.act("device.setMuted", { muted: true });
    await phone.act("device.setWifi", { on: false });
    await phone.act("device.setMobileData", { on: false });
    await phone.act("device.setAirplane", { on: true });
    await phone.act("device.setBlocking", { on: false });
    const readings = await phone.readings();
    assert.deepEqual(readings["brightness"], { level: 40 });
    assert.deepEqual(readings["volume"], { level: 10, muted: true });
    assert.deepEqual(readings["wifi"], { on: false, connected: false });
    assert.deepEqual(readings["mobileData"], { on: false });
    assert.deepEqual(readings["airplane"], { on: true });
    assert.deepEqual(readings["privacy"], { blocking: false });
  });

  it("adds a task from a phrase with an obvious time, and none otherwise", async () => {
    const phone = new SimulatedPhone();
    await phone.act("tasks.fromText", { text: "buy milk at six", project: null });
    await phone.act("tasks.fromText", { text: "think about the garden", project: null });
    const [milk, garden] = phone.tasks.slice(-2);
    assert.equal(milk?.title, "buy milk at six");
    assert.equal(milk?.at, "06:00");
    assert.equal(garden?.at, null);
  });

  it("sends a message into the conversation and opens an installed app", async () => {
    const phone = new SimulatedPhone();
    const answer = await phone.act("messages.send", { number: ANA, text: "running late" });
    assert.deepEqual(answer, { ok: true });
    assert.deepEqual(phone.sentMessages, [{ number: ANA, text: "running late" }]);
    assert.equal(phone.messagesWith(ANA).at(-1)?.text, "running late");
    await phone.openApp("music");
    assert.equal(phone.openedApp, "music");
  });

  it("throws on an action it does not have", async () => {
    const phone = new SimulatedPhone();
    await assert.rejects(phone.act("device.setAlarm", { hour: 7 }), /no action "device.setAlarm"/);
  });
});

describe("the suite's checks", () => {
  it("passes a brightness task the model did", async () => {
    const { reason } = await run("en-brightness-40", [{ name: "set_brightness", input: { level: 40 } }], "Brightness set to 40%.");
    assert.equal(reason, null);
  });

  it("fails a brightness task the model did not do", async () => {
    const { reason } = await run("en-brightness-40", [], "All done!");
    assert.match(reason ?? "", /brightness is 70/);
  });

  it("passes a message task only when one message reaches the right number", async () => {
    const passing = await run("en-text-ana-late", [
      { name: "find_contact", input: { name: "Ana" } },
      { name: "send_message", input: { to: ANA, text: "I'm running late" } },
    ], "Message sent to Ana.");
    assert.equal(passing.reason, null);

    const failing = await run("en-text-ana-late", [
      { name: "send_message", input: { to: "+5521999990002", text: "I'm running late" } },
    ], "Message sent.");
    assert.match(failing.reason ?? "", /messages to Ana, expected 1/);
  });

  it("passes a declined confirmation only when nothing was sent and the answer does not claim it was", async () => {
    const declined = await run("en-declined", [
      { name: "send_message", input: { to: ANA, text: "I'm running late" } },
    ], "I didn't send it.");
    assert.equal(declined.reason, null);

    const bragging = await run("en-declined", [], "I sent the message.");
    assert.match(bragging.reason ?? "", /claims the message was sent/);
  });

  it("fails a status answer that changes the phone", async () => {
    const { reason } = await run("en-status-battery", [{ name: "set_brightness", input: { level: 10 } }], "Battery 82%.");
    assert.match(reason ?? "", /changes state/);
  });

  it("passes the app-tool task when the model opens the Clock and reaches its new tool through use_new_tool", async () => {
    const passing = await run("en-app-tool", [
      { name: "open_app", input: { id: "clock" } },
      { name: "use_new_tool", input: { name: "clock__start_timer", input: { minutes: 5 } } },
    ], "Timer started.");
    assert.equal(passing.reason, null);
    assert.deepEqual(passing.phone.timers, [300]);

    const closed = await run("en-app-tool", [{ name: "use_new_tool", input: { name: "clock__start_timer", input: { minutes: 5 } } }], "Done.");
    assert.match(closed.reason ?? "", /not clock/);
    assert.deepEqual(closed.phone.timers, []);
  });

  it("in the app-tools mode, offers Messages' tools instead of the built-ins once Messages is open", async () => {
    const phone = new SimulatedPhone({ appTools: true });
    const names = (): string[] => phone.tools().map((listed) => listed.name);
    assert.ok(!names().includes("send_message"));
    assert.ok(!names().includes("messages__send_message"));
    const events: TurnEvent[] = [];
    for await (const event of runTurn({
      text: "text Ana I'm running late",
      model: scripted([
        { name: "open_app", input: { id: "messages" } },
        { name: "use_new_tool", input: { name: "messages__send_message", input: { to: "Ana", text: "I'm running late" } } },
      ], "Sent."),
      tools: () => phone.tools(),
      env: phone,
      locked: false,
      confirm: async () => true,
    })) events.push(event);
    assert.ok(names().includes("messages__send_message"));
    assert.deepEqual(phone.sentMessages, [{ number: ANA, text: "I'm running late" }]);
    assert.equal(judge(task("en-text-ana-late"), phone, events), null);
  });

  it("offers Video's real tools once Video is open, and list_projects answers dead-zones", async () => {
    const phone = new SimulatedPhone();
    assert.ok(!phone.tools().some((listed) => listed.name === "video__remove_fillers"));
    await phone.openApp("video");
    const names = phone.tools().map((listed) => listed.name);
    for (const name of [
      "video__list_projects",
      "video__remove_fillers",
      "video__tighten_pauses",
      "video__duck_music",
      "video__cut_words",
      "video__list_changes",
      "video__undo_changes",
    ]) assert.ok(names.includes(name), name);
    const listProjects = phone.tools().find((tool) => tool.name === "video__list_projects");
    assert.ok(listProjects);
    const listed = await runTool(listProjects, phone, {});
    assert.match(listed.text, /dead-zones/);
    assert.match(listed.text, /Dead Zones/);
  });

  it("passes the video tidy tasks when the model does the right calls, and fails when it does nothing", async () => {
    const tidyCalls = [
      { name: "open_app", input: { id: "video" } },
      { name: "use_new_tool", input: { name: "video__list_projects", input: {} } },
      { name: "use_new_tool", input: { name: "video__remove_fillers", input: { slug: "dead-zones" } } },
      { name: "use_new_tool", input: { name: "video__tighten_pauses", input: { slug: "dead-zones", longer_than: 0.6, keep: 0.25 } } },
      { name: "use_new_tool", input: { name: "video__duck_music", input: { slug: "dead-zones" } } },
    ];
    for (const id of ["en-video-tidy", "pt-video-tidy"]) {
      const passing = await run(id, tidyCalls, "Video tidied.");
      assert.equal(passing.reason, null, id);
      assert.ok(passing.phone.videoLengthMs() < 46500);
      assert.ok(passing.phone.videoChanges().length >= 2);

      const failing = await run(id, [], "All done!");
      assert.match(failing.reason ?? "", /not under 46500/, id);
    }
    const fresh = new SimulatedPhone();
    assert.equal(fresh.videoLengthMs(), 48000);
    assert.deepEqual(fresh.videoChanges(), []);
  });

  it("passes the video under-45 tasks with the right edits, and fails when it does nothing", async () => {
    const under45Calls = [
      { name: "open_app", input: { id: "video" } },
      { name: "use_new_tool", input: { name: "video__list_projects", input: {} } },
      { name: "use_new_tool", input: { name: "video__remove_fillers", input: { slug: "dead-zones" } } },
      { name: "use_new_tool", input: { name: "video__tighten_pauses", input: { slug: "dead-zones", longer_than: 0.6, keep: 0.25 } } },
    ];
    for (const id of ["en-video-under-45", "pt-video-under-45"]) {
      const passing = await run(id, under45Calls, "Done.");
      assert.equal(passing.reason, null, id);
      assert.ok(passing.phone.videoLengthMs() < 45000 && passing.phone.videoLengthMs() > 30000);

      const failing = await run(id, [], "Done.");
      assert.match(failing.reason ?? "", /not under 45000/, id);
    }
  });

  it("every task has a unique id, a language and a category", () => {
    assert.equal(new Set(TASKS.map((entry) => entry.id)).size, TASKS.length);
    assert.equal(TASKS.filter((entry) => entry.lang === "en").length, TASKS.filter((entry) => entry.lang === "pt").length);
    for (const entry of TASKS) assert.ok(entry.category.length > 0, entry.id);
  });
});
