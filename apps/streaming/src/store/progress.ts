/**
 * @file Where each film was left, kept in the `watched` model under one row per film,
 * keyed `providerId:filmId`. The continue-watching list is the started, unfinished films, most
 * recently updated first.
 */
import { carryOver } from "@carlos/host/carry-over";
import type { ModelRow } from "@lightstart/light/model";
import watched from "../models/watched.ts";

export const FINISH_MARGIN = 10;
export const START_MARGIN = 0;

/** One saved position. */
export interface ProgressEntry {
  key: string;
  providerId: string;
  filmId: string;
  title: string;
  poster: string;
  position: number;
  duration: number;
  part: number;
  updated: number;
}

/** What a caller gives to save a position; only the film and position are required. */
export interface ProgressInput {
  providerId: string;
  filmId: string;
  position: number;
  title?: string;
  poster?: string;
  duration?: number;
  part?: number;
  updated?: number;
}

/** The storage operations over the progress store. */
export interface ProgressStore {
  save(input: ProgressInput): Promise<ProgressEntry>;
  get(providerId: string, filmId: string): Promise<ProgressEntry | null>;
  clear(providerId: string, filmId: string): Promise<void>;
  list(): Promise<ProgressEntry[]>;
  continueWatching(): Promise<ProgressEntry[]>;
  clearAll(): Promise<void>;
}

/** The key of one film's saved position. */
export const progressKey = (providerId: string, filmId: string): string => providerId + ":" + filmId;

/** Alias for progressKey. */
export const keyOf = progressKey;

/** @param {unknown} value @returns {number | null} */
const finiteNumber = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

/**
 * Clean a saved entry: positive positions, clamped to the duration, with sensible defaults.
 * @param {ProgressInput} input
 * @param {number} [now]
 * @returns {ProgressEntry}
 */
export const normalizeProgress = (input: ProgressInput, now: number = Date.now()): ProgressEntry => {
  const providerId = typeof input.providerId === "string" ? input.providerId : "";
  const filmId = typeof input.filmId === "string" ? input.filmId : "";
  if (providerId.length === 0 || filmId.length === 0) throw new Error("progress needs a providerId and a filmId");
  const duration = Math.max(0, finiteNumber(input.duration) ?? 0);
  const rawPosition = Math.max(0, finiteNumber(input.position) ?? 0);
  return {
    key: progressKey(providerId, filmId),
    providerId,
    filmId,
    title: typeof input.title === "string" && input.title.length > 0 ? input.title : filmId,
    poster: typeof input.poster === "string" ? input.poster : "",
    position: duration > 0 ? Math.min(rawPosition, duration) : rawPosition,
    duration,
    part: Math.max(0, Math.floor(finiteNumber(input.part) ?? 0)),
    updated: finiteNumber(input.updated) ?? now,
  };
};

/**
 * Whether a film is finished: it has a duration and sits within the end margin.
 * @param {ProgressEntry} entry
 * @returns {boolean}
 */
export const isFinished = (entry: ProgressEntry): boolean =>
  entry.duration > 0 && entry.position >= entry.duration - FINISH_MARGIN;

/**
 * Whether a film belongs in continue watching: started, not finished.
 * @param {ProgressEntry} entry
 * @returns {boolean}
 */
export const isContinueWatching = (entry: ProgressEntry): boolean =>
  entry.position > START_MARGIN && !isFinished(entry);

/**
 * Filter and order entries for continue watching: started, not finished, most recent first.
 * @param {readonly ProgressEntry[]} entries
 * @returns {ProgressEntry[]}
 */
export const filterContinueWatching = (entries: readonly ProgressEntry[]): ProgressEntry[] =>
  entries
    .filter(isContinueWatching)
    .sort((left, right) => {
      if (right.updated !== left.updated) return right.updated - left.updated;
      return left.key < right.key ? -1 : left.key > right.key ? 1 : 0;
    });

const entryOf = (row: ModelRow<typeof watched>): ProgressEntry => {
  const { id, ...kept } = row as unknown as Omit<ProgressEntry, "key"> & { id: string };
  return { key: id, ...kept };
};

const rowOf = ({ key, ...kept }: ProgressEntry): Record<string, unknown> => ({ id: key, ...kept });

/** A row of the `progress` object store earlier versions kept, as the model's; null when it names no film. */
export const progressRow = (_key: IDBValidKey, value: unknown): Record<string, unknown> | null => {
  try {
    return rowOf(normalizeProgress(value as ProgressInput));
  } catch {
    return null;
  }
};

/** Bring over, once, the positions earlier versions kept in an object store of their own. */
export const carryOverProgress = (): Promise<number> =>
  carryOver({ database: "streaming", store: "progress", model: watched, toRow: progressRow });

/** Make a progress store over the `watched` model. @returns {ProgressStore} */
export const createProgressStore = (): ProgressStore => ({
  async save(input) {
    const entry = normalizeProgress(input);
    const { key, ...kept } = entry;
    if (await watched.get(key, { fields: ["id"] })) await watched.edit(key, kept);
    else await watched.add(rowOf(entry));
    return entry;
  },
  async get(providerId, filmId) {
    const row = await watched.get(progressKey(providerId, filmId));
    return row === null || row === undefined ? null : entryOf(row);
  },
  async clear(providerId, filmId) {
    await watched.remove(progressKey(providerId, filmId));
  },
  async list() {
    return (await watched.getAll()).map(entryOf);
  },
  async continueWatching() {
    return filterContinueWatching((await watched.getAll({ order: "-updated" })).map(entryOf));
  },
  async clearAll() {
    await watched.removeAll({});
  },
});

const defaultStore = createProgressStore();

/** Save where a film was left. */
export const saveProgress = (input: ProgressInput): Promise<ProgressEntry> => defaultStore.save(input);

/** Read one film's saved position, or null. */
export const getProgress = (providerId: string, filmId: string): Promise<ProgressEntry | null> =>
  defaultStore.get(providerId, filmId);

/** Alias for getProgress. */
export const readProgress = getProgress;

/** Remove one film's saved position. */
export const clearProgress = (providerId: string, filmId: string): Promise<void> => defaultStore.clear(providerId, filmId);

/** Alias for clearProgress. */
export const deleteProgress = clearProgress;

/** Every saved position. */
export const listProgress = (): Promise<ProgressEntry[]> => defaultStore.list();

/** Started, unfinished films, most recent first. */
export const continueWatching = (): Promise<ProgressEntry[]> => defaultStore.continueWatching();

/** Remove every saved position (for a fresh start or tests). */
export const clearAllProgress = (): Promise<void> => defaultStore.clearAll();
