/**
 * @file Translation in the keyboard (ARCHITECTURE.md, "The keyboard"): while it is on, the keyboard
 * holds what the person writes in its own line and the field gets its translation, written again
 * as the text changes. The model is the one Carlos's rewrite asks (`keyboard-assist.js`'s
 * provider). Text leaves the phone only while translation is on, after a rest in the typing, and
 * never from a password field.
 */
import { Controller } from "@lightstart/light/controller/class";
import { computed, signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import assist from "./keyboard-assist.js";
import keyboard from "./keyboard.js";
import language from "./language.js";
import { ASSIST_MAX, TRANSLATE_SYSTEM, assistAnswer, languageOf, pairFor, swapped, translateRequest } from "../lib/keyboard-assist.js";
import { stillThere } from "../lib/keyboard-hold.js";

/** @import { Pair } from "../lib/keyboard-assist.js" */
/** @import { AssistConversation } from "./keyboard-assist.js" */

/** How long the typing rests before its translation is asked for, in ms. */
export const TRANSLATE_AFTER = 700;

class KeyboardTranslate extends Controller {
  on = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<Pair>} */
  pair = signal(pairFor("en"));
  /** Whether a translation is on its way. @type {import("@lightstart/light/signals").Signal<boolean>} */
  asking = signal(false);
  /** Whether the last translation did not come. @type {import("@lightstart/light/signals").Signal<boolean>} */
  failed = signal(false);
  /** The two languages by their own names. @type {import("@lightstart/light/signals").Computed<{ from: string, to: string }>} */
  names = computed(() => {
    const pair = this.pair.value;
    return { from: languageOf(pair.from)?.name ?? pair.from, to: languageOf(pair.to)?.name ?? pair.to };
  });
  _after = TRANSLATE_AFTER;
  _chosen = false;
  _source = "";
  _written = "";
  /** @type {Promise<AssistConversation> | null} */
  _conversation = null;
  /** @type {AbortController | null} */
  _abort = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _timer = null;
  _run = 0;

  constructor() {
    super("keyboard-translate");
  }

  /** @param {{ after?: number }} options */
  use(options) {
    if (options.after !== undefined) this._after = options.after;
  }

  /** @returns {void} */
  toggle() {
    if (this.on.peek()) this.end();
    else this.begin();
  }

  /** @returns {void} */
  begin() {
    if (this.on.peek() || !keyboard.assist.peek()) return;
    if (!this._chosen) this.pair.value = pairFor(language.current.peek());
    const held = keyboard.hold({
      label: () => t("keyboard.translate.label", { language: this.names.value.from }),
      changed: (text) => this._changed(text),
      passed: () => this._passed(),
      ended: () => this._ended(),
    });
    if (!held) return;
    this._source = "";
    this._written = "";
    this.failed.value = false;
    this.on.value = true;
  }

  /** @returns {void} */
  end() {
    if (!this.on.peek()) return;
    keyboard.release();
    this._ended();
  }

  /** @returns {void} */
  swap() {
    this.pair.value = swapped(this.pair.peek());
    this._chosen = true;
    if (this.on.peek() && /\S/.test(this._source)) this._soon(0);
  }

  /** @returns {void} */
  retry() {
    if (this.on.peek() && /\S/.test(this._source)) this._soon(0);
  }

  /** @param {string} text */
  _changed(text) {
    this._source = text;
    this.failed.value = false;
    if (/\S/.test(text)) {
      this._soon(this._after);
      return;
    }
    this._cancel();
    void this._write("");
  }

  _passed() {
    this._cancel();
    this._source = "";
    this._written = "";
  }

  _ended() {
    this._cancel();
    this._drop();
    this._source = "";
    this._written = "";
    this.failed.value = false;
    this.on.value = false;
  }

  _cancel() {
    this._run += 1;
    if (this._timer !== null) clearTimeout(this._timer);
    this._timer = null;
    this._abort?.abort();
    this._abort = null;
    this.asking.value = false;
  }

  _drop() {
    const opening = this._conversation;
    this._conversation = null;
    if (opening !== null) void opening.then((conversation) => conversation.close()).catch(() => undefined);
  }

  /** @param {number} after */
  _soon(after) {
    this._cancel();
    const run = this._run;
    this.failed.value = false;
    this.asking.value = true;
    this._timer = setTimeout(() => {
      this._timer = null;
      void this._translate(run);
    }, after);
  }

  /** @param {number} run @returns {Promise<void>} */
  async _translate(run) {
    if (run !== this._run) return;
    const text = this._source;
    const request = text.length > ASSIST_MAX ? null : translateRequest(text.trim(), this.pair.peek());
    if (request === null) {
      this.asking.value = false;
      this.failed.value = true;
      return;
    }
    const abort = new AbortController();
    this._abort = abort;
    try {
      this._conversation ??= assist.converse(TRANSLATE_SYSTEM);
      const conversation = await this._conversation;
      if (run !== this._run) return;
      const answer = assistAnswer(await conversation.ask(request, { signal: abort.signal })).replace(/\s*\n\s*/g, " ");
      if (run !== this._run) return;
      if (answer === "") throw new Error("No translation came.");
      this.asking.value = false;
      await this._write(answer);
    } catch {
      if (run !== this._run) return;
      this._drop();
      this.asking.value = false;
      this.failed.value = true;
    }
  }

  /** @param {string} text @returns {Promise<void>} */
  async _write(text) {
    const written = this._written;
    if (text === written) return;
    const replace = stillThere(keyboard.under(), written) ? written.length : 0;
    this._written = text;
    await keyboard.typeUnder(text, replace);
  }
}

export default new KeyboardTranslate();
