/**
 * @file The only module that talks to carlOS. Everything it asks for fails soft: outside carlOS,
 * without the API level, or after a refusal, the app keeps working with its own data.
 */
import { whenCarlos } from "@carlos/host";
import { followSystemTheme } from "@carlos/ui/theme/follow.js";

/** @typedef {{ present: boolean, ready: Promise<unknown>, can: (name: string) => boolean, request: (method: string, args?: unknown[]) => Promise<unknown>, on: (name: string, fn: (value: unknown) => void) => () => void, port: unknown }} Carlos */
/** @typedef {{ available: true, steps: number, activeMinutes: number, byHour: number[] }} Activity */
/** @typedef {{ at: number, lat: number, lon: number, alt: number, accuracy: number, speed: number, heading: number, bpm?: number }} WorkoutSample */
/** @typedef {{ id: string, app: string, kind: string, state: "recording" | "paused", startedAt: number, title: string, figures: { label: string, value: string }[], gps: { on: boolean, fix: boolean, accuracy: number } }} WorkoutState */
/** @typedef {{ id: string, name: string, battery?: number }} HeartDevice */
/** @typedef {{ workout?: Record<string, unknown>, route?: Record<string, unknown>, count?: Record<string, unknown> }} RecordWrite */

/** @type {Promise<Carlos | null> | null} */
let pending = null;

/**
 * carlOS's client once it is there, or null. Asked once and kept.
 * @returns {Promise<Carlos | null>}
 */
const client = () => {
  pending ??= whenCarlos().then((carlos) => /** @type {Carlos | null} */ (/** @type {unknown} */ (carlos)));
  return pending;
};

/** @param {unknown} value @returns {number} */
const numberOf = (value) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

/**
 * The API level carlOS serves, or 0 when it did not say.
 * @param {Carlos} carlos
 * @returns {Promise<number>}
 */
const served = async (carlos) => {
  try {
    const info = await carlos.ready;
    if (typeof info !== "object" || info === null) return 0;
    const level = Reflect.get(info, "served");
    return typeof level === "number" ? level : 0;
  } catch {
    return 0;
  }
};

/**
 * Whether carlOS granted `name`.
 * @param {Carlos} carlos
 * @param {string} name
 * @returns {boolean}
 */
const can = (carlos, name) => {
  try {
    return carlos.can(name);
  } catch {
    return false;
  }
};

/**
 * Follow carlOS's system theme. Answers whether it is following.
 * @returns {Promise<boolean>}
 */
export const followSystem = async () => {
  const carlos = await client();
  if (carlos === null) return false;
  try {
    followSystemTheme(/** @type {{ port: import("@lightstart/rpc").Port }} */ (/** @type {unknown} */ (carlos)));
    return true;
  } catch {
    return false;
  }
};

/**
 * Today's steps and active minutes from the system. `null` when carlOS is absent, serves no level
 * 5, refuses `activity:read`, or answers that this phone has no step counter it can read.
 * @returns {Promise<Activity | null>}
 */
export const activityToday = async () => {
  const carlos = await client();
  if (carlos === null) return null;
  if ((await served(carlos)) < 5) return null;
  try {
    const answer = await carlos.request("activity.today", []);
    if (typeof answer !== "object" || answer === null) return null;
    if (Reflect.get(answer, "available") !== true) return null;
    const byHour = Reflect.get(answer, "byHour");
    return {
      available: true,
      steps: numberOf(Reflect.get(answer, "steps")),
      activeMinutes: numberOf(Reflect.get(answer, "activeMinutes")),
      byHour: Array.isArray(byHour) ? byHour.map((value) => numberOf(value)) : [],
    };
  } catch {
    return null;
  }
};

/**
 * Say what the app is doing now on the home, or clear it with `null`. Does nothing when carlOS does
 * not offer it.
 * @param {{ label: string, text: string, action?: { id: string, label: string } } | null} live
 * @returns {Promise<boolean>}
 */
export const setLive = async (live) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5) return false;
  if (!can(carlos, "live")) return false;
  try {
    await carlos.request("live.set", [live]);
    return true;
  } catch {
    return false;
  }
};

/**
 * The level 3 live tile, the fallback when the live line is not offered.
 * @param {{ eyebrow?: string, text: string, sub?: string } | null} tile
 * @returns {Promise<boolean>}
 */
export const setTile = async (tile) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 3) return false;
  if (!can(carlos, "tile")) return false;
  try {
    await carlos.request("tile.set", [tile]);
    return true;
  } catch {
    return false;
  }
};

/**
 * Hear the person tap the live line's action. Answers the function that stops listening.
 * @param {(action: { action: string }) => void} fn
 * @returns {() => void}
 */
export const onLiveAction = (fn) => {
  let stop = () => {};
  let cancelled = false;
  void (async () => {
    const carlos = await client();
    if (carlos === null || cancelled) return;
    if ((await served(carlos)) < 5 || !can(carlos, "live")) return;
    stop = carlos.on("live.action", (/** @type {unknown} */ value) => {
      if (typeof value !== "object" || value === null) return;
      const action = Reflect.get(value, "action");
      if (typeof action === "string") fn({ action });
      else if (typeof action === "object" && action !== null) {
        const id = Reflect.get(action, "id");
        if (typeof id === "string") fn({ action: id });
      }
    });
  })();
  return () => {
    cancelled = true;
    stop();
  };
};

/**
 * A short vibration. Does nothing when carlOS does not offer it.
 * @param {"tap" | "drop" | "win"} [effect]
 * @returns {Promise<boolean>}
 */
export const vibrate = async (effect = "tap") => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 3) return false;
  if (!can(carlos, "vibrate")) return false;
  try {
    await carlos.request("system.vibrate", [effect]);
    return true;
  } catch {
    return false;
  }
};

/**
 * Whether carlOS can run a workout at all: it serves level 5 and granted `workout`.
 * @returns {Promise<boolean>}
 */
export const workoutReady = async () => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5) return false;
  return can(carlos, "workout");
};

/**
 * Start a workout. Answers its id, or null when carlOS cannot run one.
 * @param {{ kind: string, gps?: boolean, heart?: string }} input
 * @returns {Promise<string | null>}
 */
export const startWorkout = async (input) => {
  const carlos = await client();
  if (carlos === null) return null;
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return null;
  try {
    const answer = await carlos.request("workout.start", [input]);
    const id = typeof answer === "object" && answer !== null ? Reflect.get(answer, "id") : null;
    return typeof id === "string" ? id : null;
  } catch {
    return null;
  }
};

/**
 * Say what the lock and the home show: a title and up to four figures.
 * @param {string} id
 * @param {string} title
 * @param {{ label: string, value: string }[]} figures
 * @returns {Promise<boolean>}
 */
export const updateWorkout = async (id, title, figures) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return false;
  try {
    await carlos.request("workout.update", [{ id, title, figures }]);
    return true;
  } catch {
    return false;
  }
};

/**
 * @param {"pause" | "resume" | "lap" | "end"} action
 * @param {string} id
 * @returns {Promise<boolean>}
 */
const control = async (action, id) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return false;
  try {
    await carlos.request("workout." + action, [{ id }]);
    return true;
  } catch {
    return false;
  }
};

/** @param {string} id @returns {Promise<boolean>} */
export const pause = (id) => control("pause", id);

/** @param {string} id @returns {Promise<boolean>} */
export const resume = (id) => control("resume", id);

/** @param {string} id @returns {Promise<boolean>} */
export const lap = (id) => control("lap", id);

/** @param {string} id @returns {Promise<boolean>} */
export const end = (id) => control("end", id);

/**
 * The positions the system kept for a workout after `since`.
 * @param {string} id
 * @param {number} [since]
 * @returns {Promise<WorkoutSample[]>}
 */
export const samples = async (id, since) => {
  const carlos = await client();
  if (carlos === null) return [];
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return [];
  try {
    const answer = await carlos.request("workout.samples", [typeof since === "number" ? { id, since } : { id }]);
    if (!Array.isArray(answer)) return [];
    return answer.map((value) => {
      const item = typeof value === "object" && value !== null ? /** @type {Record<string, unknown>} */ (value) : {};
      const bpm = item["bpm"];
      /** @type {WorkoutSample} */
      const sample = {
        at: numberOf(item["at"]),
        lat: numberOf(item["lat"]),
        lon: numberOf(item["lon"]),
        alt: numberOf(item["alt"]),
        accuracy: numberOf(item["accuracy"]),
        speed: numberOf(item["speed"]),
        heading: numberOf(item["heading"]),
      };
      if (typeof bpm === "number" && Number.isFinite(bpm) && bpm > 0) sample.bpm = bpm;
      return sample;
    });
  } catch {
    return [];
  }
};

/**
 * Show a line on the lock for a moment and vibrate.
 * @param {string} id
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export const announce = async (id, text) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return false;
  try {
    await carlos.request("workout.announce", [{ id, text }]);
    return true;
  } catch {
    return false;
  }
};

/**
 * The workout carlOS is running, or null.
 * @returns {Promise<WorkoutState | null>}
 */
export const workoutState = async () => {
  const carlos = await client();
  if (carlos === null) return null;
  if ((await served(carlos)) < 5 || !can(carlos, "workout")) return null;
  try {
    const answer = await carlos.request("workout.state", []);
    if (typeof answer !== "object" || answer === null) return null;
    const item = /** @type {Record<string, unknown>} */ (answer);
    const gps = typeof item["gps"] === "object" && item["gps"] !== null ? /** @type {Record<string, unknown>} */ (item["gps"]) : {};
    const figures = Array.isArray(item["figures"]) ? item["figures"].map((figure) => {
      const entry = typeof figure === "object" && figure !== null ? /** @type {Record<string, unknown>} */ (figure) : {};
      return { label: typeof entry["label"] === "string" ? entry["label"] : "", value: typeof entry["value"] === "string" ? entry["value"] : "" };
    }) : [];
    return {
      id: typeof item["id"] === "string" ? item["id"] : "",
      app: typeof item["app"] === "string" ? item["app"] : "",
      kind: typeof item["kind"] === "string" ? item["kind"] : "other",
      state: item["state"] === "paused" ? "paused" : "recording",
      startedAt: numberOf(item["startedAt"]),
      title: typeof item["title"] === "string" ? item["title"] : "",
      figures,
      gps: { on: gps["on"] === true, fix: gps["fix"] === true, accuracy: numberOf(gps["accuracy"]) },
    };
  } catch {
    return null;
  }
};

/**
 * Hear the person pause, resume, lap or end the workout from the lock or the home.
 * @param {(control: { id: string, action: "pause" | "resume" | "lap" | "end", from: string }) => void} fn
 * @returns {() => void}
 */
export const onWorkoutControl = (fn) => {
  let stop = () => {};
  let cancelled = false;
  void (async () => {
    const carlos = await client();
    if (carlos === null || cancelled) return;
    if ((await served(carlos)) < 5 || !can(carlos, "workout")) return;
    stop = carlos.on("workout.control", (/** @type {unknown} */ value) => {
      if (typeof value !== "object" || value === null) return;
      const item = /** @type {Record<string, unknown>} */ (value);
      const id = item["id"];
      const action = item["action"];
      if (typeof id !== "string") return;
      if (action !== "pause" && action !== "resume" && action !== "lap" && action !== "end") return;
      fn({ id, action, from: typeof item["from"] === "string" ? item["from"] : "" });
    });
  })();
  return () => {
    cancelled = true;
    stop();
  };
};

/**
 * Hear a route sample while the workout records.
 * @param {(sample: WorkoutSample & { id: string }) => void} fn
 * @returns {() => void}
 */
export const onSample = (fn) => {
  let stop = () => {};
  let cancelled = false;
  void (async () => {
    const carlos = await client();
    if (carlos === null || cancelled) return;
    if ((await served(carlos)) < 5 || !can(carlos, "workout")) return;
    stop = carlos.on("workout.sample", (/** @type {unknown} */ value) => {
      if (typeof value !== "object" || value === null) return;
      const item = /** @type {Record<string, unknown>} */ (value);
      const id = item["id"];
      if (typeof id !== "string") return;
      const bpm = item["bpm"];
      /** @type {WorkoutSample & { id: string }} */
      const sample = {
        id,
        at: numberOf(item["at"]),
        lat: numberOf(item["lat"]),
        lon: numberOf(item["lon"]),
        alt: numberOf(item["alt"]),
        accuracy: numberOf(item["accuracy"]),
        speed: numberOf(item["speed"]),
        heading: numberOf(item["heading"]),
      };
      if (typeof bpm === "number" && Number.isFinite(bpm) && bpm > 0) sample.bpm = bpm;
      fn(sample);
    });
  })();
  return () => {
    cancelled = true;
    stop();
  };
};

/**
 * The system's Bluetooth picker, narrowed to heart-rate straps. Answers the device picked, or
 * null when the person cancelled or carlOS cannot pick one.
 * @returns {Promise<HeartDevice | null>}
 */
export const pickHeart = async () => {
  const carlos = await client();
  if (carlos === null) return null;
  if ((await served(carlos)) < 5) return null;
  try {
    const answer = await carlos.request("heart.pick", []);
    const device = typeof answer === "object" && answer !== null ? Reflect.get(answer, "device") : null;
    if (typeof device !== "object" || device === null) return null;
    const id = Reflect.get(device, "id");
    if (typeof id !== "string") return null;
    return { id, name: typeof Reflect.get(device, "name") === "string" ? String(Reflect.get(device, "name")) : id };
  } catch {
    return null;
  }
};

/**
 * The sensors the app owns, with their battery where carlOS reports it.
 * @returns {Promise<HeartDevice[]>}
 */
export const heartDevices = async () => {
  const carlos = await client();
  if (carlos === null) return [];
  if ((await served(carlos)) < 5) return [];
  try {
    const answer = await carlos.request("heart.devices", []);
    if (!Array.isArray(answer)) return [];
    return answer.map((value) => {
      const item = typeof value === "object" && value !== null ? /** @type {Record<string, unknown>} */ (value) : {};
      const id = typeof item["id"] === "string" ? item["id"] : "";
      /** @type {HeartDevice} */
      const device = { id, name: typeof item["name"] === "string" ? item["name"] : id };
      if (typeof item["battery"] === "number" && Number.isFinite(item["battery"])) device.battery = item["battery"];
      return device;
    });
  } catch {
    return [];
  }
};

/**
 * Listen to a sensor the app picked.
 * @param {string} device
 * @returns {Promise<{ ok: boolean, reason: string }>}
 */
export const connectHeart = async (device) => {
  const carlos = await client();
  if (carlos === null) return { ok: false, reason: "" };
  if ((await served(carlos)) < 5) return { ok: false, reason: "" };
  try {
    const answer = await carlos.request("heart.connect", [{ device }]);
    if (typeof answer !== "object" || answer === null) return { ok: false, reason: "" };
    return {
      ok: Reflect.get(answer, "ok") === true,
      reason: typeof Reflect.get(answer, "reason") === "string" ? String(Reflect.get(answer, "reason")) : "",
    };
  } catch {
    return { ok: false, reason: "" };
  }
};

/**
 * Hear a reading from the sensor the app picked.
 * @param {(beat: { device: string, at: number, bpm: number }) => void} fn
 * @returns {() => void}
 */
export const onHeartRate = (fn) => {
  let stop = () => {};
  let cancelled = false;
  void (async () => {
    const carlos = await client();
    if (carlos === null || cancelled) return;
    if ((await served(carlos)) < 5) return;
    stop = carlos.on("heart.rate", (/** @type {unknown} */ value) => {
      if (typeof value !== "object" || value === null) return;
      const item = /** @type {Record<string, unknown>} */ (value);
      const device = item["device"];
      const bpm = item["bpm"];
      if (typeof device !== "string") return;
      if (typeof bpm !== "number" || !Number.isFinite(bpm) || bpm <= 0) return;
      fn({ device, at: numberOf(item["at"]), bpm });
    });
  })();
  return () => {
    cancelled = true;
    stop();
  };
};

/** @returns {string} */
const newId = () => {
  const scope = /** @type {{ crypto?: { randomUUID?: () => string } }} */ (/** @type {unknown} */ (globalThis));
  if (typeof scope.crypto?.randomUUID === "function") return scope.crypto.randomUUID();
  return "fitness-" + String(Date.now()) + "-" + String(Math.random()).slice(2);
};

/**
 * @param {string} model
 * @param {Record<string, unknown>} row
 * @returns {Promise<boolean>}
 */
const writeRow = async (model, row) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5) return false;
  const frame = {
    kind: "request",
    id: newId(),
    name: "store.addMany",
    payload: { model, rows: [{ id: typeof row["id"] === "string" && row["id"].length > 0 ? row["id"] : newId(), ...row }] },
  };
  try {
    const answer = await carlos.request("stores.request", [frame]);
    return typeof answer === "object" && answer !== null && Reflect.get(answer, "ok") === true;
  } catch {
    return false;
  }
};

/**
 * Add a finished workout, its route and a count to the shared fitness record when the person
 * allows it. Answers whether the workout row reached the record.
 * @param {RecordWrite} write
 * @returns {Promise<boolean>}
 */
export const writeRecord = async (write) => {
  const carlos = await client();
  if (carlos === null) return false;
  if ((await served(carlos)) < 5) return false;
  let written = false;
  if (write.workout !== undefined) written = await writeRow("workout", write.workout);
  if (write.route !== undefined && (written || write.workout === undefined)) await writeRow("route", write.route);
  if (write.count !== undefined) await writeRow("count", write.count);
  return written;
};
