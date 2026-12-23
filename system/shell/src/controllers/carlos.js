/**
 * @file Carlos, the assistant asked by holding the mustache: the face's state and one turn of the
 * loop. The controller holds what the face draws (the phase, the words heard, the steps, the answer,
 * the pending confirmation and the undo), runs `runTurn` with Carlos's tools and the shell's
 * environment, and lets the face's Send or Change answer a confirmation. The microphone and the
 * page's elements belong to the face, which hands this controller a voice and a model.
 */
import { Controller } from "@lightstart/light/controller/class";
import { effect, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { READING_NAMES } from "@carlos/models/device.ts";
import { things } from "@carlos/models/things.ts";
import { createTurnControl, hostModel, pairedHostModel, runTool, runTurn, toolNamed, undoSteps } from "@carlos/ai";
import carry from "./carry.js";
import navigation from "./navigation.js";
import permissions from "./permissions.js";
import { act } from "../lib/actions.js";
import { backend, isNative } from "../lib/backend/index.js";
import { relayFetch } from "../lib/carlos-relay.js";
import carlosSpeech from "../lib/carlos-speech.js";
import { confirmSpeech } from "../lib/carlos-confirm.js";
import { frontContext } from "../lib/tools-front.js";
import { correctionPlan } from "../lib/carlos-correct.js";
import { endedSteps, takeOverNote } from "../lib/carlos-work.js";
import tools from "./tools.js";

/** @import { Thing as CarriedThing } from "./carry.js" */
/** @import { Environment, Model, PairedHostModelOptions, Pointed, RunTool, StepRecord, Tool, ToolSource, TurnEvent } from "@carlos/ai" */
/** @import { KeyPair } from "@carlos/pair" */
/** @import { PairingRecord } from "../lib/carlos-keys.js" */
/** @import { Voice } from "../attach/carlos-voice.js" */

/** @typedef {"idle" | "listening" | "heard" | "working" | "paused" | "confirm" | "done" | "stopped" | "cancelled" | "error"} Phase */
/** @typedef {{ url: string, token: string, agent: "claude" | "opencode", system?: string }} Config */
/** @typedef {{ sayAnswer: (text: string) => Promise<void> | void, stop: () => void }} Speech */
/** @typedef {Extract<TurnEvent, { type: "step" }>} Step */
/** @typedef {{
 *   model?: Model,
 *   makeModel?: (config: Config) => Model,
 *   makePairedModel?: (options: PairedHostModelOptions) => Model,
 *   pairing?: () => Promise<PairingRecord | null>,
 *   phoneKey?: () => Promise<KeyPair>,
 *   env?: Environment,
 *   tools?: () => Promise<Tool[]>,
 *   voice?: Voice | null,
 *   speech?: Speech,
 *   config?: Config,
 *   language?: () => string,
 *   locked?: () => boolean,
 *   textDefault?: boolean,
 * }} Options */

/** The same input, as JSON, for matching a step's running and done events. @param {unknown} a @param {unknown} b @returns {boolean} */
const sameInput = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** @type {RunTool} */
const refuseTool = async () => ({ text: "No tools here.", isError: true });

/** What was pointed at as a turn tells it: no places on the screen. @param {CarriedThing} thing @returns {Pointed} */
const pointedOf = (thing) => ({
  owner: thing.owner,
  chain: thing.answer.chain.map(({ box: _box, ...level }) => level),
});

/** A choice kept on the phone, or "" when there is nowhere to keep it. @param {string} key @returns {string} */
const stored = (key) => {
  try {
    return globalThis.localStorage?.getItem(key) ?? "";
  } catch {
    return "";
  }
};

/** @param {string} key @param {string} value @returns {void} */
const store = (key, value) => {
  try {
    globalThis.localStorage?.setItem(key, value);
  } catch {}
};

class Carlos extends Controller {
  /** @type {import("@lightstart/light/signals").Signal<Phase>} */
  phase = signal(/** @type {Phase} */ ("idle"));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  heard = signal("");
  /** @type {import("@lightstart/light/signals").Signal<Step[]>} */
  steps = signal(/** @type {Step[]} */ ([]));
  /** The turn's steps as the loop recorded them (what ran, where, and its undo). @type {import("@lightstart/light/signals").Signal<StepRecord[]>} */
  records = signal(/** @type {StepRecord[]} */ ([]));
  /** Whether the last turn failed because the computer did not answer. @type {import("@lightstart/light/signals").Signal<boolean>} */
  unreachable = signal(false);
  /** Whether the turn is waiting on the person's Continue. @type {import("@lightstart/light/signals").Signal<boolean>} */
  paused = signal(false);
  /** Whether the person has taken the app over while Carlos waits. @type {import("@lightstart/light/signals").Signal<boolean>} */
  over = signal(false);
  /** What the person told him while paused, shown on the strip briefly. @type {import("@lightstart/light/signals").Signal<string>} */
  note = signal("");
  /** Whether the microphone is taking a note for a paused turn rather than a new request. @type {import("@lightstart/light/signals").Signal<boolean>} */
  telling = signal(false);
  /** The line of the face being corrected, by its id. @type {import("@lightstart/light/signals").Signal<string>} */
  editing = signal("");
  /** The lines the person corrected, marked "you" in the face. @type {import("@lightstart/light/signals").Signal<string[]>} */
  yours = signal(/** @type {string[]} */ ([]));
  /** Corrected step lines carried into the turn going on. @type {import("@lightstart/light/signals").Signal<{ tool: string, text: string }[]>} */
  marked = signal(/** @type {{ tool: string, text: string }[]} */ ([]));
  /** Steps that could not be undone when the person undid the turn. @type {import("@lightstart/light/signals").Signal<StepRecord[]>} */
  couldNot = signal(/** @type {StepRecord[]} */ ([]));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  answer = signal("");
  /** @type {import("@lightstart/light/signals").Signal<{ tool: string, input: unknown, source?: ToolSource } | null>} */
  pending = signal(/** @type {{ tool: string, input: unknown, source?: ToolSource } | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  answeredBy = signal("");
  /** The front app's or site's name, "" when none. @type {import("@lightstart/light/signals").Signal<string>} */
  where = signal("");
  /** @type {import("@lightstart/light/signals").Signal<{ tool: string, input: unknown } | null>} */
  undo = signal(/** @type {{ tool: string, input: unknown } | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  error = signal("");
  /** Whether the face offers a text field instead of the microphone. @type {import("@lightstart/light/signals").Signal<boolean>} */
  typed = signal(false);
  /** Whether the phone could record the last time it was asked to: false offers Send in the microphone's place. @type {import("@lightstart/light/signals").Signal<boolean>} */
  hears = signal(true);
  /** The paired computer's name, or empty when none is paired. @type {import("@lightstart/light/signals").Signal<string>} */
  paired = signal("");
  /** Which agent on the paired computer answers. @type {import("@lightstart/light/signals").Signal<"claude" | "opencode">} */
  agent = signal(/** @type {"claude" | "opencode"} */ ("claude"));

  /** @type {Model | null} */
  _model = null;
  /** @type {((config: Config) => Model) | null} */
  _makeModel = null;
  /** @type {((options: PairedHostModelOptions) => Model) | null} */
  _makePairedModel = null;
  /** @type {(() => Promise<PairingRecord | null>) | null} */
  _pairingFn = null;
  /** @type {(() => Promise<KeyPair>) | null} */
  _phoneKeyFn = null;
  /** @type {PairingRecord | null} */
  _pairing = null;
  _pairingRead = false;
  /** @type {Environment | null} */
  _env = null;
  /** The turn's tools, read again by the loop after every call: Carlos's own and the frames' (WebMCP). @type {(() => Promise<Tool[]>) | null} */
  _tools = null;
  /** @type {Voice | null} */
  _voice = null;
  /** @type {Speech} */
  _speech = carlosSpeech;
  /** @type {Config | null} */
  _config = null;
  /** @type {Model | null} */
  _hostModel = null;
  /** @type {(() => string) | null} */
  _language = null;
  /** @type {(() => boolean) | null} */
  _lockedFn = null;
  _locked = false;
  _textDefault = false;
  _turn = 0;
  /** @type {((yes: boolean) => void) | null} */
  _confirm = null;
  /** @type {AbortController | null} */
  _abort = null;
  /** @type {ReturnType<typeof createTurnControl> | null} */
  _control = null;
  _stopping = false;
  /** The tools the loop last read, for recording a frame tool's run. @type {Tool[]} */
  _lastTools = [];
  /** The apps told Carlos is acting in them this turn. @type {{ task: string, apps: Set<string> } | null} */
  _acting = null;
  /** The words the face shows as what the person said, when a correction's model text differs. */
  _requestLabel = "";
  /** @type {ReturnType<typeof setTimeout> | null} */
  _noteTimer = null;
  _micOn = false;
  _micTurn = 0;
  /** The conversation the open card goes on with, and the thing it is about. @type {{ model: Model, about: CarriedThing | null } | null} */
  _talk = null;

  /** @param {Options} [options] */
  constructor(options = {}) {
    super("carlos");
    this.use(options);
  }

  /** Replace how the controller gets its model, environment, voice and settings, for a test or the face. @param {Options} options @returns {this} */
  use(options) {
    if (options.model !== undefined) this._model = options.model;
    if (options.makeModel !== undefined) this._makeModel = options.makeModel;
    if (options.makePairedModel !== undefined) this._makePairedModel = options.makePairedModel;
    if (options.pairing !== undefined) {
      this._pairingFn = options.pairing;
      this._pairingRead = false;
    }
    if (options.phoneKey !== undefined) this._phoneKeyFn = options.phoneKey;
    if (options.env !== undefined) this._env = options.env;
    if (options.tools !== undefined) this._tools = options.tools;
    if (options.voice !== undefined) this._voice = options.voice;
    if (options.speech !== undefined) this._speech = options.speech;
    if (options.config !== undefined) this._config = options.config;
    if (options.language !== undefined) this._language = options.language;
    if (options.locked !== undefined) this._lockedFn = options.locked;
    if (options.textDefault !== undefined) this._textDefault = options.textDefault;
    return this;
  }

  /** The face's microphone. @param {Voice | null} voice @returns {void} */
  attachVoice(voice) {
    this._voice = voice;
  }

  connected() {
    this.$own(navigation.layer({ priority: 85, back: () => this._back() }));
    const front = effect(() => {
      this.where.value = tools.frontOwner.value?.name ?? "";
    });
    this.$own(() => front.dispose());
    this._loadAgent();
    void this._readArgs();
    void this._followLock();
    void this.refreshPairing();
    return null;
  }

  _micOff() {
    if (!this._micOn) return;
    this._micOn = false;
    permissions.stopped("system:carlos", "microphone");
  }

  _loadAgent() {
    const saved = stored("carlos.agent");
    if (saved === "opencode" || saved === "claude") this.agent.value = saved;
  }

  /** Choose which agent on the paired computer answers, and keep the choice. @param {string} value @returns {void} */
  setAgent(value) {
    const agent = value === "opencode" ? "opencode" : "claude";
    this.agent.value = agent;
    store("carlos.agent", agent);
  }

  /** Read the pairing again, so the pages show the computer now kept. @returns {Promise<PairingRecord | null>} */
  async refreshPairing() {
    /** @type {PairingRecord | null} */
    let record = null;
    try {
      record = this._pairingFn !== null ? await this._pairingFn() : await (await import("../lib/carlos-keys.js")).pairedComputer();
    } catch {
      record = null;
    }
    this._pairing = record ?? null;
    this._pairingRead = true;
    this.paired.value = this._pairing?.hostName ?? "";
    return this._pairing;
  }

  /** Forget the paired computer. @returns {Promise<void>} */
  async forgetComputer() {
    try {
      if (this._pairingFn === null) await (await import("../lib/carlos-keys.js")).forgetPairing();
    } catch {}
    this._pairing = null;
    this._pairingRead = true;
    this.paired.value = "";
  }

  /** @returns {Promise<PairingRecord | null>} */
  async _currentPairing() {
    return this._pairingRead ? this._pairing : this.refreshPairing();
  }

  /** @returns {boolean} */
  _back() {
    if (this.typed.value) {
      this.dismiss();
      return true;
    }
    const phase = this.phase.value;
    if (phase === "idle") return false;
    if (phase === "listening") {
      this.drop();
      return true;
    }
    if (phase === "working" || phase === "heard") {
      this.cancel();
      return true;
    }
    if (phase === "confirm") {
      this.confirm(false);
      return true;
    }
    this.dismiss();
    return true;
  }

  async _readArgs() {
    try {
      const { default: app } = await import("../app.js");
      if (app.args.string("carlos") === "type") this._textDefault = true;
    } catch {}
  }

  async _followLock() {
    try {
      const { default: lock } = await import("./lock.js");
      const stop = effect(() => {
        this._locked = lock.locked.value;
      });
      this.$own(() => stop.dispose());
    } catch {}
  }

  /** Start listening: the face rises, the microphone records while the finger stays; while paused it takes a note instead. @returns {void} */
  startListening() {
    const phase = this.phase.value;
    const takingNote = phase === "working" && this.paused.value;
    if (phase === "listening" || (phase === "working" && !takingNote)) return;
    this._speech.stop();
    if (takingNote) {
      this.telling.value = true;
    } else {
      this._reset();
    }
    this.phase.value = "listening";
    this.typed.value = false;
    if (this._textDefault) return;
    const voice = this._voice;
    if (voice === null) {
      this.hears.value = false;
      if (takingNote) this._endTelling();
      return;
    }
    void voice.prepare().catch(() => undefined);
    const turn = ++this._micTurn;
    void voice.start().then(() => {
      this.hears.value = true;
      if (turn !== this._micTurn || this.phase.value !== "listening") return;
      this._micOn = true;
      permissions.started("system:carlos", t("carlos.eyebrow"), "microphone");
    }, () => {
      this.hears.value = false;
      if (takingNote) this._endTelling();
      else this._toTyping();
    });
  }

  /** Let go: stop recording, transcribe, and run the turn from the words (or add them as a paused turn's note). @returns {Promise<void>} */
  async stopListening() {
    if (this.phase.value !== "listening") return;
    const takingNote = this.telling.value;
    const voice = this._voice;
    if (this._textDefault || voice === null) {
      if (takingNote) this._endTelling();
      else this._toTyping();
      return;
    }
    this._micTurn += 1;
    /** @type {Blob | null} */
    let blob = null;
    try {
      blob = await voice.stop();
    } catch {
      blob = null;
    } finally {
      this._micOff();
    }
    if (this.phase.value !== "listening") return;
    this.hears.value = blob !== null;
    if (blob !== null) {
      let text = "";
      try {
        text = (await voice.transcribe(blob, await this._languageCode())).trim();
      } catch {
        text = "";
      }
      if (this.phase.value !== "listening") return;
      if (text.length > 0) {
        if (takingNote) this.tell(text);
        else await this.ask(text);
        return;
      }
    }
    if (takingNote) this._endTelling();
    else this._toTyping();
  }

  /** Take a hold back: nothing was asked, so nothing is said about it. @returns {void} */
  drop() {
    this.cancel();
    if (this.phase.peek() === "cancelled") this.dismiss();
  }

  /** Drop the hold without transcribing, or stop the turn at once when one is under way. @returns {void} */
  cancel() {
    this._speech.stop();
    this._micTurn += 1;
    this._micOff();
    if (this._voice !== null) void this._voice.cancel().catch(() => undefined);
    this.typed.value = false;
    if (this.telling.value) {
      this._endTelling();
      return;
    }
    if (this.phase.value === "working" || this.phase.value === "heard") {
      this._stopping = true;
      this._abort?.abort();
      this._decline();
      this.paused.value = false;
      this.over.value = false;
      this.telling.value = false;
      this.editing.value = "";
      this.phase.value = "stopped";
      this._endActing();
      return;
    }
    this._endActing();
    this._turn += 1;
    this._abort?.abort();
    this._abort = null;
    this._control = null;
    this._decline();
    this.phase.value = "cancelled";
  }

  /**
   * Run a turn from words: the typed field, or what was heard.
   * @param {string} text
   * @returns {Promise<void>}
   */
  async ask(text) {
    const words = String(text ?? "").trim();
    if (words.length === 0) return;
    await this._startTurn(words, words);
  }

  /**
   * @param {string} modelText
   * @param {string} heardWords
   * @param {{ heard?: boolean, marked?: { tool: string, text: string } | null, kept?: StepRecord[], fresh?: boolean }} [correction]
   * @returns {Promise<void>}
   */
  async _startTurn(modelText, heardWords, correction = {}) {
    this._reset();
    const turn = this._turn;
    this._requestLabel = heardWords;
    if (correction.heard === true) this.yours.value = ["heard"];
    if (correction.marked !== undefined && correction.marked !== null) this.marked.value = [correction.marked];
    if (correction.kept !== undefined) this.couldNot.value = correction.kept;
    this.heard.value = heardWords;
    this.typed.value = false;
    this.phase.value = "working";
    this._stopping = false;
    const controller = new AbortController();
    const control = createTurnControl();
    this._abort = controller;
    this._control = control;
    await carry.settled();
    if (turn !== this._turn) return;
    const about = carry.pointed.peek();
    let config;
    try {
      config = await this._configuration();
    } catch (error) {
      this._fail(error, turn);
      return;
    }
    if (turn !== this._turn) return;
    let env;
    let model;
    try {
      const pairing = await this._currentPairing();
      if (turn !== this._turn) return;
      if (pairing === null && config.token.length === 0) {
        this.unreachable.value = false;
        this.phase.value = "error";
        this.error.value = t("carlos.notSetUp");
        return;
      }
      env = this._env ?? (await this._environment());
      model = await this._talkModel(config, pairing, about, correction.fresh === true);
    } catch (error) {
      this._fail(error, turn);
      return;
    }
    if (turn !== this._turn) return;
    try {
      const turnTools = await this._turnTools();
      const readTools = async () => {
        const list = await turnTools();
        this._lastTools = list;
        return list;
      };
      const context = frontContext(tools.frontOwner.peek());
      for await (const event of runTurn({
        text: modelText,
        ...(context === undefined ? {} : { context }),
        ...(about === null ? {} : { pointed: pointedOf(about), things }),
        model,
        tools: readTools,
        env,
        locked: this._lockedFn !== null ? this._lockedFn() : this._locked,
        confirm: (tool, input) => this._awaitConfirm(tool, input, turn),
        signal: controller.signal,
        control,
      })) this._handle(event, turn);
    } catch (error) {
      this._fail(error, turn);
    }
  }

  /** Let the step under way finish and wait for Continue. @returns {void} */
  pause() {
    if (this.phase.value !== "working" || this._control === null) return;
    this._control.pause();
  }

  /** Go on with the turn; after a take-over the model reads what the person changed. @returns {void} */
  continueTurn() {
    if (this.phase.value !== "working" || this._control === null) return;
    const note = this.over.value ? takeOverNote(this.where.value) : undefined;
    this.over.value = false;
    this.paused.value = false;
    if (note === undefined) this._control.resume();
    else this._control.resume(note);
  }

  /** Take the app over: Carlos pauses and waits for Continue. @returns {void} */
  takeOver() {
    if (this.phase.value !== "working" || this._control === null) return;
    this._control.pause();
    this.over.value = true;
  }

  /** Add what the person said while paused as the note of the resumed turn. @param {string} text @returns {void} */
  tell(text) {
    const words = String(text ?? "").trim();
    const takingNote = this.telling.value;
    if (takingNote) this._endTelling();
    if (words.length === 0 || this.phase.value !== "working" || this._control === null) return;
    this._setNote(words);
    this.over.value = false;
    this.paused.value = false;
    this._control.resume(words);
  }

  /** Ask the same words again after a stop. @returns {Promise<void>} */
  async startAgain() {
    const words = this.heard.value.trim();
    if (words.length === 0) return;
    await this._startTurn(words, words, { fresh: true });
  }

  /** Open a line of the face for correction. @param {string} key @returns {void} */
  editLine(key) {
    this.editing.value = key;
  }

  /** Close the line being corrected without changing it. @returns {void} */
  cancelEdit() {
    this.editing.value = "";
  }

  /**
   * Correct a line: the heard words run the task again after undoing it; a step's line undoes the
   * later steps and goes on from the corrected outcome; a pending field changes its input.
   * @param {string} key
   * @param {string} value
   * @returns {Promise<void>}
   */
  async submitEdit(key, value) {
    const corrected = String(value ?? "").trim();
    if (corrected.length === 0) {
      this.cancelEdit();
      return;
    }
    const plan = correctionPlan({ request: this.heard.value, steps: this._currentRecords(), lineId: key, corrected });
    if (plan === null) {
      this.cancelEdit();
      return;
    }
    if (plan.kind === "pending" && plan.key !== undefined) {
      this._editPending(plan.key, plan.corrected);
      this._mark(key);
      this.editing.value = "";
      return;
    }
    if (plan.kind !== "heard" && plan.kind !== "step") return;
    this.editing.value = "";
    const result = await this._undoSteps(plan.undo);
    if (this.phase.value === "error") return;
    await this._startTurn(plan.text, plan.heard, {
      heard: plan.kind === "heard",
      marked: plan.kind === "step" && plan.tool !== undefined ? { tool: plan.tool, text: plan.corrected } : null,
      kept: result.couldNot,
      fresh: true,
    });
  }

  /** @param {string} key @param {string} value */
  _editPending(key, value) {
    const pending = this.pending.value;
    if (pending === null) return;
    const current = typeof pending.input === "object" && pending.input !== null && !Array.isArray(pending.input) ? /** @type {Record<string, unknown>} */ (pending.input) : {};
    const input = { ...current };
    const old = current[key];
    /** @type {unknown} */
    let next = value;
    if (typeof old === "number" && Number.isFinite(Number(value))) next = Number(value);
    else if (typeof old === "boolean") next = value === "true" || value === "on";
    if (key === "__to") {
      const toKey = "name" in current ? "name" : "number" in current ? "number" : "to";
      input[toKey] = value;
    } else {
      input[key] = next;
    }
    this.pending.value = pending.source === undefined ? { tool: pending.tool, input } : { tool: pending.tool, input, source: pending.source };
  }

  /** @param {string} key */
  _mark(key) {
    if (this.yours.value.includes(key)) return;
    this.yours.value = [...this.yours.value, key];
  }

  /** @param {string} text */
  _setNote(text) {
    this.note.value = text;
    if (this._noteTimer !== null) clearTimeout(this._noteTimer);
    const timer = setTimeout(() => {
      this._noteTimer = null;
      this.note.value = "";
    }, 4000);
    const handle = /** @type {{ unref?: () => void }} */ (/** @type {unknown} */ (timer));
    handle.unref?.();
    this._noteTimer = timer;
  }

  _endTelling() {
    if (!this.telling.value) return;
    this.telling.value = false;
    if (this.phase.value === "listening") this.phase.value = "working";
  }

  /** The face's Send (true) or Change (false). @param {boolean} yes @returns {void} */
  confirm(yes) {
    const resolve = this._confirm;
    if (resolve === null) return;
    this._confirm = null;
    this.pending.value = null;
    if (yes) {
      this.phase.value = "working";
      this.paused.value = false;
      this.over.value = false;
    }
    resolve(yes === true);
  }

  /** Go back to the words: decline the pending action and offer the field again. @returns {void} */
  change() {
    const words = this.heard.value;
    this._endActing();
    this._turn += 1;
    this._abort?.abort();
    this._abort = null;
    this._control = null;
    this._stopping = false;
    this._speech.stop();
    this._decline();
    this.steps.value = [];
    this.records.value = [];
    this.answer.value = "";
    this.paused.value = false;
    this.over.value = false;
    this.editing.value = "";
    this.couldNot.value = [];
    this.phase.value = "idle";
    this.typed.value = true;
    this.heard.value = words;
  }

  /** Undo the turn's last change, when it has one. @returns {Promise<void>} */
  async undoLast() {
    const last = this.undo.value;
    if (last === null) return;
    this.undo.value = null;
    const tool = toolNamed(last.tool);
    if (tool === undefined) return;
    try {
      const env = this._env ?? (await this._environment());
      const outcome = await runTool(tool, env, last.input);
      if (outcome.isError === true) {
        this.error.value = outcome.text;
        this.phase.value = "error";
        return;
      }
    } catch (error) {
      this.error.value = error instanceof Error ? error.message : String(error);
      this.phase.value = "error";
      return;
    }
    this.answer.value = t("carlos.undone");
    this.phase.value = "done";
  }

  /** Undo every step of the turn, newest first, naming the ones that cannot be undone. @returns {Promise<void>} */
  async undoAll() {
    const records = this._currentRecords();
    if (records.length === 0) {
      await this.undoLast();
      return;
    }
    const result = await this._undoSteps(records);
    this.couldNot.value = result.couldNot;
    this.undo.value = null;
    if (this.phase.value === "error") return;
    if (result.undone.length === 0) this.answer.value = t("carlos.nothingUndone");
    else this.answer.value = t(result.couldNot.length > 0 ? "carlos.partlyUndone" : "carlos.undone");
  }

  /** The turn's step records, or its step events as records before the loop's done. @returns {StepRecord[]} */
  _currentRecords() {
    return endedSteps(this.records.value, this.steps.value);
  }

  /**
   * @param {readonly StepRecord[]} steps
   * @returns {Promise<{ undone: StepRecord[], couldNot: StepRecord[] }>}
   */
  async _undoSteps(steps) {
    if (steps.length === 0) return { undone: [], couldNot: [] };
    try {
      const turnTools = await this._turnTools();
      const env = this._env ?? (await this._environment());
      return await undoSteps(steps, await turnTools(), env);
    } catch (error) {
      this.error.value = error instanceof Error ? error.message : String(error);
      this.phase.value = "error";
      return { undone: [], couldNot: [...steps] };
    }
  }

  /** @param {ToolSource} source */
  _actIn(source) {
    if (source.kind !== "app") return;
    const task = "t" + String(this._turn);
    if (this._acting === null || this._acting.task !== task) this._acting = { task, apps: new Set() };
    if (this._acting.apps.has(source.id)) return;
    this._acting.apps.add(source.id);
    void this._assistantActing(source.id, { task, acting: true });
  }

  _endActing() {
    const acting = this._acting;
    if (acting === null) return;
    this._acting = null;
    for (const app of acting.apps) void this._assistantActing(app, { task: acting.task, acting: false });
  }

  /** @param {string} appId @param {{ task: string, acting: boolean }} payload */
  async _assistantActing(appId, payload) {
    try {
      const { default: hostApi } = await import("./host-api.js");
      hostApi.assistantActing(appId, payload);
    } catch {}
  }

  /**
   * Record a frame tool's run in the tools pane's log, when the pane has a log.
   * @param {Step} event
   */
  _recordStep(event) {
    if (event.status !== "done" && event.status !== "failed") return;
    const tool = this._lastTools.find((entry) => entry.name === event.tool);
    const source = tool?.source;
    if (source === undefined || source.kind === "built-in") return;
    const pane = /** @type {{ record?: (entry: { owner: { kind: string, id: string, origin: string }, tool: string, by: string, summary: string }) => void }} */ (/** @type {unknown} */ (tools));
    if (typeof pane.record !== "function") return;
    try {
      pane.record({ owner: { kind: source.kind, id: source.id, origin: source.origin }, tool: event.tool, by: "carlos", summary: event.text });
    } catch {}
  }

  /** Put the face away, when it is idle, done, stopped, cancelled or in an error. @returns {void} */
  dismiss() {
    const phase = this.phase.value;
    if (phase === "listening" || phase === "working" || phase === "heard" || phase === "confirm") return;
    this._speech.stop();
    this._reset();
    this._endTalk();
    carry.forget();
    this.typed.value = false;
    this.phase.value = "idle";
  }

  /** @param {TurnEvent} event @param {number} turn */
  _handle(event, turn) {
    if (turn !== this._turn) return;
    switch (event.type) {
      case "heard":
        this.heard.value = this._requestLabel.length > 0 ? this._requestLabel : event.text;
        break;
      case "step": {
        const list = this.steps.value.slice();
        const at = list.findIndex((entry) => entry.tool === event.tool && entry.status === "running" && sameInput(entry.input, event.input));
        if (at >= 0) list[at] = event;
        else list.push(event);
        this.steps.value = list;
        if (event.status === "running") {
          const source = this._lastTools.find((entry) => entry.name === event.tool)?.source;
          if (source !== undefined) this._actIn(source);
        }
        this._recordStep(event);
        break;
      }
      case "paused":
        this.paused.value = true;
        break;
      case "resumed":
        this.paused.value = false;
        break;
      case "stopped":
        this._stopping = true;
        this._endTalk();
        this.paused.value = false;
        this.over.value = false;
        if (this.phase.value !== "error") this.phase.value = "stopped";
        this._endActing();
        break;
      case "text": {
        if (this.phase.value === "stopped" || this._stopping) break;
        if (event.text.length > 0) this.answer.value = (this.answer.value + event.text).trimStart();
        break;
      }
      case "done": {
        this.answeredBy.value = event.answeredBy;
        this.undo.value = event.undo ?? null;
        this.records.value = event.steps;
        this._abort = null;
        this._control = null;
        this.paused.value = false;
        this.over.value = false;
        const stopped = this._stopping || this.phase.value === "stopped";
        this._stopping = false;
        if (this.phase.value !== "error") {
          if (stopped) {
            this.phase.value = "stopped";
          } else {
            this.phase.value = "done";
            const words = this.answer.value.trim();
            if (words.length > 0) void this._speech.sayAnswer(words);
          }
        }
        this._endActing();
        break;
      }
      case "error":
        if (this._stopping || this.phase.value === "stopped") break;
        this._failed(event.message);
        break;
      default:
        break;
    }
  }

  /**
   * @param {import("@carlos/ai").Tool} tool
   * @param {unknown} input
   * @param {number} turn
   * @returns {Promise<boolean>}
   */
  async _awaitConfirm(tool, input, turn) {
    if (turn !== this._turn) return false;
    const source = tool.source;
    let appName = "";
    if (source !== undefined && source.kind === "app" && source.trusted) {
      const { default: apps } = await import("./apps.js");
      appName = apps.shell.value.find((entry) => entry.id === source.id)?.name ?? apps.byId(source.id)?.name ?? "";
    }
    if (turn !== this._turn) return false;
    this._decline();
    this.pending.value = source === undefined ? { tool: tool.name, input } : { tool: tool.name, input, source };
    this.phase.value = "confirm";
    void this._speech.sayAnswer(confirmSpeech(tool.name, input, source, appName));
    return new Promise((resolve) => {
      this._confirm = resolve;
    });
  }

  _decline() {
    const resolve = this._confirm;
    this._confirm = null;
    this.pending.value = null;
    if (resolve !== null) resolve(false);
  }

  _reset() {
    this._endActing();
    this._abort?.abort();
    this._abort = null;
    this._control = null;
    this._stopping = false;
    if (this._noteTimer !== null) {
      clearTimeout(this._noteTimer);
      this._noteTimer = null;
    }
    this.heard.value = "";
    this.steps.value = [];
    this.records.value = [];
    this.answer.value = "";
    this.pending.value = null;
    this.answeredBy.value = "";
    this.undo.value = null;
    this.error.value = "";
    this.paused.value = false;
    this.over.value = false;
    this.note.value = "";
    this.telling.value = false;
    this.editing.value = "";
    this.yours.value = [];
    this.marked.value = [];
    this.couldNot.value = [];
    this._requestLabel = "";
    this._turn += 1;
    this._decline();
  }

  /** Open Carlos's typed request, as the tools pane's Ask Carlos does. @returns {void} */
  typeRequest() {
    if (this.phase.value !== "idle" && this.phase.value !== "done" && this.phase.value !== "error" && this.phase.value !== "cancelled" && this.phase.value !== "stopped") return;
    this._toTyping();
  }

  /** @param {string} [message] */
  _toTyping(message = "") {
    this.phase.value = "idle";
    this.typed.value = true;
    if (message.length > 0) this.error.value = message;
  }

  /** @param {unknown} error @param {number} turn */
  _fail(error, turn) {
    if (turn !== this._turn || this._stopping || this.phase.value === "stopped") return;
    this._failed(error instanceof Error ? error.message : String(error));
  }

  /** End the turn on its error; a computer that did not answer is said in plain words. @param {string} message @returns {void} */
  _failed(message) {
    this._endTalk();
    this.unreachable.value = message.startsWith("The AI host could not be reached");
    this.error.value = this.unreachable.value ? t("carlos.unreachable") : message;
    this.phase.value = "error";
    this._endActing();
  }

  /** @returns {Promise<Config>} */
  async _configuration() {
    if (this._config !== null) return this._config;
    const { default: app } = await import("../app.js");
    const config = {
      url: app.args.string("carlosHost") || "http://127.0.0.1:8765",
      token: app.args.string("carlosToken") ?? "",
      agent: /** @type {"claude" | "opencode"} */ (app.args.string("carlosAgent") === "opencode" ? "opencode" : "claude"),
    };
    this._config = config;
    return config;
  }

  /**
   * The model for this turn: the paired computer when one is kept, else the v1 host from the args.
   * @param {Config} config
   * @param {PairingRecord | null} pairing
   * @param {string} [system]
   * @returns {Promise<Model>}
   */
  async _buildModel(config, pairing, system) {
    if (pairing === null) {
      if (system !== undefined)
        return this._makeModel !== null
          ? this._makeModel({ ...config, system })
          : hostModel({ url: config.url, token: config.token, agent: config.agent, system, fetch: (input, init) => fetch(input, init) });
      return this._makeModel !== null ? this._makeModel(config) : this._hostOnce(config);
    }
    const key = this._phoneKeyFn !== null ? await this._phoneKeyFn() : await (await import("../lib/carlos-keys.js")).phoneKey();
    /** @type {PairedHostModelOptions} */
    const options = {
      url: pairing.url,
      phoneId: pairing.phoneId,
      staticKey: key,
      hostKey: pairing.hostKey,
      hostName: pairing.hostName,
      agent: this.agent.value,
      ...(system === undefined ? {} : { system }),
      fetch: isNative() ? relayFetch : (input, init) => fetch(input, init),
    };
    return this._makePairedModel !== null ? this._makePairedModel(options) : pairedHostModel(options);
  }

  /**
   * The model of the open card: the same conversation while the card stays open about the same
   * thing, so a second request goes on from the first; a new one after a correction or a stop.
   * @param {Config} config
   * @param {PairingRecord | null} pairing
   * @param {CarriedThing | null} about
   * @param {boolean} fresh
   * @returns {Promise<Model>}
   */
  async _talkModel(config, pairing, about, fresh) {
    if (this._model !== null) return this._model;
    const talk = this._talk;
    if (talk !== null && !fresh && talk.about === about) return talk.model;
    this._endTalk();
    const model = await this._buildModel(config, pairing);
    this._talk = { model, about };
    return model;
  }

  /** End the card's conversation on the computer, too. @returns {void} */
  _endTalk() {
    const talk = this._talk;
    this._talk = null;
    if (talk?.model.close !== undefined) void talk.model.close().catch(() => undefined);
  }

  /** @param {Config} config @returns {Model} */
  _hostOnce(config) {
    if (this._hostModel === null) this._hostModel = hostModel({ url: config.url, token: config.token, agent: config.agent, fetch: (input, init) => fetch(input, init) });
    return this._hostModel;
  }

  /**
   * Whether a model is set up to answer: a paired computer, or a host given in the args.
   * @returns {Promise<boolean>}
   */
  async canAnswer() {
    const config = await this._configuration();
    if (config.token.length > 0) return true;
    return (await this._currentPairing()) !== null;
  }

  /**
   * A conversation of its own with the model chosen in Settings › AI, apart from Carlos's turns:
   * its own system prompt, no tools, nothing on Carlos's face. `ask` answers with the model's whole
   * text and rejects with its error; `close` ends the conversation.
   * @param {string} system
   * @returns {Promise<{ ask: (text: string, options?: { signal?: AbortSignal }) => Promise<string>, close: () => Promise<void> }>}
   */
  async converse(system) {
    const config = await this._configuration();
    const pairing = await this._currentPairing();
    if (pairing === null && config.token.length === 0) throw new Error(t("carlos.notSetUp"));
    const model = await this._buildModel(config, pairing, system);
    return {
      /** @param {string} text @param {{ signal?: AbortSignal }} [options] @returns {Promise<string>} */
      ask: async (text, options = {}) => {
        const signal = options.signal;
        let answer = "";
        for await (const event of model.turn(text, [], refuseTool, signal === undefined ? {} : { signal }))
          if (event.type === "text") answer += event.text;
          else if (event.type === "error") throw new Error(event.message);
        if (signal !== undefined && signal.aborted) throw new DOMException("Aborted", "AbortError");
        return answer;
      },
      close: async () => {
        await model.close?.();
      },
    };
  }

  /** @returns {Promise<string>} */
  async _languageCode() {
    if (this._language !== null) return this._language();
    try {
      const { default: language } = await import("./language.js");
      return language.current.value;
    } catch {
      return "en";
    }
  }

  /** The turn's tools, Carlos's own and those the apps' and sites' frames register with WebMCP. @returns {Promise<() => Promise<Tool[]>>} */
  async _turnTools() {
    if (this._tools !== null) return this._tools;
    const [{ default: apps }, { default: permissions }, { turnTools }] = await Promise.all([import("./apps.js"), import("./permissions.js"), import("../lib/carlos-frame-tools.js")]);
    this._tools = turnTools({
      call: {
        webmcpTools: () => backend().call.webmcpTools(),
        webmcpCall: (frame, name, input, timeoutMs) => backend().call.webmcpCall(frame, name, input, timeoutMs),
      },
      isInstalledApp: (id) => apps.byId(id) !== null,
      frontTag: () => tools.frontTag.peek(),
      privateTags: () => tools.privateTags(),
      siteChoice: (origin) => permissions.carlosChoice(origin),
      log: (text) => console.warn(text),
    });
    return this._tools;
  }

  /** The Environment Carlos's tools run in, over the shell's controllers and the device. @returns {Promise<Environment>} */
  async environment() {
    return this._env ?? (await this._environment());
  }

  /** @returns {Promise<Environment>} */
  async _environment() {
    if (this._env !== null) return this._env;
    const [{ default: device }, { default: contact }, { default: apps }] = await Promise.all([
      import("./device.js"),
      import("../models/contact.js"),
      import("./apps.js"),
    ]);
    const { createEnvironment } = await import("../lib/carlos-env.js");
    this._env = createEnvironment({
      act: (action, payload) => act(/** @type {Parameters<typeof act>[0]} */ (action), /** @type {Parameters<typeof act>[1]} */ (payload)),
      contacts: () => contact.getAll().then((rows) => rows.map((row) => ({ name: row.name, numbers: row.numbers }))),
      apps: () =>
        apps.list.value
          .map((entry) => {
            const actions = entry.installed?.actions;
            return {
              id: entry.app ?? entry.installed?.id ?? "",
              name: entry.name,
              ...(actions !== undefined && actions.length > 0 ? { actions } : {}),
            };
          })
          .filter((entry) => entry.id.length > 0),
      openApp: (id) => apps.launch(id),
      webmcpTools: () => backend().call.webmcpTools(),
      readings: () => {
        /** @type {Record<string, unknown>} */
        const values = {};
        for (const name of READING_NAMES) values[name] = device.now(name);
        return values;
      },
    });
    return this._env;
  }
}

export { Carlos };
export default new Carlos();
