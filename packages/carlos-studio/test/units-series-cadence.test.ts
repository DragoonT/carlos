// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { dateKey, describeCadence, leadStart, nextRun, runsBetween } from "../units/series/lib/cadence.js";

const RIO = "America/Sao_Paulo";

const main = (): void => {
  const weekly = { every: /** @type {const} */ ("week"), weekday: 5, time: "16:00", tz: RIO, day: 1, anchor: "" };
  eq("weekly runs on the weekday at the wall-clock time 1", nextRun(weekly, "2026-09-26T12:00:00.000Z") ?? "", "2026-10-02T19:00:00.000Z");
  eq("weekly runs on the weekday at the wall-clock time 2", nextRun(weekly, "2026-10-02T18:59:00.000Z") ?? "", "2026-10-02T19:00:00.000Z");
  eq("weekly runs on the weekday at the wall-clock time 3", nextRun(weekly, "2026-10-02T19:00:00.000Z") ?? "", "2026-10-09T19:00:00.000Z");

  const biweekly = { every: /** @type {const} */ ("2-weeks"), weekday: 1, time: "18:00", tz: RIO, anchor: "2026-09-14", day: 1 };
  eq("every other week 1", nextRun(biweekly, "2026-09-15T00:00:00.000Z") ?? "", "2026-09-28T21:00:00.000Z");
  eq("every other week 2", nextRun(biweekly, "2026-09-28T21:00:00.000Z") ?? "", "2026-10-12T21:00:00.000Z");
  eq("every other week window", JSON.stringify(runsBetween(biweekly, "2026-09-01T00:00:00.000Z", "2026-10-20T00:00:00.000Z")), JSON.stringify(["2026-09-14T21:00:00.000Z", "2026-09-28T21:00:00.000Z", "2026-10-12T21:00:00.000Z"]));

  const anchored = { every: /** @type {const} */ ("2-weeks"), weekday: 3, time: "09:00", tz: "UTC", anchor: "2026-09-14", day: 1 };
  eq("every other starts on the first weekday on or after the anchor 1", nextRun(anchored, "2026-09-01T00:00:00.000Z") ?? "", "2026-09-16T09:00:00.000Z");
  eq("every other starts on the first weekday on or after the anchor 2", nextRun(anchored, "2026-09-16T09:00:00.000Z") ?? "", "2026-09-30T09:00:00.000Z");

  const first = { every: /** @type {const} */ ("month"), day: 1, time: "10:00", tz: "UTC", weekday: 5, anchor: "" };
  eq("monthly on a day", nextRun(first, "2026-09-26T00:00:00.000Z") ?? "", "2026-10-01T10:00:00.000Z");
  const late = { every: /** @type {const} */ ("month"), day: 31, time: "10:00", tz: "UTC", weekday: 5, anchor: "" };
  eq("monthly clamps to the month", nextRun(late, "2027-02-01T00:00:00.000Z") ?? "", "2027-02-28T10:00:00.000Z");
  const last = { every: /** @type {const} */ ("month"), day: "last", time: "10:00", tz: "UTC", weekday: 5, anchor: "" };
  eq("monthly last-day window", JSON.stringify(runsBetween(last, "2026-11-01T00:00:00.000Z", "2027-03-01T00:00:00.000Z")), JSON.stringify(["2026-11-30T10:00:00.000Z", "2026-12-31T10:00:00.000Z", "2027-01-31T10:00:00.000Z", "2027-02-28T10:00:00.000Z"]));
  eq("monthly last-day next", nextRun(last, "2026-12-31T10:00:00.000Z") ?? "", "2027-01-31T10:00:00.000Z");

  const after = { every: /** @type {const} */ ("after-event"), day: 1, time: "", tz: "UTC", weekday: 5, anchor: "" };
  eq("after each event leaves the run to the source", nextRun(after, "2026-09-26T00:00:00.000Z") ?? "null", "null");
  eq("after each event has no window", JSON.stringify(runsBetween(after, "2026-09-26T00:00:00.000Z", "2027-09-26T00:00:00.000Z")), "[]");

  const utc = { every: /** @type {const} */ ("week"), weekday: 5, time: "16:00", tz: "UTC", day: 1, anchor: "" };
  eq("windows include the start and exclude the end", JSON.stringify(runsBetween(utc, "2026-10-02T16:00:00.000Z", "2026-10-16T16:00:00.000Z")), JSON.stringify(["2026-10-02T16:00:00.000Z", "2026-10-09T16:00:00.000Z"]));
  eq("an empty window", JSON.stringify(runsBetween(utc, "2026-10-03T00:00:00.000Z", "2026-10-09T00:00:00.000Z")), "[]");

  eq("lead time", leadStart("2026-10-02T19:00:00.000Z", 20), "2026-10-01T23:00:00.000Z");
  eq("no lead time", leadStart("2026-10-02T19:00:00.000Z", 0), "2026-10-02T19:00:00.000Z");

  eq("cadence in words 1", describeCadence({ every: "week", weekday: 5, time: "16:00", day: 1, tz: "UTC", anchor: "" }), "Every Friday 16:00");
  eq("cadence in words 2", describeCadence({ every: "2-weeks", weekday: 1, time: "18:00", day: 1, tz: "UTC", anchor: "" }), "Every other Monday 18:00");
  eq("cadence in words 3", describeCadence({ every: "month", day: 1, weekday: 5, time: "", tz: "UTC", anchor: "" }), "Monthly on the 1st");
  eq("cadence in words 4", describeCadence({ every: "month", day: 22, weekday: 5, time: "", tz: "UTC", anchor: "" }), "Monthly on the 22nd");
  eq("cadence in words 5", describeCadence({ every: "month", day: 13, weekday: 5, time: "", tz: "UTC", anchor: "" }), "Monthly on the 13th");
  eq("cadence in words 6", describeCadence({ every: "month", day: "last", weekday: 5, time: "", tz: "UTC", anchor: "" }), "Monthly on the last day");
  eq("cadence in words 7", describeCadence({ every: "after-event", day: 1, weekday: 5, time: "", tz: "UTC", anchor: "" }), "After each event");

  eq("a run keyed by the day in the timezone 1", dateKey("2026-10-03T01:00:00.000Z", RIO), "2026-10-02");
  eq("a run keyed by the day in the timezone 2", dateKey("2026-10-03T01:00:00.000Z", "UTC"), "2026-10-03");
};

main();
done();
