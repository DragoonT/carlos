/**
 * @file The Tasks app's data: local dates, the colours and lock words the sheets offer, weekdays
 * as words, and the counts and next task of a project. Nothing here touches the page or the backend.
 */

/** @import { Project, Task, TodayItem } from "../../../backend/contract.ts" */
/** @import { Contributed } from "../models/contributed.js" */

import { t } from "@lightstart/i18n";
import { weekdayShort } from "./locale.js";

export const COLORS = Object.freeze(["#4f46e5", "#0f766e", "#c2410c", "#475569", "#be185d", "#0369a1", "#4d7c0f", "#7c3aed"]);

/**
 * A key's text, or the English fallback when the page has no dictionary.
 * @param {string} key
 * @param {string} fallback
 * @returns {string}
 */
const text = (key, fallback) => {
  const value = t(key);
  return value === key ? fallback : value;
};

/**
 * @param {number} value
 * @returns {string}
 */
export const pad = (value) => String(value).padStart(2, "0");

/**
 * A local date as "YYYY-MM-DD".
 * @param {Date} date
 * @returns {string}
 */
export const dateString = (date) => String(date.getFullYear()) + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());

/**
 * Today's local date.
 * @param {Date} [now]
 * @returns {string}
 */
export const todayString = (now = new Date()) => dateString(now);

/**
 * Tomorrow's local date.
 * @param {Date} [now]
 * @returns {string}
 */
export const tomorrowString = (now = new Date()) => {
  const date = new Date(now.getTime());
  date.setDate(date.getDate() + 1);
  return dateString(date);
};

/**
 * The weekdays a duty is due, as words.
 * @param {number[] | null | undefined} days
 * @returns {string}
 */
export const daysWords = (days) => {
  const list = Array.isArray(days) ? [...new Set(days)].sort((left, right) => left - right) : [];
  if (list.length === 7) return text("tasks.days.every", "every day");
  if (list.length === 5 && list.every((day, index) => day === index + 1)) return text("tasks.days.weekdays", "weekdays");
  return list.filter((day) => day >= 0 && day <= 6).map((day) => weekdayShort(day)).filter((word) => word.length > 0).join(", ");
};

/**
 * A time as shown, or null when it has none.
 * @param {string | null | undefined} time
 * @returns {string | null}
 */
export const timeOf = (time) => (typeof time === "string" ? time : null);

/**
 * A project's tasks.
 * @param {Task[]} tasks
 * @param {string} id
 * @returns {Task[]}
 */
export const tasksOf = (tasks, id) => tasks.filter((task) => task.project === id);

/**
 * How many of a project's tasks are still open.
 * @param {Task[]} tasks
 * @param {string} id
 * @returns {number}
 */
export const openCount = (tasks, id) => tasks.filter((task) => task.project === id && !task.done).length;

/**
 * The next open task's title in a project, or "".
 * @param {Task[]} tasks
 * @param {string} id
 * @returns {string}
 */
export const nextOf = (tasks, id) => {
  const task = tasks.find((entry) => entry.project === id && !entry.done);
  return task === undefined ? "" : task.title;
};

/**
 * A project as the app and Start's tile read it.
 * @param {Project} project
 * @param {Task[]} tasks
 * @returns {{ id: string, name: string, color: string, lock: Project["lock"], open: number, openCount: number }}
 */
export const projectSummary = (project, tasks) => {
  const open = openCount(tasks, project.id);
  return {
    id: project.id,
    name: project.name,
    color: project.color,
    lock: project.lock,
    open,
    openCount: open,
  };
};

/**
 * The items of Today that are done, or still open.
 * @param {TodayItem[]} items
 * @param {boolean} done
 * @returns {TodayItem[]}
 */
export const itemsDone = (items, done) => items.filter((item) => item.done === done);

/**
 * An app's contributed tasks, grouped by app in the order the apps first appear.
 * @param {Contributed[]} rows
 * @param {(app: string) => string} nameOf
 * @param {(app: string) => string} colorOf
 * @returns {Array<{ app: string, name: string, color: string, tasks: Contributed[] }>}
 */
export const contributedGroups = (rows, nameOf, colorOf) => {
  /** @type {Map<string, { app: string, name: string, color: string, tasks: Contributed[] }>} */
  const groups = new Map();
  for (const row of rows) {
    if (row.done) continue;
    const group = groups.get(row.app);
    if (group === undefined) groups.set(row.app, { app: row.app, name: nameOf(row.app), color: colorOf(row.app), tasks: [row] });
    else group.tasks.push(row);
  }
  return [...groups.values()];
};

/**
 * When a contributed task is due, as words, or "" when it has no day.
 * @param {string | null | undefined} due
 * @returns {string}
 */
export const contributedWhen = (due) => {
  if (typeof due !== "string") return "";
  const day = due.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return "";
  const time = /T(\d{2}:\d{2})/.exec(due);
  return time === null ? day : day + " \u00b7 " + time[1];
};
