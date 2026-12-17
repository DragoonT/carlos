import assert from "node:assert/strict";
import test from "node:test";
import { computerProjects, computerStateLine, dueLabel, hostDue } from "../src/lib/computer-tasks.js";

/** @typedef {import("@carlos/ai").HostProject} HostProject */
/** @typedef {import("@carlos/ai").HostTask} HostTask */

/**
 * @param {Partial<HostTask>} patch
 * @returns {HostTask}
 */
const task = (patch) => ({
  id: "t1",
  project: "p1",
  title: "Task",
  state: "todo",
  due: 0,
  hasTime: false,
  kind: "",
  link: "",
  note: "",
  source: "",
  createdMs: 0,
  updatedMs: 0,
  ...patch,
});

/** @type {HostProject[]} */
const projects = [
  { id: "p1", name: "Work", open: 2, done: 1 },
  { id: "p2", name: "Home", open: 1, done: 0 },
];

test("projects group by name with open tasks before done ones and dropped left out", () => {
  const rows = [
    task({ id: "a", project: "p1", title: "Open one" }),
    task({ id: "b", project: "p1", title: "Done one", state: "done" }),
    task({ id: "c", project: "p1", title: "Open two", state: "doing" }),
    task({ id: "d", project: "p1", title: "Dropped", state: "dropped" }),
    task({ id: "e", project: "p2", title: "Review one", state: "review" }),
  ];
  const groups = computerProjects(projects, rows);
  assert.deepEqual(groups.map((group) => group.name), ["Work", "Home"]);
  assert.deepEqual(groups[0].open.map((row) => row.id), ["a", "c"]);
  assert.deepEqual(groups[0].done.map((row) => row.id), ["b"]);
  assert.deepEqual(groups[1].open.map((row) => row.id), ["e"]);
  assert.deepEqual(groups[1].done, []);
  assert.equal(groups.flatMap((group) => [...group.open, ...group.done]).some((row) => row.id === "d"), false);
});

test("a project with no task, or only dropped ones, has no group", () => {
  const groups = computerProjects(projects, [task({ id: "a", project: "p1" }), task({ id: "b", project: "p2", state: "dropped" })]);
  assert.deepEqual(groups.map((group) => group.name), ["Work"]);
});

test("states become short marks and the kind is kept as its label", () => {
  const rows = [
    task({ id: "a", state: "todo" }),
    task({ id: "b", state: "doing" }),
    task({ id: "c", state: "blocked" }),
    task({ id: "d", state: "review" }),
    task({ id: "e", state: "done", kind: "bug" }),
  ];
  const groups = computerProjects(projects, rows);
  const all = [...groups[0].open, ...groups[0].done];
  assert.deepEqual(all.map((row) => row.mark), ["", "Doing", "Blocked", "Review", ""]);
  assert.equal(all.find((row) => row.id === "e")?.kind, "bug");
  assert.equal(all.find((row) => row.id === "e")?.done, true);
});

test("due is the phone's local date, and its time only when it has one", () => {
  const due = new Date(2026, 11, 14, 15, 30).getTime();
  assert.equal(dueLabel(due, true), "2026-12-14 \u00b7 15:30");
  assert.equal(dueLabel(due, false), "2026-12-14");
  assert.equal(dueLabel(0, true), "");
  const groups = computerProjects(projects, [task({ due, hasTime: true })]);
  assert.equal(groups[0].open[0]?.due, "2026-12-14 \u00b7 15:30");
});

test("the state line says synced, offline with the last time, or nothing", () => {
  const synced = new Date(2026, 0, 1, 10, 42).getTime();
  assert.equal(computerStateLine(true, synced), "Synced 10:42");
  assert.equal(computerStateLine(false, synced), "Offline, last synced 10:42");
  assert.equal(computerStateLine(true, 0), "");
  assert.equal(computerStateLine(false, 0), "");
});

test("a sheet's when and time become a host due in the phone's zone", () => {
  const now = new Date(2026, 11, 14, 12, 0);
  const timed = hostDue("today", "09:05", now);
  assert.equal(timed.hasTime, true);
  assert.equal(timed.due, new Date(2026, 11, 14, 9, 5, 0, 0).getTime());
  const tomorrow = hostDue("tomorrow", "", now);
  assert.equal(tomorrow.hasTime, false);
  assert.equal(tomorrow.due, new Date(2026, 11, 15, 0, 0, 0, 0).getTime());
  assert.deepEqual(hostDue("none", "09:05", now), {});
});
