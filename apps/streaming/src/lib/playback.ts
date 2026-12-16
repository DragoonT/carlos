/**
 * @file The player's and film page's arithmetic: clocks, the next film on a shelf, when the next
 * film card is due, and when a position is saved (every five seconds of playback, on pause and on
 * close). Pure, so the screen only wires it to the video element.
 */

/** How many seconds of playback between saved positions. */
export const SAVE_STEP_SECONDS = 5;
/** How close to the end, in seconds, the next film is offered. */
export const NEXT_WINDOW_SECONDS = 60;
/** How far the arrow keys and the ten-second buttons seek. */
export const SEEK_STEP_SECONDS = 10;
/** How long the controls stay up while the film plays. */
export const CONTROLS_HIDE_MS = 3000;

/** A shelf's film ids. */
export interface ShelfLike {
  id: string;
  title: string;
  films?: readonly string[];
}

/** A film id resolved with the shelf that holds it. */
export interface ShelfNeighbour {
  shelfId: string;
  filmId: string;
}

/**
 * A duration as a clock: `4:12`, `38:12` or `1:04:10`.
 * @param {number} seconds
 * @returns {string}
 */
export const formatClock = (seconds: number): string => {
  const total = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = total % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(rest).padStart(2, "0");
  return hours > 0 ? String(hours) + ":" + mm + ":" + ss : String(minutes) + ":" + ss;
};

/**
 * Time left, with the board's minus sign: `−5:48`.
 * @param {number} seconds
 * @returns {string}
 */
export const formatTimeLeft = (seconds: number): string => "−" + formatClock(Math.max(0, seconds));

/**
 * A film's length in words from its minutes: `13 min`, `1 h 8 min`.
 * @param {number | null} minutes
 * @returns {string}
 */
export const formatLength = (minutes: number | null): string => {
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0) return "";
  const whole = Math.round(minutes);
  const hours = Math.floor(whole / 60);
  const rest = whole % 60;
  if (hours === 0) return String(rest) + " min";
  return String(hours) + " h " + String(rest) + " min";
};

/**
 * The film after `currentId` in `filmIds`, or null when it is the last or missing.
 * @param {readonly string[]} filmIds
 * @param {string} currentId
 * @returns {string | null}
 */
export const nextFilmInShelf = (filmIds: readonly string[], currentId: string): string | null => {
  const index = filmIds.indexOf(currentId);
  if (index < 0 || index + 1 >= filmIds.length) return null;
  return filmIds[index + 1] ?? null;
};

/**
 * The next film from the first shelf holding `currentId`: its id and the shelf's id.
 * @param {readonly ShelfLike[]} shelves
 * @param {string} currentId
 * @returns {ShelfNeighbour | null}
 */
export const nextFilmFor = (shelves: readonly ShelfLike[], currentId: string): ShelfNeighbour | null => {
  for (const shelf of shelves) {
    const filmIds = shelf.films;
    if (filmIds === undefined || !filmIds.includes(currentId)) continue;
    const next = nextFilmInShelf(filmIds, currentId);
    return next === null ? null : { shelfId: shelf.id, filmId: next };
  }
  return null;
};

/**
 * Whether the film has reached its last minute.
 * @param {number} position
 * @param {number} duration
 * @param {number} [window]
 * @returns {boolean}
 */
export const isNearEnd = (position: number, duration: number, window: number = NEXT_WINDOW_SECONDS): boolean =>
  Number.isFinite(duration) && duration > 0 && Number.isFinite(position) && position >= duration - window;

/** The position fields a save carries. */
export interface SaveInput {
  position: number;
  duration: number;
  part: number;
}

/**
 * A save scheduler: tick as playback advances, and pause and close save the position then too.
 * `save` is called with the latest input given to the scheduler.
 */
export interface ProgressSaver {
  /** Offer the current position as playback advances; saves once it moved by the step. */
  tick(input: SaveInput): boolean;
  /** Save the position now because playback paused. */
  pause(input: SaveInput): void;
  /** Save the position now because the player closed. */
  close(input: SaveInput): void;
  /** Start again from `position`, as a seek or a restart does. */
  reset(position?: number): void;
}

/**
 * Make a save scheduler. `step` is how far playback must move before a tick saves.
 * @param {(input: SaveInput) => void} save
 * @param {{ step?: number, start?: number }} [options]
 * @returns {ProgressSaver}
 */
export const createProgressSaver = (save: (input: SaveInput) => void, options: { step?: number; start?: number } = {}): ProgressSaver => {
  const step = options.step ?? SAVE_STEP_SECONDS;
  let lastSaved: number | null = options.start ?? null;
  const commit = (input: SaveInput): boolean => {
    const moved = lastSaved === null || Math.abs(input.position - lastSaved) >= step;
    if (moved) lastSaved = input.position;
    save({ ...input });
    return moved;
  };
  return {
    tick(input) {
      if (lastSaved !== null && Math.abs(input.position - lastSaved) < step) return false;
      lastSaved = input.position;
      save({ ...input });
      return true;
    },
    pause(input) {
      commit(input);
    },
    close(input) {
      commit(input);
    },
    reset(position) {
      lastSaved = position ?? null;
    },
  };
};

/**
 * The progress bar's fraction from 0 to 1, or 0 when there is no duration.
 * @param {number} position
 * @param {number} duration
 * @returns {number}
 */
export const progressFraction = (position: number, duration: number): number => {
  if (!Number.isFinite(position) || !Number.isFinite(duration) || duration <= 0) return 0;
  return Math.min(1, Math.max(0, position / duration));
};
