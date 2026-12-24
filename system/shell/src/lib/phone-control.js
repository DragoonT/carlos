/**
 * @file The phone-control rules, pure and tested under node: the state kept in the page's storage
 * (`mode`, when Anywhere ends and per-computer allowances), choosing a mode, allowing, what is over
 * at a time, the last fifty commands that ran and the backoff after a failed listen.
 */

/** @typedef {"off" | "home" | "anywhere"} ControlMode */
/** @typedef {{ mode: ControlMode, until: number, allowed: Record<string, number> }} ControlState */
/** @typedef {{ id: string, command: string, at: number, code: number | null, reason: string }} RanEntry */

/** One hour, the longest Anywhere and an allowance last. */
export const CONTROL_HOUR_MS = 60 * 60 * 1000;

/** The most commands remembered for Settings. */
export const MAX_RAN = 50;

/** The waits after a failed listen, by failure count. */
export const LISTEN_BACKOFF_MS = Object.freeze([2000, 5000, 15000, 30000]);

/** The mode a stored value names, off for anything unknown. @param {unknown} value @returns {ControlMode} */
export const modeOf = (value) => (value === "home" || value === "anywhere" ? value : "off");

/** The mode a tap on Quick settings' button goes to: off, at home, anywhere, and off again. @param {ControlMode} mode @returns {ControlMode} */
export const modeAfter = (mode) => (mode === "off" ? "home" : mode === "home" ? "anywhere" : "off");

/** @param {unknown} value @returns {Record<string, unknown>} */
const recordOf = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {};

/** @param {unknown} value @returns {number} */
const numberOf = (value) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

/** A fresh state, off and clear. @returns {ControlState} */
export const emptyState = () => ({ mode: "off", until: 0, allowed: {} });

/**
 * Whether an end makes sense at `now`: in the future and no more than an hour away.
 * @param {number} end
 * @param {number} now
 * @returns {boolean}
 */
const validEnd = (end, now) => Number.isFinite(end) && end > now && end - now <= CONTROL_HOUR_MS;

/**
 * Read a stored state defensively: an unknown mode is off, an end more than an hour ahead (the
 * clock moved) or already past is over, and allowances past their end are dropped.
 * @param {unknown} value
 * @param {number} now
 * @returns {ControlState}
 */
export const readState = (value, now) => {
  const record = recordOf(value);
  const mode = modeOf(record["mode"]);
  const until = numberOf(record["until"]);
  if (mode === "off") return emptyState();
  if (mode === "anywhere" && !validEnd(until, now)) return emptyState();
  /** @type {Record<string, number>} */
  const allowed = {};
  const raw = recordOf(record["allowed"]);
  for (const [id, entry] of Object.entries(raw)) {
    if (id.length === 0) continue;
    let end = numberOf(entry);
    if (mode === "anywhere") end = Math.min(end, until);
    if (validEnd(end, now)) allowed[id] = end;
  }
  return { mode, until: mode === "anywhere" ? until : 0, allowed };
};

/**
 * Choose a mode at `now`: off clears the allowances and the end, At home keeps the valid
 * allowances, Anywhere starts an hour from now and caps them at its end.
 * @param {ControlState} state
 * @param {ControlMode} mode
 * @param {number} now
 * @returns {ControlState}
 */
export const chooseMode = (state, mode, now) => {
  if (mode === "off" || (mode !== "home" && mode !== "anywhere")) return emptyState();
  const until = mode === "anywhere" ? now + CONTROL_HOUR_MS : 0;
  /** @type {Record<string, number>} */
  const allowed = {};
  for (const [id, entry] of Object.entries(state.allowed)) {
    const end = mode === "anywhere" && until > 0 ? Math.min(entry, until) : entry;
    if (validEnd(end, now)) allowed[id] = end;
  }
  return { mode, until, allowed };
};

/**
 * Allow one computer at most an hour from now, and never past the end of Anywhere.
 * @param {ControlState} state
 * @param {string} pairingId
 * @param {number} now
 * @returns {ControlState}
 */
export const allowPairing = (state, pairingId, now) => {
  if (state.mode === "off" || pairingId.length === 0) return state;
  const until = state.mode === "anywhere" ? Math.min(now + CONTROL_HOUR_MS, state.until) : now + CONTROL_HOUR_MS;
  if (until <= now) return state;
  return { ...state, allowed: { ...state.allowed, [pairingId]: until } };
};

/**
 * The end of an allowance at `now`, or 0 when the computer is not allowed.
 * @param {ControlState} state
 * @param {string} pairingId
 * @param {number} now
 * @returns {number}
 */
export const allowedUntil = (state, pairingId, now) => {
  if (state.mode === "off") return 0;
  const end = state.allowed[pairingId] ?? 0;
  const capped = state.mode === "anywhere" ? Math.min(end, state.until) : end;
  return validEnd(capped, now) ? capped : 0;
};

/**
 * The end of the next allowance that would be granted at `now`, for the question's time.
 * @param {ControlState} state
 * @param {string} pairingId
 * @param {number} now
 * @returns {number}
 */
export const nextAllowUntil = (state, pairingId, now) => {
  if (state.mode === "off" || pairingId.length === 0) return 0;
  const end = state.mode === "anywhere" ? Math.min(now + CONTROL_HOUR_MS, state.until) : now + CONTROL_HOUR_MS;
  return end > now ? end : 0;
};

/**
 * What is over at `now`: Anywhere past its end (or with an end more than an hour ahead), and
 * allowances whose end passed; answers the settled state and which pairings ended.
 * @param {ControlState} state
 * @param {number} now
 * @returns {{ state: ControlState, endedMode: boolean, endedAllowed: string[] }}
 */
export const expireState = (state, now) => {
  if (state.mode === "off") return { state: emptyState(), endedMode: false, endedAllowed: [] };
  if (state.mode === "anywhere" && !validEnd(state.until, now)) {
    const endedAllowed = Object.keys(state.allowed);
    return { state: emptyState(), endedMode: true, endedAllowed };
  }
  /** @type {Record<string, number>} */
  const allowed = {};
  /** @type {string[]} */
  const endedAllowed = [];
  for (const [id, entry] of Object.entries(state.allowed)) {
    const end = state.mode === "anywhere" ? Math.min(entry, state.until) : entry;
    if (validEnd(end, now)) allowed[id] = end;
    else endedAllowed.push(id);
  }
  return {
    state: { mode: state.mode, until: state.mode === "anywhere" ? state.until : 0, allowed },
    endedMode: false,
    endedAllowed,
  };
};

/**
 * The commands that ran, newest first, at most fifty; a malformed stored row is dropped.
 * @param {unknown} value
 * @returns {RanEntry[]}
 */
export const readRan = (value) => {
  if (!Array.isArray(value)) return [];
  /** @type {RanEntry[]} */
  const rows = [];
  for (const item of value) {
    const record = recordOf(item);
    const command = typeof record["command"] === "string" ? record["command"] : null;
    const at = numberOf(record["at"]);
    const id = typeof record["id"] === "string" ? record["id"] : "";
    if (command === null || at <= 0) continue;
    const code = typeof record["code"] === "number" && Number.isFinite(record["code"]) ? record["code"] : null;
    const reason = typeof record["reason"] === "string" ? record["reason"] : "";
    rows.push({ id, command, at, code, reason });
  }
  return rows.sort((a, b) => b.at - a.at).slice(0, MAX_RAN);
};

/**
 * Add one command to the list, newest first, keeping the last fifty.
 * @param {ReadonlyArray<RanEntry>} list
 * @param {RanEntry} entry
 * @returns {RanEntry[]}
 */
export const addRan = (list, entry) => [entry, ...list].slice(0, MAX_RAN);

/**
 * Update one command's end in the list by its job id.
 * @param {ReadonlyArray<RanEntry>} list
 * @param {string} id
 * @param {{ code: number | null, reason: string }} change
 * @returns {RanEntry[]}
 */
export const finishRan = (list, id, change) =>
  list.map((entry) => (entry.id === id ? { ...entry, code: change.code, reason: change.reason } : entry));

/**
 * The wait after the given number of failed listens: 2, 5, 15, then 30 seconds.
 * @param {number} failures
 * @returns {number}
 */
export const listenBackoff = (failures) => {
  const index = Math.max(1, Math.floor(failures)) - 1;
  return LISTEN_BACKOFF_MS[Math.min(index, LISTEN_BACKOFF_MS.length - 1)] ?? LISTEN_BACKOFF_MS[LISTEN_BACKOFF_MS.length - 1];
};

/**
 * Whether an error from a listen or report is a connection failure, not a host's refusal.
 * @param {unknown} error
 * @returns {boolean}
 */
export const isConnectionFailure = (error) => {
  const message = error instanceof Error ? error.message : String(error);
  return /ECONNREFUSED|ERR_CONNECTION_REFUSED|connection refused|could not connect|ECONNRESET|ENOTFOUND|ERR_NAME_NOT_RESOLVED|EHOSTUNREACH|ENETUNREACH|network is unreachable|no route to host|ERR_ADDRESS_UNREACHABLE|could not be reached|Failed to fetch|NetworkError|network request failed|timed out/i.test(
    message,
  );
};
