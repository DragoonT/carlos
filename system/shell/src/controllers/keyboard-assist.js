/**
 * @file Carlos in the keyboard (ARCHITECTURE.md, "The keyboard"): the focused field's whole text,
 * sent on a tap to the model chosen in Settings › AI, and its rewrite offered in the keys' place to
 * take or leave. The model is reached through a provider, Carlos's own conversation the first
 * (`carlos.converse`: its own system prompt, no tools). Nothing is sent from a password field, and
 * nothing changes in the field without a tap.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, effect, signal } from "@lightstart/light/signals";
import carlos from "./carlos.js";
import keyboard from "./keyboard.js";
import { ASSIST_MAX, REWRITES, REWRITE_SYSTEM, assistAnswer, rewriteRequest, sendable } from "../lib/keyboard-assist.js";

/** @import { Rewrite } from "../lib/keyboard-assist.js" */

/**
 * A conversation with a model: each `ask` answers with its whole text.
 * @typedef {{ ask: (text: string, options?: { signal?: AbortSignal }) => Promise<string>, close: () => Promise<void> }} AssistConversation
 */
/**
 * Where the keyboard's requests go: whether a model is there, and a conversation with it under a
 * system prompt.
 * @typedef {{ available: () => Promise<boolean>, converse: (system: string) => Promise<AssistConversation> }} AssistProvider
 */
/** @typedef {"closed" | "asking" | "ready" | "failed"} AssistPhase */
/**
 * Why there is no rewrite: nothing typed, too much of it, a field that cannot be read, or the
 * model's own failure.
 * @typedef {"" | "empty" | "long" | "unread" | "model"} AssistProblem
 */

/** @type {AssistProvider} */
const carlosProvider = { available: () => carlos.canAnswer(), converse: (system) => carlos.converse(system) };

class KeyboardAssist extends Controller {
  /** @type {import("@lightstart/light/signals").Signal<AssistPhase>} */
  phase = signal(/** @type {AssistPhase} */ ("closed"));
  /** @type {import("@lightstart/light/signals").Signal<Rewrite>} */
  kind = signal(/** @type {Rewrite} */ ("fix"));
  /** The field's text as it was read. @type {import("@lightstart/light/signals").Signal<string>} */
  source = signal("");
  /** The model's rewrite of it. @type {import("@lightstart/light/signals").Signal<string>} */
  proposal = signal("");
  /** @type {import("@lightstart/light/signals").Signal<AssistProblem>} */
  problem = signal(/** @type {AssistProblem} */ (""));
  /** The model's own words for its failure. @type {import("@lightstart/light/signals").Signal<string>} */
  detail = signal("");
  /** Whether the rewrite says the same as the text. @type {import("@lightstart/light/signals").Computed<boolean>} */
  unchanged = computed(() => this.phase.value === "ready" && this.proposal.value === this.source.value);
  /** @type {AssistProvider} */
  _provider = carlosProvider;
  /** @type {Promise<AssistConversation> | null} */
  _conversation = null;
  /** @type {AbortController | null} */
  _abort = null;
  _run = 0;

  constructor() {
    super("keyboard-assist");
  }

  connected() {
    const follow = effect(() => {
      const state = { shown: keyboard.shown.value, paired: carlos.paired.value };
      if (!state.shown) this._close();
      void this.refresh();
    });
    this.$own(() => follow.dispose());
    return null;
  }

  /** @param {{ provider?: AssistProvider }} options */
  use(options) {
    if (options.provider !== undefined) this._provider = options.provider;
  }

  /** Ask the provider whether a model is there, for the keyboard's tools. @returns {Promise<void>} */
  async refresh() {
    const provider = this._provider;
    let able = false;
    try {
      able = await provider.available();
    } catch {
      able = false;
    }
    if (provider === this._provider) keyboard.assist.value = able;
  }

  /**
   * A conversation with the provider's model under a system prompt, for the keyboard's other tools.
   * @param {string} system
   * @returns {Promise<AssistConversation>}
   */
  converse(system) {
    return this._provider.converse(system);
  }

  /** Read the field's whole text and ask for it corrected. @returns {Promise<void>} */
  async rewrite() {
    if (this.phase.peek() !== "closed") return;
    if (!keyboard.shown.peek() || keyboard.held.peek() !== null || keyboard.line.peek()?.secret === true) return;
    const run = ++this._run;
    this.kind.value = "fix";
    this.source.value = "";
    this.proposal.value = "";
    this.problem.value = "";
    this.detail.value = "";
    this.phase.value = "asking";
    const text = await keyboard.readAll(ASSIST_MAX);
    if (run !== this._run) return;
    if (text === null) {
      this._fail("unread");
      return;
    }
    const able = sendable(text);
    if (able !== "ok") {
      this._fail(able);
      return;
    }
    this.source.value = text;
    await this._ask("fix", run);
  }

  /** Ask for another rewrite of the same text. @param {string} kind @returns {Promise<void>} */
  async choose(kind) {
    const wanted = REWRITES.find((one) => one === kind);
    if (wanted === undefined || this.phase.peek() === "closed" || this.source.peek() === "") return;
    await this._ask(wanted, ++this._run);
  }

  /** Ask again after the model failed. @returns {Promise<void>} */
  again() {
    return this.choose(this.kind.peek());
  }

  /** Put the rewrite in the field, in place of its whole text. @returns {Promise<void>} */
  async accept() {
    if (this.phase.peek() !== "ready") return;
    const text = this.proposal.peek();
    this._close();
    await keyboard.replaceAll(text);
  }

  /** @returns {void} */
  dismiss() {
    this._close();
  }

  /** @param {Rewrite} kind @param {number} run @returns {Promise<void>} */
  async _ask(kind, run) {
    this._abort?.abort();
    const abort = new AbortController();
    this._abort = abort;
    this.kind.value = kind;
    this.problem.value = "";
    this.detail.value = "";
    this.phase.value = "asking";
    try {
      this._conversation ??= this._provider.converse(REWRITE_SYSTEM);
      const conversation = await this._conversation;
      if (run !== this._run) return;
      const answer = assistAnswer(await conversation.ask(rewriteRequest(kind, this.source.peek()), { signal: abort.signal }));
      if (run !== this._run) return;
      if (answer === "") {
        this._drop();
        this._fail("model");
        return;
      }
      this.proposal.value = answer;
      this.phase.value = "ready";
    } catch (error) {
      if (run !== this._run) return;
      this._drop();
      this.detail.value = error instanceof Error ? error.message : String(error);
      this._fail("model");
    }
  }

  /** @param {AssistProblem} problem */
  _fail(problem) {
    this.problem.value = problem;
    this.phase.value = "failed";
  }

  _drop() {
    const opening = this._conversation;
    this._conversation = null;
    if (opening !== null) void opening.then((conversation) => conversation.close()).catch(() => undefined);
  }

  _close() {
    this._run += 1;
    this._abort?.abort();
    this._abort = null;
    this._drop();
    this.source.value = "";
    this.proposal.value = "";
    this.problem.value = "";
    this.detail.value = "";
    this.phase.value = "closed";
  }
}

export default new KeyboardAssist();
