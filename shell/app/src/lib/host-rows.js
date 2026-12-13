/**
 * @file The models an app in a frame may see, and the filter over Light's store protocol: which
 * models carlOS gives an app, the permission each read and write needs, and the plain refusal for
 * everything else. The model's rows stay the backend's; the host API's channel only carries the
 * frames, and this module decides none of them reach a model the app was not given.
 */

/** @typedef {{ read: string, write: string }} ModelCaps */

/** @typedef {{ action: "open" | "close" } | { action: "forward", name: string, payload: unknown, model: string, capability: string } | { error: string }} Plan */

/** The models carlOS serves to framed apps, and the permission each one's reads and writes need. */
export const MODEL_CAPS = Object.freeze({
  photo: Object.freeze({ read: "photos:read", write: "photos:write" }),
  album: Object.freeze({ read: "music:read", write: "" }),
  track: Object.freeze({ read: "music:read", write: "" }),
  person: Object.freeze({ read: "people:all", write: "" }),
  record: Object.freeze({ read: "people:all", write: "" }),
  link: Object.freeze({ read: "people:all", write: "" }),
  call: Object.freeze({ read: "calls:all", write: "" }),
  conversation: Object.freeze({ read: "messages:all", write: "" }),
  message: Object.freeze({ read: "messages:all", write: "" }),
  workout: Object.freeze({ read: "fitness:read", write: "fitness:write" }),
  route: Object.freeze({ read: "fitness:read", write: "fitness:write" }),
  day: Object.freeze({ read: "fitness:read", write: "" }),
  pulse: Object.freeze({ read: "fitness:read", write: "fitness:write" }),
  count: Object.freeze({ read: "fitness:read", write: "fitness:write" }),
});

/** The models of the shared fitness record; each model's name is the kind its grant narrows. */
export const FITNESS_MODELS = Object.freeze(["workout", "route", "day", "pulse", "count"]);

/** The fitness model a name stands for, or null. @param {unknown} model @returns {string | null} */
export const fitnessModel = (model) =>
  typeof model === "string" && FITNESS_MODELS.includes(model) ? model : null;

/**
 * When a fitness row happened, for the grant's `since`: a workout's start, a route's first point, a
 * day's date, and a reading's or a count's `at`.
 * @param {string} model
 * @param {Record<string, unknown>} row
 * @returns {number}
 */
export const rowTime = (model, row) => {
  if (model === "workout") return typeof row.start === "number" ? row.start : 0;
  if (model === "route") {
    const points = Array.isArray(row.points) ? row.points : [];
    const point = points[points.length - 1];
    return Array.isArray(point) && typeof point[0] === "number" ? point[0] : 0;
  }
  if (model === "day") {
    const date = typeof row.date === "string" ? row.date : "";
    const at = Date.parse(date + "T00:00:00Z");
    return Number.isFinite(at) ? at : 0;
  }
  return typeof row.at === "number" ? row.at : 0;
};

/**
 * A row as the grant lets it be read: its kind ticked and not from before the grant's `since`; a
 * route also loses the points from before it.
 * @param {string} model
 * @param {Record<string, unknown>} row
 * @param {{ kinds: string[], since: number }} scope
 * @returns {Record<string, unknown> | null}
 */
export const rowInScope = (model, row, scope) => {
  if (!scope.kinds.includes(model)) return null;
  if (rowTime(model, row) < scope.since) return null;
  if (model !== "route" || !Array.isArray(row.points)) return row;
  return {
    ...row,
    points: row.points.filter((point) => Array.isArray(point) && typeof point[0] === "number" && point[0] >= scope.since),
  };
};

/**
 * A query's answer with only the rows the grant covers: a page `{ rows, total }`, a list, or one
 * row.
 * @param {string} model
 * @param {unknown} value
 * @param {{ kinds: string[], since: number }} scope
 * @returns {unknown}
 */
export const filterRows = (model, value, scope) => {
  /** @param {unknown} row @returns {Record<string, unknown> | null} */
  const keep = (row) => (isRecord(row) ? rowInScope(model, row, scope) : null);
  if (Array.isArray(value)) return value.map(keep).filter((row) => row !== null);
  if (isRecord(value) && Array.isArray(value.rows)) {
    const rows = value.rows.map(keep).filter((row) => row !== null);
    return { ...value, rows, total: typeof value.total === "number" ? Math.min(value.total, rows.length) : rows.length };
  }
  if (isRecord(value)) return keep(value);
  return value;
};

/**
 * Whether a row was written by this app; a row without an app is nobody's to change.
 * @param {unknown} row
 * @param {string} app
 * @returns {boolean}
 */
export const rowOwned = (row, app) => isRecord(row) && typeof row.app === "string" && row.app === app;

/**
 * A write's inner payload with the app stamped on what it adds or changes, so an app cannot write
 * in another's name. `day` is never written by an app.
 * @param {string} model
 * @param {string} action
 * @param {unknown} inner
 * @param {string} app
 * @returns {{ value: unknown } | { error: string }}
 */
export const stampWrite = (model, action, inner, app) => {
  if (model === "day") return { error: "an app may not write the day rows" };
  if (!isRecord(inner)) return { value: inner };
  if (action === "MODEL:ADD" && isRecord(inner.row)) return { value: { ...inner, row: { ...inner.row, app } } };
  if (action === "MODEL:ADD_MANY" && Array.isArray(inner.rows))
    return { value: { ...inner, rows: inner.rows.filter(isRecord).map((row) => ({ ...row, app })) } };
  if (action === "MODEL:EDIT" && isRecord(inner.patch)) return { value: { ...inner, patch: { ...inner.patch, app } } };
  return { value: inner };
};

/**
 * A remove-many's inner payload narrowed to the app's own rows: `where.app` is the caller.
 * @param {unknown} inner
 * @param {string} app
 * @returns {{ value: unknown } | { error: string }}
 */
export const restrictRemove = (inner, app) => {
  if (!isRecord(inner)) return { value: inner };
  const where = isRecord(inner.where) ? inner.where : {};
  return { value: { ...inner, where: { ...where, app } } };
};

const READ_ACTIONS = new Set(["MODEL:GET", "MODEL:QUERY", "MODEL:COUNT", "MODEL:EXISTS", "MODEL:FACETS"]);
const WRITE_ACTIONS = new Set(["MODEL:ADD", "MODEL:ADD_MANY", "MODEL:EDIT", "MODEL:REMOVE", "MODEL:REMOVE_MANY"]);

/** @param {unknown} value @returns {value is Record<string, unknown>} */
const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Whether a command asks for related rows anywhere in it (Light's `includes`): a relation reaches
 * another model's rows, which the app's capabilities do not cover, so none is given.
 * @param {unknown} value
 * @param {number} [depth]
 * @returns {boolean}
 */
const asksIncludes = (value, depth = 0) => {
  if (depth > 6 || typeof value !== "object" || value === null) return false;
  if (Array.isArray(value)) return value.some((item) => asksIncludes(item, depth + 1));
  for (const [key, item] of Object.entries(value)) {
    if (key === "includes" && Array.isArray(item) && item.length > 0) return true;
    if (asksIncludes(item, depth + 1)) return true;
  }
  return false;
};

/** The permissions a model's rows need; null when carlOS does not give an app that model. @param {unknown} model @returns {ModelCaps | null} */
export const capsOf = (model) => (typeof model === "string" && Object.prototype.hasOwnProperty.call(MODEL_CAPS, model) ? /** @type {Record<string, ModelCaps>} */ (MODEL_CAPS)[model] : null);

/** Whether a record's `uses` names any capability of a served model. @param {ReadonlyArray<string>} uses @returns {boolean} */
export const usesModels = (uses) => Object.values(MODEL_CAPS).some((caps) => uses.includes(caps.read) || uses.includes(caps.write));

/** Whether a granted list lets the app read a model's rows, and so hear its changes. @param {string} model @param {ReadonlyArray<string>} granted @returns {boolean} */
export const eventAllowed = (model, granted) => {
  const caps = capsOf(model);
  return caps !== null && granted.includes(caps.read);
};

/**
 * What a Light store frame asks for: `open` and `store.close` are answered by the shell; a model
 * command or a store call the app may have is `forward`, with the model and the capability it
 * needs; anything else is an `error`, the reason in plain words.
 * @param {unknown} value
 * @returns {Plan}
 */
export const planOf = (value) => {
  if (!isRecord(value)) return { error: "the store channel takes one rpc frame" };
  if (value["kind"] !== "request" || typeof value["id"] !== "string" || typeof value["name"] !== "string")
    return { error: "the store channel answers requests only" };
  const name = value["name"];
  if (name === "open") return { action: "open" };
  if (name === "store.close") return { action: "close" };
  if (name !== "model" && name !== "store.count" && name !== "store.addMany") return { error: "the store channel does not answer " + name };
  const payload = value["payload"];
  if (!isRecord(payload)) return { error: name + " takes a command" };
  const model = payload["model"];
  const caps = capsOf(model);
  if (caps === null) return { error: "carlOS does not give an app the " + String(model) + " rows" };
  if (asksIncludes(payload)) return { error: "carlOS gives an app no related rows (includes)" };
  if (name === "model") {
    const action = payload["action"];
    if (READ_ACTIONS.has(String(action))) return { action: "forward", name, payload, model: String(model), capability: caps.read };
    if (WRITE_ACTIONS.has(String(action))) {
      if (caps.write.length === 0) return { error: "carlOS does not give an app to change the " + String(model) + " rows" };
      return { action: "forward", name, payload, model: String(model), capability: caps.write };
    }
    return { error: "the store channel does not answer " + String(action) };
  }
  if (name === "store.count") return { action: "forward", name, payload, model: String(model), capability: caps.read };
  if (caps.write.length === 0) return { error: "carlOS does not give an app to change the " + String(model) + " rows" };
  return { action: "forward", name, payload, model: String(model), capability: caps.write };
};

/**
 * Why a forwarded frame is still refused, or null when the app holds the capability it needs.
 * @param {Plan} plan
 * @param {ReadonlyArray<string>} granted
 * @returns {string | null}
 */
export const capabilityRefusal = (plan, granted) => {
  if (!("action" in plan) || plan.action !== "forward") return null;
  return granted.includes(plan.capability) ? null : "the app has not been given " + plan.capability;
};
