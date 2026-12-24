/**
 * @file The phone's side of "the computer controls the phone" (`docs/phone-control.md`): Off, At
 * home or Anywhere; one listening and one reporting session per paired computer; the question
 * asked only unlocked; the status bar sign, the notice and the hold; running jobs through the
 * backend, reporting their events in order and remembering the last fifty that ran. It does
 * nothing on the demo backend or in a tab, except through `use()` in tests.
 */
import { Controller } from "@lightstart/light/controller/class";
import { effect, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { hostControl } from "@carlos/ai";
import { backend, isNative } from "../lib/backend/index.js";
import { relayFetch } from "../lib/carlos-relay.js";
import { pairedComputers, phoneKey } from "../lib/carlos-keys.js";
import { endpointsOf, localLinkUp, noteNetworkChanged, registerEndpoints, routeFetchFor } from "../lib/host-routes.js";
import {
  CONTROL_HOUR_MS,
  addRan,
  allowPairing,
  allowedUntil,
  chooseMode,
  emptyState,
  expireState,
  finishRan,
  isConnectionFailure,
  listenBackoff,
  modeAfter,
  modeOf,
  nextAllowUntil,
  readState,
} from "../lib/phone-control.js";
import carlosAi from "./carlos-ai.js";
import device from "./device.js";
import journal from "./journal.js";
import lock from "./lock.js";
import navigation, { LAYER } from "./navigation.js";
import notifications from "./notifications.js";
import permissions from "./permissions.js";

/** @import { HostControl, HostControlEvent, HostControlJob, HostControlListenAnswer, HostControlOptions, PairedSessionOptions } from "@carlos/ai" */
/** @import { KeyPair } from "@carlos/pair" */
/** @import { ControlEvent } from "../../../backend/contract.ts" */
/** @import { PairingRecord } from "../lib/carlos-keys.js" */
/** @import { ControlMode, ControlState, RanEntry } from "../lib/phone-control.js" */

/** @typedef {{ id: string, name: string, computer: string, until: number }} ActiveControl */
/** @typedef {{ id: string, name: string, computer: string, reason: string, until: number }} ControlAsk */
/** @typedef {{ setTimeout: (fn: () => void, ms: number) => unknown, clearTimeout: (handle: unknown) => void, now: () => number }} Timers */
/** @typedef {{ started: (key: string, who: string, permission: string) => void, stopped: (key: string, permission: string) => void }} SignPermissions */
/** @typedef {Pick<Storage, "getItem" | "setItem" | "removeItem">} ControlStorage */
/** @typedef {{ call: { controlRun: (id: string, command: string, stdin: string, timeoutMs: number) => unknown, controlStop: (id: string) => unknown, controlHold: (ms: number) => unknown }, on: (name: "control", fn: (value: ControlEvent) => void) => () => void }} ControlBackend */
/** @typedef {{ event: HostControlEvent, resolve: ((ok: boolean) => void) | null }} ReportItem */
/** @typedef {{
 *   id: string,
 *   pairing: PairingRecord,
 *   client: HostControl | null,
 *   closed: boolean,
 *   listening: boolean,
 *   listenAbort: AbortController | null,
 *   failures: number,
 *   retryTimer: unknown | null,
 *   retryResolve: (() => void) | null,
 *   cooldownTimer: unknown | null,
 *   reportTimer: unknown | null,
 *   reportResolve: (() => void) | null,
 *   reportQueue: ReportItem[],
 *   reporting: boolean,
 *   running: Set<string>,
 * }} PairState */
/** @typedef {{ state: PairState, job: HostControlJob }} JobInfo */
/** @typedef {{
 *   makeClient?: (options: PairedSessionOptions, control: HostControlOptions) => HostControl,
 *   pairings?: () => Promise<PairingRecord[]>,
 *   phoneKey?: () => Promise<KeyPair>,
 *   backend?: ControlBackend | (() => ControlBackend),
 *   timers?: Timers,
 *   storage?: ControlStorage,
 *   fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
 *   notify?: (options: import("./notifications.js").NoticeOptions) => string,
 *   dismiss?: (id: string) => void,
 *   permissions?: SignPermissions,
 *   log?: (level: string, text: string) => void,
 * }} Options */

const STORAGE_KEY = "carlos.control";
const REPORT_MAX_BASE64 = 512 * 1024;
const REPORT_RETRY_MS = 1000;
const REPORT_DEADLINE_MS = 60 * 1000;
const ASK_COOLDOWN_MS = 60 * 1000;
const ASK_TEXT_MAX = 200;
const AWAY_MS = 5 * 60 * 1000;
const NOTICE_APP = "settings";
const NOTICE_APP_NAME = "Settings";

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {string} key @param {string} fallback @param {Record<string, string>} [params] @returns {string} */
const text = (key, fallback, params = {}) => {
  const value = t(key, params);
  if (value !== key) return value;
  let out = fallback;
  for (const [name, word] of Object.entries(params)) out = out.replaceAll("{" + name + "}", word);
  return out;
};

/** @returns {Timers} */
const defaultTimers = () => ({
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: (handle) => clearTimeout(/** @type {ReturnType<typeof setTimeout>} */ (handle)),
  now: () => Date.now(),
});

/** @returns {ControlStorage | null} */
const defaultStorage = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

/** @param {unknown} answer @returns {string[]} */
const unknownOf = (answer) => {
  const list = Array.isArray(answer)
    ? answer
    : typeof answer === "object" && answer !== null
      ? Reflect.get(answer, "unknown")
      : null;
  return Array.isArray(list) ? list.filter((entry) => typeof entry === "string" && entry.length > 0) : [];
};

class PhoneControl extends Controller {
  /** The chosen mode, off until the person turns it on. @type {import("@lightstart/light/signals").Signal<ControlMode>} */
  mode = signal(/** @type {ControlMode} */ ("off"));
  /** Whether a computer is paired, so there is something to allow. @type {import("@lightstart/light/signals").Signal<boolean>} */
  paired = signal(false);
  /** When Anywhere ends, ms since the epoch; 0 for At home or Off. @type {import("@lightstart/light/signals").Signal<number>} */
  until = signal(0);
  /** The question waiting for the person: the computer and its reason, or null. @type {import("@lightstart/light/signals").Signal<ControlAsk | null>} */
  asking = signal(/** @type {ControlAsk | null} */ (null));
  /** Allowed and by whom, or null. @type {import("@lightstart/light/signals").Signal<ActiveControl | null>} */
  active = signal(/** @type {ActiveControl | null} */ (null));
  /** The last fifty commands that ran, newest first. @type {import("@lightstart/light/signals").Signal<RanEntry[]>} */
  ran = signal(/** @type {RanEntry[]} */ ([]));

  _tested = false;
  _connected = false;
  _refreshToken = 0;
  /** @type {ControlState} */
  _control = emptyState();
  /** @type {PairingRecord[]} */
  _pairingList = [];
  /** @type {Map<string, PairState>} */
  _pairs = new Map();
  /** @type {Set<string>} */
  _seen = new Set();
  /** @type {Map<string, JobInfo>} */
  _jobs = new Map();
  /** @type {Map<string, boolean>} */
  _asked = new Map();
  /** @type {ControlAsk | null} */
  _pendingAsk = null;
  _askNoticed = false;
  /** @type {string | null} */
  _askNoticeId = null;
  /** @type {string | null} */
  _activeNoticeId = null;
  _activeNoticeKey = "";
  _signOn = false;
  _lastHold = /** @type {number | null} */ (null);
  /** @type {unknown | null} */
  _endedTimer = null;
  /** @type {((options: PairedSessionOptions, control: HostControlOptions) => HostControl)} */
  _makeClient = (options, control) => hostControl(options, control);
  /** @type {(() => Promise<PairingRecord[]>) | null} */
  _pairingsFn = null;
  /** @type {(() => Promise<KeyPair>) | null} */
  _phoneKeyFn = null;
  /** @type {(() => ControlBackend) | null} */
  _backendFn = null;
  /** @type {Timers} */
  _timers = defaultTimers();
  /** @type {ControlStorage | null} */
  _storage = null;
  /** @type {((input: RequestInfo | URL, init?: RequestInit) => Promise<Response>) | null} */
  _fetchFn = null;
  /** @type {((options: import("./notifications.js").NoticeOptions) => string) | null} */
  _notifyFn = null;
  /** @type {((id: string) => void) | null} */
  _dismissFn = null;
  /** @type {SignPermissions | null} */
  _permissionsFn = null;
  /** @type {((level: string, text: string) => void) | null} */
  _logFn = null;

  constructor() {
    super("phone-control");
  }

  /**
   * Replace how the controller finds pairings, the phone's key, its client, its backend, its
   * clock, storage, notices, sign and journal, for a test.
   * @param {Options} [options]
   * @returns {this}
   */
  use(options = {}) {
    this._tested = true;
    if (options.makeClient !== undefined) this._makeClient = options.makeClient;
    if (options.pairings !== undefined) this._pairingsFn = options.pairings;
    if (options.phoneKey !== undefined) this._phoneKeyFn = options.phoneKey;
    if (options.backend !== undefined) {
      const provided = options.backend;
      this._backendFn = typeof provided === "function" ? provided : () => provided;
    }
    if (options.timers !== undefined) this._timers = options.timers;
    if (options.storage !== undefined) this._storage = options.storage;
    if (options.fetch !== undefined) this._fetchFn = options.fetch;
    if (options.notify !== undefined) this._notifyFn = options.notify;
    if (options.dismiss !== undefined) this._dismissFn = options.dismiss;
    if (options.permissions !== undefined) this._permissionsFn = options.permissions;
    if (options.log !== undefined) this._logFn = options.log;
    return this;
  }

  /** Whether control runs at all: on the phone's backend, or in a test that injected its pieces. @returns {boolean} */
  _enabled() {
    return this._tested || isNative();
  }

  /** @returns {ControlBackend} */
  _backend() {
    const provided = this._backendFn === null ? backend() : this._backendFn();
    return /** @type {ControlBackend} */ (/** @type {unknown} */ (provided));
  }

  /** @returns {SignPermissions} */
  _permissionSign() {
    return this._permissionsFn ?? permissions;
  }

  /** @param {import("./notifications.js").NoticeOptions} options @returns {string} */
  _notify(options) {
    return this._notifyFn === null ? notifications.notify(options) : this._notifyFn(options);
  }

  /** @param {string} id */
  _dismiss(id) {
    if (this._dismissFn === null) notifications.dismiss(id);
    else this._dismissFn(id);
  }

  /** @param {string} level @param {string} text */
  _log(level, text) {
    if (this._logFn === null) journal.write(level, text);
    else this._logFn(level, text);
  }

  /** @returns {number} */
  _now() {
    return this._timers.now();
  }

  /** Whether a Wi-Fi or wired link is up; undefined when it is not known. @returns {boolean | undefined} */
  _link() {
    return localLinkUp(device.readings.network.value.value);
  }

  /** @returns {ControlMode} */
  _mode() {
    return this._control.mode;
  }

  /** @returns {string} */
  _readStored() {
    try {
      return (this._storage ?? defaultStorage())?.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  }

  /** @param {string} text */
  _writeStored(text) {
    try {
      const storage = this._storage ?? defaultStorage();
      if (text.length > 0) storage?.setItem(STORAGE_KEY, text);
      else storage?.removeItem(STORAGE_KEY);
    } catch {}
  }

  _saveState() {
    this._writeStored(JSON.stringify(this._control));
  }

  connected() {
    if (!this._enabled()) return null;
    this._connected = true;
    this._tested = true;
    this._seen.clear();
    this._jobs.clear();
    this._pairs.clear();
    this._asked.clear();
    this._pendingAsk = null;
    this._askNoticed = false;
    this._askNoticeId = null;
    this._activeNoticeId = null;
    this._activeNoticeKey = "";
    this._signOn = false;
    this._lastHold = null;
    this._endedTimer = null;
    this.ran.value = [];
    const raw = this._readStored();
    let parsed = /** @type {unknown} */ (null);
    try {
      parsed = raw.length > 0 ? JSON.parse(raw) : null;
    } catch {
      parsed = null;
    }
    this._control = readState(parsed, this._now());
    this._saveState();
    this.mode.value = this._control.mode;
    this.until.value = this._control.mode === "anywhere" ? this._control.until : 0;

    const pairings = effect(() => {
      carlosAi.pairingsVersion.value;
      if (this._connected) void this._refreshPairings();
    });
    const locked = effect(() => {
      lock.locked.value;
      if (this._connected) this._presentAsk();
    });
    let link = this._link();
    const network = effect(() => {
      const now = this._link();
      if (now === link) return;
      link = now;
      noteNetworkChanged();
      this._kickAll();
    });
    const stopControl = this._backend().on("control", (value) => {
      if (this._connected) this._onControl(value);
    });
    this._stopAllCommands();
    this.$own(() => {
      pairings.dispose();
      locked.dispose();
      network.dispose();
      stopControl();
      this._connected = false;
      this._shutdown();
    });
    this.$own(
      navigation.layer({
        priority: LAYER.sheet,
        back: () => {
          if (this._pendingAsk === null) return false;
          this.dismissAsk();
          return true;
        },
        home: () => {
          if (this._pendingAsk !== null) this.dismissAsk();
        },
      }),
    );
    return null;
  }

  /** @returns {Promise<KeyPair>} */
  async _phoneKey() {
    return this._phoneKeyFn === null ? phoneKey() : this._phoneKeyFn();
  }

  /** @returns {Promise<PairingRecord[]>} */
  async _readPairings() {
    try {
      return this._pairingsFn === null ? await pairedComputers() : await this._pairingsFn();
    } catch {
      return [];
    }
  }

  async _refreshPairings() {
    if (!this._connected) return;
    const token = ++this._refreshToken;
    const records = await this._readPairings();
    if (token !== this._refreshToken || !this._connected) return;
    this._pairingList = records;
    this.paired.value = records.length > 0;
    this._reconcile(records);
    if (isNative()) void registerEndpoints(records);
  }

  /** @param {PairingRecord[]} records */
  _reconcile(records) {
    const byId = new Map();
    for (const record of records) byId.set(record.id, record);
    let changed = false;
    for (const pair of [...this._pairs.values()]) {
      const record = byId.get(pair.id);
      if (
        record === undefined ||
        pair.pairing.url !== record.url ||
        pair.pairing.hostKey !== record.hostKey ||
        pair.pairing.phoneId !== record.phoneId ||
        pair.pairing.hostName !== record.hostName
      ) {
        this._forgetPair(pair);
        changed = true;
      }
    }
    for (const id of Object.keys(this._control.allowed)) {
      if (byId.has(id)) continue;
      delete this._control.allowed[id];
      changed = true;
    }
    if (records.length === 0 && this._control.mode !== "off") {
      this._turnOff();
      return;
    }
    for (const record of records) {
      const existing = this._pairs.get(record.id);
      if (existing !== undefined) {
        existing.pairing = record;
        continue;
      }
      /** @type {PairState} */
      const pair = {
        id: record.id,
        pairing: record,
        client: null,
        closed: false,
        listening: false,
        listenAbort: null,
        failures: 0,
        retryTimer: null,
        retryResolve: null,
        cooldownTimer: null,
        reportTimer: null,
        reportResolve: null,
        reportQueue: [],
        reporting: false,
        running: new Set(),
      };
      this._pairs.set(record.id, pair);
    }
    if (changed) this._saveState();
    if (this._control.mode !== "off") {
      for (const pair of this._pairs.values()) if (!pair.listening && !pair.closed) void this._listenLoop(pair);
    }
    this._publish();
  }

  /** @param {PairState} pair */
  _forgetPair(pair) {
    pair.closed = true;
    this._kick(pair);
    this._clearPairTimers(pair);
    if (this._pendingAsk !== null && this._pendingAsk.id === pair.id) this._clearAsk();
    this._asked.delete(pair.id);
    delete this._control.allowed[pair.id];
    this._stopPairCommands(pair);
    this._shutdownClient(pair);
    this._pairs.delete(pair.id);
  }

  /** @param {PairState} pair */
  _clearPairTimers(pair) {
    if (pair.retryTimer !== null) {
      this._timers.clearTimeout(pair.retryTimer);
      pair.retryTimer = null;
    }
    const retry = pair.retryResolve;
    pair.retryResolve = null;
    if (retry !== null) retry();
    if (pair.cooldownTimer !== null) {
      this._timers.clearTimeout(pair.cooldownTimer);
      pair.cooldownTimer = null;
    }
    if (pair.reportTimer !== null) {
      this._timers.clearTimeout(pair.reportTimer);
      pair.reportTimer = null;
    }
    const report = pair.reportResolve;
    pair.reportResolve = null;
    if (report !== null) report();
  }

  /** @param {PairState} pair */
  _shutdownClient(pair) {
    const client = pair.client;
    pair.client = null;
    if (client !== null) {
      void Promise.resolve()
        .then(() => client.stop())
        .catch((error) => this._log("warn", "control: could not tell the host to stop: " + messageOf(error)))
        .finally(() => {
          void Promise.resolve()
            .then(() => client.close())
            .catch(() => undefined);
        });
    }
  }

  /** @param {PairState} pair */
  _kick(pair) {
    if (pair.listenAbort !== null) pair.listenAbort.abort();
    const retry = pair.retryResolve;
    pair.retryResolve = null;
    if (pair.retryTimer !== null) {
      this._timers.clearTimeout(pair.retryTimer);
      pair.retryTimer = null;
    }
    if (retry !== null) retry();
  }

  _kickAll() {
    for (const pair of this._pairs.values()) this._kick(pair);
  }

  /** @param {PairState} pair @param {number} ms @returns {Promise<void>} */
  _waitRetry(pair, ms) {
    return new Promise((resolve) => {
      const done = () => {
        pair.retryResolve = null;
        resolve(undefined);
      };
      pair.retryResolve = done;
      pair.retryTimer = this._timers.setTimeout(() => {
        if (pair.retryTimer !== null) {
          pair.retryTimer = null;
        }
        if (pair.retryResolve === done) {
          pair.retryResolve = null;
          resolve(undefined);
        }
      }, ms);
    });
  }

  /** @param {PairState} pair @param {number} ms @returns {Promise<void>} */
  _waitReport(pair, ms) {
    return new Promise((resolve) => {
      const done = () => {
        pair.reportResolve = null;
        resolve(undefined);
      };
      pair.reportResolve = done;
      pair.reportTimer = this._timers.setTimeout(() => {
        if (pair.reportTimer !== null) pair.reportTimer = null;
        if (pair.reportResolve === done) {
          pair.reportResolve = null;
          resolve(undefined);
        }
      }, ms);
    });
  }

  /** @param {PairState} pair @returns {Promise<HostControl>} */
  async _clientFor(pair) {
    if (pair.client !== null) return pair.client;
    const key = await this._phoneKey();
    if (pair.closed) throw new Error("The computer was forgotten.");
    const pairing = pair.pairing;
    const baseFetch = /** @type {(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>} */ (
      this._fetchFn ?? (isNative() ? relayFetch : (input, init) => fetch(input, init))
    );
    const routed = routeFetchFor(pairing, baseFetch, {
      readKey: () => this._phoneKey(),
      log: (text) => this._log("warn", text),
      onWifi: () => localLinkUp(device.readings.network.value.value),
    });
    /** @type {(input: RequestInfo | URL, init?: RequestInit) => Promise<Response>} */
    const fetchFor = (input, init) => (this._control.mode === "anywhere" ? routed(input, init) : baseFetch(input, init));
    const options = {
      url: endpointsOf(pairing).home,
      phoneId: pairing.phoneId,
      staticKey: key,
      hostKey: pairing.hostKey,
      fetch: fetchFor,
    };
    const client = this._makeClient(options, {
      onLate: (answer) => {
        if (!pair.closed && this._connected) this._takeJobs(pair, answer);
      },
    });
    if (pair.closed) {
      void client.close().catch(() => undefined);
      throw new Error("The computer was forgotten.");
    }
    pair.client = client;
    return client;
  }

  /** @param {PairState} pair */
  async _listenLoop(pair) {
    if (pair.listening || pair.closed) return;
    pair.listening = true;
    try {
      while (!pair.closed && this._connected && this._mode() !== "off") {
        if (this._mode() === "home" && this._link() === false) {
          await this._waitRetry(pair, AWAY_MS);
          continue;
        }
        let client;
        try {
          client = await this._clientFor(pair);
        } catch (error) {
          if (pair.closed || !this._connected) break;
          if (pair.listenAbort?.signal.aborted === true) continue;
          pair.failures += 1;
          if (pair.failures === 1) this._log("warn", "control: could not open the listen session: " + messageOf(error));
          await this._waitRetry(pair, listenBackoff(pair.failures));
          continue;
        }
        if (pair.closed || !this._connected || this._mode() === "off") break;
        const mode = this._control.mode === "anywhere" ? "anywhere" : "home";
        const request = {
          mode: /** @type {"home" | "anywhere"} */ (mode),
          until: this._control.mode === "anywhere" ? this._control.until : 0,
          allowed: allowedUntil(this._control, pair.id, this._now()) > 0,
          asked: this._asked.get(pair.id) === true,
        };
        const abort = new AbortController();
        pair.listenAbort = abort;
        try {
          const answer = await client.listen(request, abort.signal);
          if (pair.listenAbort === abort) pair.listenAbort = null;
          if (pair.closed || !this._connected || this._mode() === "off") break;
          pair.failures = 0;
          this._handleListen(pair, answer);
        } catch (error) {
          if (pair.listenAbort === abort) pair.listenAbort = null;
          if (pair.closed || !this._connected || this._mode() === "off") break;
          if (abort.signal.aborted) continue;
          pair.failures += 1;
          if (pair.failures === 1) this._log("warn", "control: listen failed: " + messageOf(error));
          await this._waitRetry(pair, listenBackoff(pair.failures));
        }
      }
    } finally {
      pair.listening = false;
      pair.listenAbort = null;
    }
  }

  /** @param {PairState} pair @param {HostControlListenAnswer} answer */
  _takeJobs(pair, answer) {
    for (const id of answer.cancel) {
      if (this._jobs.has(id)) this._stopCommand(id);
    }
    for (const job of answer.jobs) this._acceptJob(pair, job);
  }

  /** @param {PairState} pair @param {HostControlListenAnswer} answer */
  _handleListen(pair, answer) {
    this._takeJobs(pair, answer);
    const now = this._now();
    if (!answer.wants && this._pendingAsk !== null && this._pendingAsk.id === pair.id) {
      this._asked.set(pair.id, false);
      this._clearAsk();
    }
    if (answer.wants && allowedUntil(this._control, pair.id, now) === 0) {
      if (this._pendingAsk === null && this._asked.get(pair.id) !== true) this._startAsk(pair, answer.reason);
    }
  }

  /** @param {PairState} pair @param {HostControlJob} job */
  _acceptJob(pair, job) {
    if (this._seen.has(job.id)) return;
    if (this._control.mode === "off") return;
    if (allowedUntil(this._control, pair.id, this._now()) <= 0) return;
    this._seen.add(job.id);
    const info = { state: pair, job };
    this._jobs.set(job.id, info);
    const now = this._now();
    this.ran.value = addRan(this.ran.value, { id: job.id, command: job.command, at: now, code: null, reason: "" });
    void this._runJob(info);
  }

  /** @param {JobInfo} info */
  async _runJob(info) {
    const { state, job } = info;
    const start = /** @type {HostControlEvent} */ ({ id: job.id, kind: "start", data: "", code: 0, reason: "" });
    const reported = await this._reportEvents(state, [start]);
    if (!reported) {
      this._jobs.delete(job.id);
      this.ran.value = finishRan(this.ran.value, job.id, { code: -1, reason: "failed" });
      return;
    }
    if (state.closed || this._control.mode === "off" || allowedUntil(this._control, state.id, this._now()) <= 0) {
      this._jobs.delete(job.id);
      this.ran.value = finishRan(this.ran.value, job.id, { code: -1, reason: "stopped" });
      void this._reportEvents(state, [
        /** @type {HostControlEvent} */ ({ id: job.id, kind: "exit", data: "", code: -1, reason: "stopped" }),
      ]);
      return;
    }
    state.running.add(job.id);
    this._log("info", "control: a command ran");
    try {
      const result = this._backend().call.controlRun(job.id, job.command, job.stdin, job.timeoutMs);
      void Promise.resolve(result).catch((error) => this._runFailed(job.id, error));
    } catch (error) {
      this._runFailed(job.id, error);
    }
  }

  /** @param {string} id @param {unknown} error */
  _runFailed(id, error) {
    const info = this._jobs.get(id);
    if (info === undefined) return;
    this._log("warn", "control: could not run a command: " + messageOf(error));
    info.state.running.delete(id);
    this._jobs.delete(id);
    this.ran.value = finishRan(this.ran.value, id, { code: -1, reason: "failed" });
    this._log("info", "control: a command exited with code -1 (failed)");
    void this._reportEvents(info.state, [
      /** @type {HostControlEvent} */ ({ id, kind: "exit", data: "", code: -1, reason: "failed" }),
    ]);
  }

  /** @param {ControlEvent} value */
  _onControl(value) {
    const info = this._jobs.get(value.id);
    if (info === undefined) return;
    if (value.kind === "out" || value.kind === "err") {
      const event = /** @type {HostControlEvent} */ ({
        id: value.id,
        kind: value.kind,
        data: typeof value.data === "string" ? value.data : "",
        code: 0,
        reason: "",
      });
      void this._reportEvents(info.state, [event]);
      return;
    }
    if (value.kind !== "exit") return;
    const code = typeof value.code === "number" && Number.isFinite(value.code) ? value.code : -1;
    const reasons = ["", "timeout", "stopped", "too-much", "failed"];
    const reason = reasons.includes(value.reason) ? value.reason : "";
    info.state.running.delete(value.id);
    this._jobs.delete(value.id);
    this.ran.value = finishRan(this.ran.value, value.id, { code, reason });
    this._log("info", "control: a command exited with code " + String(code) + (reason.length > 0 ? " (" + reason + ")" : ""));
    void this._reportEvents(info.state, [
      /** @type {HostControlEvent} */ ({ id: value.id, kind: "exit", data: "", code, reason: /** @type {"" | "timeout" | "stopped" | "too-much" | "failed"} */ (reason) }),
    ]);
  }

  /** @param {PairState} state @param {HostControlEvent[]} events @returns {Promise<boolean>} */
  _reportEvents(state, events) {
    if (state.closed || state.client === null) return Promise.resolve(false);
    const promises = events.map(
      (event) =>
        new Promise((resolve) => {
          state.reportQueue.push({ event, resolve });
        }),
    );
    void this._pumpReport(state);
    if (promises.length === 1) return /** @type {Promise<boolean>} */ (promises[0]);
    return Promise.all(promises).then((answers) => answers.every((answer) => answer));
  }

  /** @param {PairState} state */
  async _pumpReport(state) {
    if (state.reporting) return;
    state.reporting = true;
    try {
      while (!state.closed && state.reportQueue.length > 0) {
        /** @type {ReportItem[]} */
        const batch = [];
        let size = 0;
        while (state.reportQueue.length > 0) {
          const item = /** @type {ReportItem} */ (state.reportQueue[0]);
          const length = item.event.data.length;
          if (length > REPORT_MAX_BASE64) {
            const cut = Math.max(4, Math.floor(REPORT_MAX_BASE64 / 4) * 4);
            const chunk = { ...item.event, data: item.event.data.slice(0, cut) };
            const rest = { ...item.event, data: item.event.data.slice(cut) };
            state.reportQueue[0] = { event: rest, resolve: item.resolve };
            batch.push({ event: /** @type {HostControlEvent} */ (chunk), resolve: null });
            size += chunk.data.length;
            break;
          }
          if (batch.length > 0 && size + length > REPORT_MAX_BASE64) break;
          state.reportQueue.shift();
          batch.push(item);
          size += length;
        }
        if (batch.length === 0) break;
        const ok = await this._sendReport(
          state,
          batch.map((item) => item.event),
        );
        for (const item of batch) if (item.resolve !== null) item.resolve(ok);
        if (!ok) {
          for (const item of state.reportQueue) if (item.resolve !== null) item.resolve(false);
          state.reportQueue = [];
          this._giveUp(state);
          break;
        }
      }
    } finally {
      state.reporting = false;
    }
  }

  /** @param {PairState} state @param {HostControlEvent[]} events @returns {Promise<boolean>} */
  async _sendReport(state, events) {
    if (state.closed || state.client === null) return false;
    const deadline = this._now() + REPORT_DEADLINE_MS;
    const batch = crypto.randomUUID();
    for (;;) {
      if (state.closed || state.client === null) return false;
      const client = state.client;
      try {
        const answer = await client.report(events, batch);
        for (const id of unknownOf(answer)) this._lost(id);
        return true;
      } catch (error) {
        if (!isConnectionFailure(error)) {
          this._log("warn", "control: could not report: " + messageOf(error));
          return false;
        }
        const remaining = deadline - this._now();
        if (remaining <= 0) {
          this._log("warn", "control: could not report: " + messageOf(error));
          return false;
        }
        await this._waitReport(state, Math.min(REPORT_RETRY_MS, remaining));
      }
    }
  }

  /**
   * The computer cannot be told what its commands do: stop them, since it takes them for lost.
   * @param {PairState} state
   */
  _giveUp(state) {
    for (const id of [...state.running]) {
      state.running.delete(id);
      this._jobs.delete(id);
      this._stopCommand(id);
      this.ran.value = finishRan(this.ran.value, id, { code: -1, reason: "failed" });
    }
  }

  /** @param {string} id */
  _lost(id) {
    const info = this._jobs.get(id);
    if (info === undefined) return;
    info.state.running.delete(id);
    this._jobs.delete(id);
    this._stopCommand(id);
    this.ran.value = finishRan(this.ran.value, id, { code: -1, reason: "stopped" });
  }

  /** @param {string} id */
  _stopCommand(id) {
    try {
      void Promise.resolve(this._backend().call.controlStop(id)).catch((error) =>
        this._log("warn", "control: could not stop a command: " + messageOf(error)),
      );
    } catch (error) {
      this._log("warn", "control: could not stop a command: " + messageOf(error));
    }
  }

  _stopAllCommands() {
    for (const pair of this._pairs.values()) pair.running.clear();
    try {
      void Promise.resolve(this._backend().call.controlStop("")).catch((error) =>
        this._log("warn", "control: could not stop commands: " + messageOf(error)),
      );
    } catch (error) {
      this._log("warn", "control: could not stop commands: " + messageOf(error));
    }
  }

  /** @param {PairState} pair */
  _stopPairCommands(pair) {
    const ids = [...pair.running];
    pair.running.clear();
    for (const id of ids) this._stopCommand(id);
  }

  /** @param {number} ms */
  _hold(ms) {
    if (this._lastHold === ms) return;
    this._lastHold = ms;
    try {
      void Promise.resolve(this._backend().call.controlHold(ms)).catch((error) =>
        this._log("warn", "control: could not hold the phone awake: " + messageOf(error)),
      );
    } catch (error) {
      this._log("warn", "control: could not hold the phone awake: " + messageOf(error));
    }
  }

  _updateHold() {
    const now = this._now();
    let ms = 0;
    if (this._control.mode === "anywhere") ms = Math.max(ms, this._control.until - now);
    for (const id of Object.keys(this._control.allowed)) ms = Math.max(ms, allowedUntil(this._control, id, now) - now);
    this._hold(ms > 0 ? Math.min(ms, CONTROL_HOUR_MS) : 0);
  }

  _scheduleEnds() {
    if (this._endedTimer !== null) {
      this._timers.clearTimeout(this._endedTimer);
      this._endedTimer = null;
    }
    const now = this._now();
    let next = 0;
    if (this._control.mode === "anywhere" && this._control.until > now) next = this._control.until;
    for (const end of Object.values(this._control.allowed)) {
      if (end > now && (next === 0 || end < next)) next = end;
    }
    if (next === 0) return;
    this._endedTimer = this._timers.setTimeout(() => {
      this._endedTimer = null;
      this._onEnds();
    }, Math.max(1, next - now));
  }

  _onEnds() {
    if (!this._connected) return;
    const now = this._now();
    const { state, endedMode, endedAllowed } = expireState(this._control, now);
    if (!endedMode && endedAllowed.length === 0) {
      this._scheduleEnds();
      this._publishActive();
      this._updateHold();
      return;
    }
    if (endedMode) {
      this._control = emptyState();
      this._saveState();
      this._clearAsk();
      this._stopAllCommands();
      for (const pair of [...this._pairs.values()]) {
        pair.closed = true;
        this._kick(pair);
        this._clearPairTimers(pair);
        this._shutdownClient(pair);
      }
      this._pairs.clear();
      this._publish();
      return;
    }
    for (const id of endedAllowed) {
      const pair = this._pairs.get(id);
      if (pair === undefined) continue;
      this._asked.set(id, false);
      this._stopPairCommands(pair);
      this._stopPairHost(pair);
      this._kick(pair);
    }
    this._control = state;
    this._saveState();
    this._publish();
  }

  /** @param {PairState} pair */
  _stopPairHost(pair) {
    const client = pair.client;
    if (client === null) return;
    try {
      void Promise.resolve(client.stop()).catch((error) =>
        this._log("warn", "control: could not tell the host to stop: " + messageOf(error)),
      );
    } catch (error) {
      this._log("warn", "control: could not tell the host to stop: " + messageOf(error));
    }
  }

  _publish() {
    this.mode.value = this._control.mode;
    this.until.value = this._control.mode === "anywhere" ? this._control.until : 0;
    this._publishActive();
    this._updateHold();
    this._scheduleEnds();
  }

  _publishActive() {
    const now = this._now();
    /** @type {ActiveControl | null} */
    let active = null;
    if (this._control.mode !== "off") {
      for (const id of Object.keys(this._control.allowed)) {
        const end = allowedUntil(this._control, id, now);
        if (end <= 0) continue;
        const pair = this._pairs.get(id);
        const name = pair !== undefined && pair.pairing.hostName.length > 0 ? pair.pairing.hostName : id;
        active = { id, name, computer: name, until: end };
        break;
      }
    }
    this.active.value = active;
    this._updateSign(active !== null);
    this._updateNotice(active);
  }

  /** @param {boolean} on */
  _updateSign(on) {
    if (this._signOn === on) return;
    this._signOn = on;
    const api = this._permissionSign();
    if (on) api.started("system:control", text("shell.statusbar.control", "Controlled by your computer"), "system:control");
    else api.stopped("system:control", "system:control");
  }

  /** @param {ActiveControl | null} active */
  _updateNotice(active) {
    const key = active === null ? "" : active.id + "\u0000" + active.name;
    if (key === this._activeNoticeKey) return;
    if (this._activeNoticeId !== null) {
      this._dismiss(this._activeNoticeId);
      this._activeNoticeId = null;
    }
    this._activeNoticeKey = key;
    if (active === null) return;
    this._activeNoticeId = this._notify({
      app: NOTICE_APP,
      appName: NOTICE_APP_NAME,
      title: text("settings.ai.controlNotice", "Controlled by {name}", { name: active.name }),
      text: "",
      actions: [{ label: text("settings.ai.controlStop", "Stop"), run: () => void this.stop(), primary: true }],
    });
  }

  /** @param {PairState} pair @param {string} reason */
  _startAsk(pair, reason) {
    const now = this._now();
    const until = nextAllowUntil(this._control, pair.id, now);
    if (until <= 0) return;
    const name = (pair.pairing.hostName.length > 0 ? pair.pairing.hostName : pair.id).slice(0, ASK_TEXT_MAX);
    const ask = { id: pair.id, name, computer: name, reason: reason.slice(0, ASK_TEXT_MAX), until };
    this._pendingAsk = ask;
    this._askNoticed = false;
    this._asked.set(pair.id, true);
    this._presentAsk();
  }

  _presentAsk() {
    const ask = this._pendingAsk;
    if (ask === null) {
      this.asking.value = null;
      this._dismissAskNotice();
      return;
    }
    if (lock.locked.value) {
      this.asking.value = null;
      if (!this._askNoticed) {
        this._askNoticed = true;
        this._askNoticeId = this._notify({
          app: NOTICE_APP,
          appName: NOTICE_APP_NAME,
          title: text("settings.ai.controlAskNotice", "{name} wants to control this phone", { name: ask.name }),
          text: ask.reason,
        });
      }
      return;
    }
    this.asking.value = ask;
    this._dismissAskNotice();
  }

  _dismissAskNotice() {
    if (this._askNoticeId === null) return;
    this._dismiss(this._askNoticeId);
    this._askNoticeId = null;
  }

  _clearAsk() {
    this._pendingAsk = null;
    this._askNoticed = false;
    this.asking.value = null;
    this._dismissAskNotice();
  }

  /** @param {string} value */
  setMode(value) {
    if (!this._enabled()) return;
    const mode = modeOf(value);
    if (mode === "off") {
      this._turnOff();
      return;
    }
    this._control = chooseMode(this._control, mode, this._now());
    this._saveState();
    if (this._pairs.size === 0) {
      if (this._pairingList.length > 0) this._reconcile(this._pairingList);
      else void this._refreshPairings();
    }
    for (const pair of this._pairs.values()) if (!pair.listening && !pair.closed) void this._listenLoop(pair);
    this._kickAll();
    this._publish();
  }

  /** The next mode, as Quick settings' button asks; behind the lock it only turns control off. */
  cycleMode() {
    this.setMode(lock.locked.peek() ? "off" : modeAfter(this.mode.peek()));
  }

  /** Stop ends the running commands and turns control off. */
  stop() {
    if (!this._enabled()) return;
    this._turnOff();
  }

  _turnOff() {
    this._control = emptyState();
    this._saveState();
    this._clearAsk();
    this._stopAllCommands();
    for (const pair of [...this._pairs.values()]) {
      pair.closed = true;
      this._kick(pair);
      this._clearPairTimers(pair);
      this._shutdownClient(pair);
    }
    this._pairs.clear();
    this._asked.clear();
    this._publish();
  }

  /** Allow the computer asking, at most an hour and never past Anywhere's end. */
  allow() {
    if (!this._enabled() || lock.locked.value) return;
    const ask = this._pendingAsk;
    if (ask === null) return;
    const now = this._now();
    const next = allowPairing(this._control, ask.id, now);
    const end = next.allowed[ask.id] ?? 0;
    if (end <= now) {
      this._clearAsk();
      this._onEnds();
      return;
    }
    this._control = next;
    this._saveState();
    this._asked.set(ask.id, false);
    this._clearAsk();
    const pair = this._pairs.get(ask.id);
    if (pair !== undefined && !pair.listening && !pair.closed) void this._listenLoop(pair);
    this._kickAll();
    this._publish();
  }

  /** The person said no: tell the host to fail what it asked and turn nothing on. */
  refuse() {
    if (!this._enabled()) return;
    const ask = this._pendingAsk;
    if (ask === null) return;
    const id = ask.id;
    this._asked.set(id, false);
    this._clearAsk();
    const pair = this._pairs.get(id);
    if (pair !== undefined) {
      if (pair.client !== null) {
        void Promise.resolve(pair.client.refuse()).catch((error) =>
          this._log("warn", "control: could not refuse: " + messageOf(error)),
        );
      }
      this._kick(pair);
    }
    this._kickAll();
  }

  /** The person closed the question: not now, asked again only on a new request after a minute. */
  dismissAsk() {
    if (!this._enabled()) return;
    const ask = this._pendingAsk;
    if (ask === null) return;
    const id = ask.id;
    this._asked.set(id, true);
    this._clearAsk();
    const pair = this._pairs.get(id);
    if (pair === undefined) return;
    if (pair.cooldownTimer !== null) this._timers.clearTimeout(pair.cooldownTimer);
    pair.cooldownTimer = this._timers.setTimeout(() => {
      pair.cooldownTimer = null;
      if (this._pendingAsk !== null && this._pendingAsk.id === id) return;
      this._asked.set(id, false);
      this._kick(pair);
    }, ASK_COOLDOWN_MS);
    this._kick(pair);
  }

  /** @param {"allow" | "refuse" | "dismiss"} choice */
  answer(choice) {
    if (choice === "allow") this.allow();
    else if (choice === "refuse") this.refuse();
    else this.dismissAsk();
  }

  _shutdown() {
    this._refreshToken += 1;
    if (this._endedTimer !== null) {
      this._timers.clearTimeout(this._endedTimer);
      this._endedTimer = null;
    }
    this._clearAsk();
    if (this._activeNoticeId !== null) {
      this._dismiss(this._activeNoticeId);
      this._activeNoticeId = null;
    }
    this._activeNoticeKey = "";
    this._updateSign(false);
    for (const pair of [...this._pairs.values()]) {
      pair.closed = true;
      this._kick(pair);
      this._clearPairTimers(pair);
      const client = pair.client;
      pair.client = null;
      if (client !== null) void Promise.resolve().then(() => client.close()).catch(() => undefined);
    }
    if (this._jobs.size > 0) this._stopAllCommands();
    this._pairs.clear();
    this._jobs.clear();
    this._asked.clear();
    this._pendingAsk = null;
    this.active.value = null;
    if (this._lastHold !== null && this._lastHold !== 0) this._hold(0);
    this._lastHold = null;
  }
}

export default new PhoneControl();
