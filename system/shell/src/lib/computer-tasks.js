/**
 * @file The paired computer's tasks as Tasks draws them: lightcode's projects and tasks grouped by
 * project name, open tasks before done ones, dropped left out, states as short marks, due times in
 * the phone's local zone, and the section's sync line. Nothing here touches the page or the backend.
 */
import { t } from "@lightstart/i18n";
import { dateString, pad } from "./tasks.js";

/** @import { HostProject, HostTask } from "@carlos/ai" */

/**
 * @typedef {{
 *   id: string,
 *   project: string,
 *   title: string,
 *   state: HostTask["state"],
 *   done: boolean,
 *   mark: string,
 *   due: string,
 *   kind: string,
 *   link: string,
 * }} ComputerTask
 */

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   open: ComputerTask[],
 *   done: ComputerTask[],
 * }} ComputerProject
 */

/**
 * @param {string} key
 * @param {string} fallback
 * @param {Record<string, string>} [params]
 * @returns {string}
 */
const text = (key, fallback, params = {}) => {
  const value = t(key, params);
  if (value !== key) return value;
  let out = fallback;
  for (const [name, word] of Object.entries(params)) out = out.replaceAll("{" + name + "}", word);
  return out;
};

/**
 * A state's short mark, or "" for a plain task.
 * @param {HostTask["state"]} state
 * @returns {string}
 */
const markOf = (state) => {
  if (state === "doing") return text("tasks.computer.mark.doing", "Doing");
  if (state === "blocked") return text("tasks.computer.mark.blocked", "Blocked");
  if (state === "review") return text("tasks.computer.mark.review", "Review");
  return "";
};

/**
 * When a task is due, in the phone's local zone, as carlOS's own due labels write it, or "".
 * @param {number} due epoch milliseconds, 0 for none
 * @param {boolean} hasTime
 * @returns {string}
 */
export const dueLabel = (due, hasTime) => {
  if (!Number.isFinite(due) || due <= 0) return "";
  const date = new Date(due);
  const day = dateString(date);
  if (!hasTime) return day;
  return day + " \u00b7 " + pad(date.getHours()) + ":" + pad(date.getMinutes());
};

/**
 * Lightcode's projects and tasks as the section draws them: one group per project by name, its
 * open tasks then its done ones, dropped tasks left out, and a project with no task left out.
 * @param {HostProject[]} projects
 * @param {HostTask[]} tasks
 * @returns {ComputerProject[]}
 */
export const computerProjects = (projects, tasks) => {
  /** @type {Map<string, ComputerProject>} */
  const byName = new Map();
  /** @type {Map<string, HostProject>} */
  const byId = new Map();
  /**
   * @param {string} id
   * @param {string} name
   * @returns {ComputerProject}
   */
  const ensure = (id, name) => {
    const clean = name.trim().length > 0 ? name : id;
    let group = byName.get(clean);
    if (group === undefined) {
      group = { id, name: clean, open: [], done: [] };
      byName.set(clean, group);
    }
    return group;
  };
  for (const project of projects) {
    byId.set(project.id, project);
    ensure(project.id, project.name);
  }
  for (const task of tasks) {
    if (task.state === "dropped") continue;
    const project = byId.get(task.project);
    const group = ensure(task.project, project?.name ?? task.project);
    const item = {
      id: task.id,
      project: task.project,
      title: task.title,
      state: task.state,
      done: task.state === "done",
      mark: markOf(task.state),
      due: dueLabel(task.due, task.hasTime),
      kind: task.kind,
      link: task.link,
    };
    if (item.done) group.done.push(item);
    else group.open.push(item);
  }
  return [...byName.values()].filter((group) => group.open.length + group.done.length > 0);
};

/**
 * The section's sync line: "Synced <time>" after a good fetch, "Offline, last synced <time>" when
 * the last fetch failed, and nothing when nothing was ever synced.
 * @param {boolean} online
 * @param {number} syncedAt epoch milliseconds, 0 for never
 * @returns {string}
 */
export const computerStateLine = (online, syncedAt) => {
  if (!Number.isFinite(syncedAt) || syncedAt <= 0) return "";
  const date = new Date(syncedAt);
  const time = pad(date.getHours()) + ":" + pad(date.getMinutes());
  if (online) return text("tasks.computer.synced", "Synced {time}", { time });
  return text("tasks.computer.offline", "Offline, last synced {time}", { time });
};

/**
 * The host task's due and hasTime for a sheet's when chip and time field, in the phone's zone.
 * @param {"today" | "tomorrow" | "none"} when
 * @param {string} time
 * @param {Date} [now]
 * @returns {{ due?: number, hasTime?: boolean }}
 */
export const hostDue = (when, time, now = new Date()) => {
  if (when !== "today" && when !== "tomorrow") return {};
  const date = new Date(now.getTime());
  if (when === "tomorrow") date.setDate(date.getDate() + 1);
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (match !== null) {
    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      date.setHours(hours, minutes, 0, 0);
      return { due: date.getTime(), hasTime: true };
    }
  }
  date.setHours(0, 0, 0, 0);
  return { due: date.getTime(), hasTime: false };
};
