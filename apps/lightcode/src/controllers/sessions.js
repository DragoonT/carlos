/**
 * @file Lightcode's data controller: the paired computers and their sessions from the host API,
 * one open session's polled transcript, the waiting request merged from the snapshot, and the
 * table's small state (the selected row, open tool disclosures, composer text and panel).
 * It calls `computer.computers`, `computer.sessions`, `computer.transcript`, `computer.send` and
 * `computer.answer`, plus `apps.open` to reach Settings › AI.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { env } from "@lightstart/light/env";
import { whenCarlos } from "@carlos/host";
import {
  answerBody,
  findComputer,
  findSession,
  isEnded,
  isGrantRefusal,
  listOf,
  numberOf,
  parseAnswer,
  parseComputer,
  parseLimits,
  parseRequest,
  parseSendAnswer,
  parseSession,
  parseTranscriptWindow,
  recordOf,
  requestFor as requestForSession,
  stringOf,
} from "../lib/sessions.js";

/** @import { Computer, OpenRequest, SessionSummary, TranscriptWindow } from "../lib/sessions.js" */

/**
 * @typedef {{ request: (method: string, args?: unknown[]) => Promise<unknown>, on: (name: string, fn: (value: unknown) => void) => () => void }} HostClient
 */

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

class Sessions extends Controller {
  /** @type {import("@lightstart/light/signals").Signal<Computer[]>} */
  computers = signal(/** @type {Computer[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<SessionSummary[]>} */
  sessions = signal(/** @type {SessionSummary[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<OpenRequest[]>} */
  requests = signal(/** @type {OpenRequest[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  generatedMs = signal(0);
  /** @type {import("@lightstart/light/signals").Signal<"loading" | "ready" | "empty" | "error" | "grant">} */
  status = signal(/** @type {"loading" | "ready" | "empty" | "error" | "grant"} */ ("loading"));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  errorText = signal("");
  /** @type {import("@lightstart/light/signals").Signal<TranscriptWindow | null>} */
  transcript = signal(/** @type {TranscriptWindow | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  transcriptLoading = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  transcriptError = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  transcriptKey = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  composerText = signal("");
  /** @type {import("@lightstart/light/signals").Signal<Set<string>>} */
  openRows = signal(/** @type {Set<string>} */ (new Set()));
  /** @type {import("@lightstart/light/signals").Signal<Set<string>>} */
  openEarlier = signal(/** @type {Set<string>} */ (new Set()));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  dismissedRequest = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  sending = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  sendError = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  sendNotice = signal("");
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  answering = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  answerError = signal("");
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  answerErrorId = signal("");
  /** @type {import("@lightstart/light/signals").Signal<number>} */
  width = signal(env.width);
  /** @type {import("@lightstart/light/signals").Computed<boolean>} */
  compact = computed(() => this.width.value < 600);

  /** @type {HostClient | null} */
  _host = null;
  /** @type {ReturnType<typeof setInterval> | null} */
  _listTimer = null;
  /** @type {ReturnType<typeof setInterval> | null} */
  _transcriptTimer = null;
  /** @type {(() => void) | null} */
  _stopEvents = null;
  /** @type {Map<string, TranscriptWindow>} */
  _cache = new Map();
  _listBusy = false;
  _transcriptBusy = false;

  constructor() {
    super("sessions");
  }

  connected() {
    this.status.value = "loading";
    this.errorText.value = "";
    this.computers.value = [];
    this.sessions.value = [];
    this.requests.value = [];
    this.generatedMs.value = 0;
    this.transcript.value = null;
    this.transcriptLoading.value = false;
    this.transcriptError.value = "";
    this.transcriptKey.value = "";
    this.composerText.value = "";
    this.openRows.value = new Set();
    this.openEarlier.value = new Set();
    this.dismissedRequest.value = "";
    this.sending.value = false;
    this.sendError.value = "";
    this.sendNotice.value = "";
    this.answering.value = false;
    this.answerError.value = "";
    this.answerErrorId.value = "";
    this._cache.clear();
    this._listBusy = false;
    this._transcriptBusy = false;
    this.$own(env.subscribe((snapshot) => {
      this.width.value = snapshot.width;
    }));
    void this._start();
    return null;
  }

  disconnected() {
    if (this._listTimer !== null) clearInterval(this._listTimer);
    if (this._transcriptTimer !== null) clearInterval(this._transcriptTimer);
    this._listTimer = null;
    this._transcriptTimer = null;
    if (this._stopEvents !== null) this._stopEvents();
    this._stopEvents = null;
    return null;
  }

  /** @returns {Promise<void>} */
  async _start() {
    const host = await this.host();
    if (host === null) {
      this.status.value = "error";
      this.errorText.value = "No carlOS host is on this page.";
      return;
    }
    this._stopEvents = host.on("computer.sessions", () => {
      void this.refresh();
    });
    await this.refresh();
    if (this._listTimer !== null) clearInterval(this._listTimer);
    if (this._transcriptTimer !== null) clearInterval(this._transcriptTimer);
    this._listTimer = setInterval(() => {
      void this.refresh();
    }, 5000);
    this._transcriptTimer = setInterval(() => {
      this._pollTranscript();
    }, 1000);
  }

  /**
   * carlOS's client, or the development stand-in in a tab opened on its own.
   * @returns {Promise<HostClient | null>}
   */
  async host() {
    if (this._host !== null) return this._host;
    const dev = Reflect.get(globalThis, "__lightcodeDev");
    if (dev !== null && typeof dev === "object") {
      this._host = /** @type {HostClient} */ (dev);
      return this._host;
    }
    const carlos = await whenCarlos();
    if (carlos === null) return null;
    this._host = /** @type {HostClient} */ (/** @type {unknown} */ (carlos));
    return this._host;
  }

  /** Refresh the computers, sessions and open requests from the host. @returns {Promise<void>} */
  async refresh() {
    if (this._listBusy) return;
    this._listBusy = true;
    try {
      const host = await this.host();
      if (host === null) {
        this.status.value = "error";
        this.errorText.value = "No carlOS host is on this page.";
        return;
      }
      /** @type {unknown} */
      let rawComputers;
      try {
        rawComputers = await host.request("computer.computers", []);
      } catch (error) {
        if (isGrantRefusal(error)) {
          this.status.value = "grant";
          this.errorText.value = "";
          return;
        }
        this.status.value = "error";
        this.errorText.value = messageOf(error);
        return;
      }
      const listed = [];
      for (const raw of listOf(rawComputers)) {
        const computer = parseComputer(raw);
        if (computer !== null) listed.push(computer);
      }
      this.computers.value = listed;
      if (listed.length === 0) {
        this.sessions.value = [];
        this.requests.value = [];
        this.generatedMs.value = 0;
        this.status.value = "empty";
        this.errorText.value = "";
        return;
      }
      /** @type {unknown} */
      let rawSnapshot;
      try {
        rawSnapshot = await host.request("computer.sessions", [{}]);
      } catch (error) {
        if (isGrantRefusal(error)) {
          this.status.value = "grant";
          this.errorText.value = "";
          return;
        }
        this.status.value = "error";
        this.errorText.value = messageOf(error);
        return;
      }
      const snapshot = recordOf(rawSnapshot);
      if (snapshot === null) {
        this.status.value = "error";
        this.errorText.value = "The AI host answered no snapshot.";
        return;
      }
      const snapshotComputers = [];
      for (const raw of listOf(snapshot["computers"])) {
        const record = recordOf(raw);
        if (record !== null) snapshotComputers.push(record);
      }
      /** @type {Computer[]} */
      const mergedComputers = [];
      /** @type {SessionSummary[]} */
      const mergedSessions = [];
      /** @type {OpenRequest[]} */
      const mergedRequests = [];
      const seen = new Set();
      /**
       * @param {Computer} computer
       * @param {Record<string, unknown> | null} fromSnapshot
       */
      const collect = (computer, fromSnapshot) => {
        seen.add(computer.id);
        const online = computer.online && (fromSnapshot === null ? true : fromSnapshot["online"] !== false);
        const lastSeenMs = numberOf(fromSnapshot?.["lastSeenMs"]) || computer.lastSeenMs;
        const error = stringOf(fromSnapshot?.["error"]) || computer.error;
        const previousComputer = this.computers.value.find((entry) => entry.id === computer.id);
        const limits = fromSnapshot === null ? previousComputer?.limits ?? [] : parseLimits(fromSnapshot["limits"]);
        mergedComputers.push({ ...computer, online, lastSeenMs, error, limits });
        const previousSessions = this.sessions.value.filter((entry) => entry.computer === computer.id);
        const previousRequests = this.requests.value.filter((entry) => entry.computer === computer.id);
        if (fromSnapshot === null && !online) {
          mergedSessions.push(...previousSessions);
          mergedRequests.push(...previousRequests);
          return;
        }
        const rawSessions = fromSnapshot === null ? [] : listOf(fromSnapshot["sessions"]);
        for (const raw of rawSessions) {
          const parsed = parseSession(raw);
          if (parsed === null) continue;
          mergedSessions.push({ ...parsed, computer: parsed.computer || computer.id });
        }
        const rawRequests = fromSnapshot === null ? [] : listOf(fromSnapshot["requests"]);
        for (const raw of rawRequests) {
          const parsed = parseRequest(raw, computer.id);
          if (parsed !== null) mergedRequests.push(parsed);
        }
      };
      for (const computer of listed) {
        const fromSnapshot = snapshotComputers.find((record) => stringOf(record["id"]) === computer.id) ?? null;
        collect(computer, fromSnapshot);
      }
      for (const record of snapshotComputers) {
        const id = stringOf(record["id"]);
        if (id.length === 0 || seen.has(id)) continue;
        const computer = parseComputer(record);
        if (computer !== null) collect(computer, record);
      }
      this.computers.value = mergedComputers;
      this.sessions.value = mergedSessions;
      this.requests.value = mergedRequests;
      this.generatedMs.value = numberOf(snapshot["generatedMs"]) || Date.now();
      this.status.value = "ready";
      this.errorText.value = "";
    } catch (error) {
      this.status.value = "error";
      this.errorText.value = messageOf(error);
    } finally {
      this._listBusy = false;
    }
  }

  /**
   * @param {string} computer
   * @param {string} key
   * @returns {SessionSummary | null}
   */
  findSession(computer, key) {
    return findSession(this.sessions.value, computer, key);
  }

  /**
   * @param {string} id
   * @returns {Computer | null}
   */
  findComputer(id) {
    return findComputer(this.computers.value, id);
  }

  /**
   * The open request on `session`, when there is one.
   * @param {SessionSummary} session
   * @returns {OpenRequest | null}
   */
  requestFor(session) {
    return requestForSession(session, this.requests.value);
  }

  /**
   * @param {string} computer
   * @param {string} key
   */
  showSession(computer, key) {
    const id = computer + "\n" + key;
    if (this.transcriptKey.value === id) {
      if (this.transcript.value === null) void this._loadTranscript(computer, key, "", true);
      return;
    }
    this.transcriptKey.value = id;
    this.dismissedRequest.value = "";
    this.transcriptError.value = "";
    this.sendError.value = "";
    this.sendNotice.value = "";
    this.answerError.value = "";
    this.answerErrorId.value = "";
    const cached = this._cache.get(id);
    this.transcript.value = cached === undefined ? null : cached;
    this.transcriptLoading.value = cached === undefined;
    void this._loadTranscript(computer, key, "", true);
  }

  leaveSession() {
    this.transcriptKey.value = "";
    this.transcript.value = null;
    this.transcriptLoading.value = false;
    this.transcriptError.value = "";
  }

  _pollTranscript() {
    const id = this.transcriptKey.value;
    if (id.length === 0) return;
    const [computer, key] = id.split("\n");
    if (computer === undefined || key === undefined || computer.length === 0 || key.length === 0) return;
    const computerRow = this.findComputer(computer);
    if (computerRow !== null && !computerRow.online) return;
    const session = this.findSession(computer, key);
    if (session !== null && isEnded(session)) return;
    void this._loadTranscript(computer, key, "", true);
  }

  /**
   * @param {string} computer
   * @param {string} key
   * @param {string} before
   * @param {boolean} replace
   * @returns {Promise<void>}
   */
  async _loadTranscript(computer, key, before, replace) {
    const id = computer + "\n" + key;
    if (!replace && this._transcriptBusy) return;
    if (replace) {
      while (this._transcriptBusy) await new Promise((resolve) => setTimeout(resolve, 10));
      this._transcriptBusy = true;
    }
    try {
      const host = await this.host();
      if (host === null) {
        if (this.transcriptKey.value === id && this.transcript.value === null)
          this.transcriptError.value = "No carlOS host is on this page.";
        this.transcriptLoading.value = false;
        return;
      }
      /** @type {Record<string, unknown>} */
      const request = { computer, target: key, limit: 80 };
      if (before.length > 0) request["before"] = before;
      /** @type {unknown} */
      let answer;
      try {
        answer = await host.request("computer.transcript", [request]);
      } catch (error) {
        if (this.transcriptKey.value !== id) return;
        if (this.transcript.value === null) this.transcriptError.value = messageOf(error);
        this.transcriptLoading.value = false;
        return;
      }
      if (this.transcriptKey.value !== id) return;
      const window = parseTranscriptWindow(answer);
      if (window === null) {
        if (this.transcript.value === null) this.transcriptError.value = "The transcript answer was malformed.";
        this.transcriptLoading.value = false;
        return;
      }
      if (!replace) {
        const current = this.transcript.value;
        if (current === null) this.transcript.value = window;
        else
          this.transcript.value = {
            revision: current.revision,
            seq: current.seq,
            rows: [...window.rows, ...current.rows],
            hasMore: window.hasMore,
            lastRowId: current.lastRowId,
          };
      } else {
        const current = this.transcript.value;
        const same =
          current !== null &&
          current.revision === window.revision &&
          current.seq === window.seq &&
          current.lastRowId === window.lastRowId &&
          current.rows.length === window.rows.length;
        if (!same) this.transcript.value = window;
        if (window.rows.length > 0) {
          this._cache.set(id, { ...window, rows: window.rows.slice(-200) });
          if (this._cache.size > 20) {
            const oldest = this._cache.keys().next().value;
            if (typeof oldest === "string") this._cache.delete(oldest);
          }
        }
      }
      this.transcriptError.value = "";
      this.transcriptLoading.value = false;
    } finally {
      if (replace) this._transcriptBusy = false;
    }
  }

  /** Load the page before the oldest row currently shown. @returns {Promise<void>} */
  async loadOlder() {
    const id = this.transcriptKey.value;
    if (id.length === 0) return;
    const current = this.transcript.value;
    if (current === null || !current.hasMore || current.rows.length === 0) return;
    const [computer, key] = id.split("\n");
    if (computer === undefined || key === undefined) return;
    await this._loadTranscript(computer, key, current.rows[0].id, false);
  }

  /** @param {string} id */
  toggleRow(id) {
    const next = new Set(this.openRows.value);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.openRows.value = next;
  }

  /** @param {string} id @returns {boolean} */
  isRowOpen(id) {
    return this.openRows.value.has(id);
  }

  /** @param {string} computer */
  toggleEarlier(computer) {
    const next = new Set(this.openEarlier.value);
    if (next.has(computer)) next.delete(computer);
    else next.add(computer);
    this.openEarlier.value = next;
  }

  /** @param {string} computer @returns {boolean} */
  isEarlierOpen(computer) {
    return this.openEarlier.value.has(computer);
  }

  /** @param {string} value */
  setComposerText(value) {
    this.composerText.value = value;
  }

  /** Send the composer's text to the open session. @returns {Promise<void>} */
  async send() {
    if (this.sending.value) return;
    const id = this.transcriptKey.value;
    if (id.length === 0) return;
    const [computer, key] = id.split("\n");
    if (computer === undefined || key === undefined || computer.length === 0 || key.length === 0) return;
    const text = this.composerText.value.trim();
    if (text.length === 0) {
      this.sendError.value = "Type a message first.";
      return;
    }
    this.sending.value = true;
    this.sendError.value = "";
    this.sendNotice.value = "";
    try {
      const host = await this.host();
      if (host === null) {
        this.sendError.value = "No carlOS host is on this page.";
        return;
      }
      /** @type {unknown} */
      let raw;
      try {
        raw = await host.request("computer.send", [{ computer, target: key, text }]);
      } catch (error) {
        this.sendError.value = messageOf(error) || "The message was not sent.";
        return;
      }
      const answer = parseSendAnswer(raw);
      if (!answer.delivered && !answer.queued) {
        this.sendError.value = answer.why || "The message was not sent.";
        return;
      }
      this.composerText.value = "";
      if (answer.queued) this.sendNotice.value = "Message queued.";
      await this._loadTranscript(computer, key, "", true);
      void this.refresh();
    } finally {
      this.sending.value = false;
    }
  }

  /**
   * Answer an open request with one panel action.
   * @param {OpenRequest} request
   * @param {{ state?: string, choice?: string, answers?: Array<{ question: string, labels: string[], text: string }>, message?: string }} action
   * @returns {Promise<void>}
   */
  async answer(request, action) {
    if (this.answering.value) return;
    if (action.answers !== undefined) {
      const has = action.answers.some(
        (entry) => entry.labels.length > 0 || entry.text.trim().length > 0,
      );
      if (!has) {
        this.answerErrorId.value = request.id;
        this.answerError.value = "Choose an option or type an answer.";
        return;
      }
    }
    this.answering.value = true;
    this.answerError.value = "";
    this.answerErrorId.value = "";
    try {
      const host = await this.host();
      if (host === null) {
        this._setAnswerError(request.id, "No carlOS host is on this page.");
        return;
      }
      /** @type {unknown} */
      let raw;
      try {
        raw = await host.request("computer.answer", [{ computer: request.computer, ...answerBody(request, action) }]);
      } catch (error) {
        this._setAnswerError(request.id, messageOf(error) || "The answer was not sent.");
        return;
      }
      const answer = parseAnswer(raw);
      if (!answer.ok) {
        this._setAnswerError(request.id, answer.why || "The answer was not sent.");
        return;
      }
      this.dismissedRequest.value = "";
      await this.refresh();
      const id = this.transcriptKey.value;
      if (id === request.computer + "\n" + request.session)
        await this._loadTranscript(request.computer, request.session, "", true);
    } finally {
      this.answering.value = false;
    }
  }

  /** @param {string} id @param {string} text */
  _setAnswerError(id, text) {
    this.answerErrorId.value = id;
    this.answerError.value = text;
  }

  /** Open Settings › AI to pair a computer or check the AI host. @returns {Promise<void>} */
  async openSettings() {
    const host = await this.host();
    if (host === null) return;
    try {
      await host.request("apps.open", ["settings", "/ai"]);
    } catch {}
  }
}

export default new Sessions();
