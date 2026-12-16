import { Controller } from "@lightstart/light/controller/class";
import { effect, event, signal } from "@lightstart/light/signals";
import navigation, { LAYER } from "./navigation.js";
import system from "./system.js";
import windows from "./windows.js";
import { backend } from "../lib/backend/index.js";
import {
  PLAIN_FIELD,
  describeField,
  isDoubleSpace,
  isWordChar,
  layerFor,
  modifierMask,
  padKeyFor,
  shiftAfterChar,
  shiftAfterSpace,
  shiftAfterTap,
  shiftFor,
} from "../lib/keyboard.js";
import { createSuggest } from "../lib/suggest.js";
import { DEFAULT_LAYOUT } from "../lib/keyboard-layout.js";
import { typedInFrame } from "../lib/frame.js";

/** @import { EnterKey, FieldAttrs, FieldInfo, KeyMods, KeyName, KeyOp, Layer, Shift } from "../lib/keyboard.js" */
/** @import { Offers } from "../lib/suggest.js" */

/**
 * The focused field as carlos-root reads it: the word before its caret (null in a page's field,
 * where only the keyboard's count is known), whether it is empty, and what it asks of the keyboard.
 * @typedef {{ word: string | null, empty: boolean, info: FieldInfo }} Field
 * Where the keys go: the shell's own page, or a page's frame (`focus` gives the frame element the
 * focus back). `type` types one key into the focused field there and answers whether a field took
 * it (true, or a frame's answers, one a frame).
 * @typedef {{ focus: () => void, type: (op: KeyOp) => Promise<unknown> }} KeyTarget
 */

class Keyboard extends Controller {
  shown = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<Layer>} */
  layer = signal(/** @type {Layer} */ ("letters"));
  /** @type {import("@lightstart/light/signals").Signal<Shift>} */
  shift = signal(/** @type {Shift} */ ("off"));
  /** @type {import("@lightstart/light/signals").Signal<Offers>} */
  offers = signal(/** @type {Offers} */ (["", "", ""]));
  /** The layout the keyboard draws: carlOS's, or a layout keyboard's (keyboard-look). @type {import("@lightstart/light/signals").Signal<import("../lib/keyboard-layout.js").Layout>} */
  layout = signal(DEFAULT_LAYOUT);
  /** What Enter does in the focused field, for its label. @type {import("@lightstart/light/signals").Signal<EnterKey>} */
  enterKey = signal(/** @type {EnterKey} */ ("enter"));
  /** The key beside 0 on the number pad: + for a phone number, else a decimal point. */
  padKey = signal(".");
  /** The key left of the space bar: @ for an email address, / for a web address, else a comma. */
  sideKey = signal(",");
  /** What a keyboard package is told of the focused field (keyboard.field): what it asks and whether it is empty; null while the keyboard is down. @type {import("@lightstart/light/signals").Signal<(FieldInfo & { empty: boolean }) | null>} */
  fieldState = signal(/** @type {(FieldInfo & { empty: boolean }) | null} */ (null));
  /** Ctrl's sticky state: off, held for the next key, or locked until tapped again. @type {import("@lightstart/light/signals").Signal<Shift>} */
  ctrl = signal(/** @type {Shift} */ ("off"));
  /** Alt's sticky state: off, held for the next key, or locked until tapped again. @type {import("@lightstart/light/signals").Signal<Shift>} */
  alt = signal(/** @type {Shift} */ ("off"));
  /** Whether the focused field asks for the extra keys row (data-keyboard="terminal"). */
  terminal = signal(false);
  /** Whether the extra keys row replaces the suggestion strip. */
  extraKeys = signal(false);
  /** The extra keys row's choice per app the focused field belongs to. @type {Map<string, boolean>} */
  _extraByApp = new Map();
  typed = "";
  word = "";
  lastSpaceAt = 0;
  /** Whether a "once" shift came from a tap on shift (a second tap locks it), not a sentence's start. */
  _shiftTapped = false;
  /** The accents the space just put back, which a Backspace right after takes away again. @type {{ typed: string, fixed: string } | null} */
  _undo = null;
  /** @type {(() => void) | null} */
  beforeKey = null;
  /** A page's frame whose field the keys go to. @type {KeyTarget | null} */
  _frame = null;
  /** The shell's own page, as carlos-root hands it in. @type {KeyTarget | null} */
  _page = null;
  /** Every key's edit in order, the frame's answers being asynchronous. @type {Promise<unknown>} */
  _queue = Promise.resolve();
  /** @type {ReturnType<typeof setTimeout> | null} */
  _frameTimer = null;
  _lastFrameKeyAt = 0;
  _suggest = createSuggest();
  /** @type {Field} */
  _field = { word: null, empty: false, info: PLAIN_FIELD };
  /** @type {import("@lightstart/light/signals").Emitter<void>} */
  blurField = event();
  /** @type {(() => void) | null} */
  _layer = null;
  /** Whether the focused field is a login field, where words are never offered or learned. */
  _loginField = false;
  /** What the strip offers in a login field instead of words: saved logins and a strong password. @type {import("@lightstart/light/signals").Signal<import("../lib/passwords.js").LoginOfferEntry[]>} */
  logins = signal(/** @type {import("../lib/passwords.js").LoginOfferEntry[]} */ ([]));
  /** @type {((index: number) => void) | null} */
  _loginAccept = null;

  constructor() {
    super("keyboard");
  }

  connected() {
    this.$own(() => this._layer?.());
    this.$own(() => {
      if (this._frameTimer !== null) clearTimeout(this._frameTimer);
    });
    const follow = effect(() => {
      void windows.front.value;
      if (this.shown.value) this._syncExtra();
    });
    this.$own(() => follow.dispose());
    return null;
  }

  /**
   * Where the learned words are kept (carlos-root hands in the page's storage).
   * @param {import("../lib/suggest.js").SuggestOptions["storage"]} storage
   */
  useStorage(storage) {
    this._storage = storage;
    this._suggest = createSuggest({ storage });
  }

  /** The page's storage for the learned words, kept for a layout's own suggestions. @type {import("../lib/suggest.js").SuggestOptions["storage"]} */
  _storage = null;

  /**
   * The layout to draw and its word lists for the suggestions: a layout keyboard's, or carlOS's
   * own (DEFAULT_LAYOUT, and no lists for carlOS's Portuguese and English).
   * @param {import("../lib/keyboard-layout.js").Layout} layout
   * @param {string[]} [words]
   */
  useLayout(layout, words = []) {
    this.layout.value = layout;
    this._suggest = createSuggest({ storage: this._storage, lists: words });
    if (this.shown.value) void this._suggest.load();
  }

  /**
   * How keys reach the shell's own fields (carlos-root hands it in): typed in the page itself.
   * @param {KeyTarget | null} target
   */
  usePage(target) {
    this._page = target;
  }

  /** Whether the on-screen keyboard belongs on this machine: always on a phone, and on a desktop only when it can touch and has no keyboard of its own. @returns {boolean} */
  _wanted() {
    if (system.mode.value === "phone") return true;
    const input = system.input.value;
    return input.touch && !input.keyboard;
  }

  /** A field of the shell's own took the focus. @param {Field} field */
  fieldFocused(field) {
    this._field = field;
    this._dropFrame();
    if (!this._wanted()) return;
    this._follow();
  }

  /** The keyboard opens for the focused field, or takes to it if it is open already. */
  _follow() {
    if (this.shown.value) this._applyField();
    else this.open();
    this._showOffers(true);
  }

  /** What the focused field asks: its layer, its starting shift, Enter's label, no suggestions where it has none. */
  _applyField() {
    const info = this._field.info;
    this.layer.value = layerFor(info);
    this.shift.value = shiftFor(info, this._field.empty);
    this._shiftTapped = false;
    this.ctrl.value = "off";
    this.alt.value = "off";
    this.enterKey.value = info.enter;
    this.padKey.value = padKeyFor(info);
    this.sideKey.value = info.kind === "email" ? "@" : info.kind === "url" ? "/" : ",";
    this.terminal.value = info.keyboard === "terminal";
    this._syncExtra();
    this.word = "";
    if (!info.suggest || this.terminal.value) this.offers.value = ["", "", ""];
    this._publishField();
  }

  /** The app the focused field belongs to: the window in front, "" when none. @returns {string} */
  _appKey() {
    return windows.front.peek() ?? "";
  }

  /** Whether the extra keys row shows now: always in a terminal field, else the app's remembered choice. */
  _syncExtra() {
    const app = this._appKey();
    this.extraKeys.value = this.terminal.peek() || (this._extraByApp.get(app) ?? false);
  }

  /** Swap the suggestion strip and the extra keys row for the focused field's app. */
  toggleExtra() {
    if (this.terminal.peek()) return;
    const app = this._appKey();
    const next = !this.extraKeys.peek();
    this._extraByApp.set(app, next);
    this.extraKeys.value = next;
  }

  /** The focused field as a keyboard package hears it. */
  _publishField() {
    this.fieldState.value = this.shown.value ? { ...this._field.info, empty: this._field.empty } : null;
  }

  /**
   * Text a keyboard package typed (keyboard.type): at the caret of the focused field, after the
   * keys before it.
   * @param {string} text
   * @returns {Promise<unknown>}
   */
  typeText(text) {
    this._beforeKey();
    return this._insert(text);
  }

  /**
   * A key a keyboard package pressed (keyboard.key).
   * @param {KeyName} key
   * @returns {Promise<unknown>}
   */
  pressNamed(key) {
    this._beforeKey();
    return this._press(key);
  }

  /**
   * A field in a page's frame (a Browser tab, a site's or a Light app's window) took or lost the
   * focus: on a phone the keyboard follows, a moment late on losing it so moving from one field to
   * the next does not drop and raise it, and not at all while keys are being pressed (a press on
   * the keyboard takes the focus from the frame, which the frame hears as its field losing it). The
   * keys go to that frame's field (`target.run`), whatever has the focus.
   * @param {boolean} editing
   * @param {KeyTarget} target
   * @param {FieldAttrs | null} [attrs] the field's attributes, as the frame's field script read them
   */
  frameField(editing, target, attrs = null) {
    if (!this._wanted()) return;
    this._clearFrameTimer();
    if (editing) {
      this._frame = target;
      this.beforeKey = () => {
        this._lastFrameKeyAt = Date.now();
        target.focus();
      };
      if (attrs !== null) this._field = { word: null, empty: false, info: describeField(attrs) };
      this._follow();
      return;
    }
    if (this._typing()) return;
    this._frameTimer = setTimeout(() => {
      this._frameTimer = null;
      if (this._typing()) return;
      this._dropFrame();
      this.close();
    }, 400);
  }

  /** A finger landed on the keyboard: what follows is typing, not the frame's field letting go. */
  pressStarted() {
    this._lastFrameKeyAt = Date.now();
    this._clearFrameTimer();
  }

  /** @returns {boolean} whether a key was pressed a moment ago */
  _typing() {
    return Date.now() - this._lastFrameKeyAt < 800;
  }

  _clearFrameTimer() {
    if (this._frameTimer !== null) clearTimeout(this._frameTimer);
    this._frameTimer = null;
  }

  /** The keys go to the shell's own page again. */
  _dropFrame() {
    this._clearFrameTimer();
    this._frame = null;
    this.beforeKey = null;
  }

  /** The focused field changed (typed into, or its caret moved). @param {Field} field */
  fieldChanged(field) {
    this._field = field;
    this._publishField();
    if (this.shown.value) this._showOffers(true);
  }

  /** The focus left the fields (not for another field or a page's frame). @returns {void} */
  fieldLeft() {
    this._field = { word: null, empty: false, info: PLAIN_FIELD };
    this._dropFrame();
    this.close();
  }

  _beforeKey() {
    if (typeof this.beforeKey === "function") this.beforeKey();
  }

  /**
   * One edit, after those before it, in the focused field: a frame's when one is the target, then
   * the shell's own page's; through the backend (Chromium's own input) only when neither had a
   * field to take it.
   * @param {KeyOp} op
   * @returns {Promise<unknown>}
   */
  _send(op) {
    const targets = [this._frame, this._page].filter((one) => one !== null);
    const viaBackend = () => {
      const call = backend().call;
      return "text" in op ? call.insertText(op.text) : call.pressKey("key" in op ? op.key : op.chord, modifierMask(op));
    };
    const edit = async () => {
      for (const target of targets) if (typedInFrame(await target.type(op))) return;
      await viaBackend();
    };
    this._queue = this._queue.then(edit).catch((error) => {
      void backend().log("warn", "keyboard: " + String(error));
    });
    return this._queue;
  }

  /** @param {string} text */
  _insert(text) {
    return this._send({ text });
  }

  /** @param {KeyName} key */
  _press(key) {
    return this._send({ key });
  }

  /** The pressed modifiers, with only the active ones named. @returns {KeyMods} */
  _mods() {
    /** @type {KeyMods} */
    const mods = {};
    if (this.ctrl.value !== "off") mods.ctrl = true;
    if (this.alt.value !== "off") mods.alt = true;
    if (this.shift.value !== "off") mods.shift = true;
    return mods;
  }

  /** A named key with the modifiers held or locked now. @param {KeyName} key @returns {KeyOp} */
  _keyOp(key) {
    const mods = this._mods();
    return /** @type {KeyOp} */ (Object.keys(mods).length > 0 ? { key, ...mods } : { key });
  }

  /**
   * A held (once) modifier lets go after the key; a lock stays.
   * @param {boolean} [withShift] whether a held shift lets go too
   */
  _consumeOnce(withShift = false) {
    if (this.ctrl.value === "once") this.ctrl.value = "off";
    if (this.alt.value === "once") this.alt.value = "off";
    if (withShift && this.shift.value === "once") {
      this.shift.value = "off";
      this._shiftTapped = false;
    }
  }

  /** @param {KeyName} key */
  _pressWithMods(key) {
    const op = this._keyOp(key);
    this._consumeOnce(true);
    return this._send(op);
  }

  /** @returns {string | null} */
  _fieldWord() {
    return this._field.word;
  }


  /**
   * What the strip offers in a login field: up to two saved logins and the strong password, or
   * nothing. A tap is the passwords controller's, not a word's.
   * @param {import("../lib/passwords.js").LoginOfferEntry[]} offers
   * @param {((index: number) => void) | null} accept
   */
  showLogins(offers, accept) {
    this._loginField = true;
    this.logins.value = offers;
    this._loginAccept = accept;
    this._showOffers();
  }

  /** The focused field is not a login one again: words may be suggested as usual. */
  clearLogins() {
    this._loginField = false;
    this.logins.value = [];
    this._loginAccept = null;
    this._showOffers();
  }

  /**
   * @param {boolean} [fromField] after the field itself changed or took focus
   */
  _showOffers(fromField = false) {
    if (fromField) {
      const known = this._fieldWord();
      if (known !== null) this.word = known;
    }
    if (this._loginField || this.terminal.value) {
      this.offers.value = ["", "", ""];
      return;
    }
    this.offers.value = this._field.info.suggest ? this._suggest.suggest(this.word) : ["", "", ""];
  }

  _endWord() {
    if (this.word.length > 0 && this._field.info.suggest && !this._loginField) this._suggest.learn(this.word);
    this.word = "";
    this._showOffers();
  }

  _putLayer() {
    this._layer?.();
    this._layer = navigation.layer({
      priority: LAYER.keyboard,
      back: () => {
        if (!this.shown.value) return false;
        this.close();
        this.blurField.emit();
        return true;
      },
      home: () => this.close(),
    });
  }

  open() {
    if (this.shown.value) return;
    this.shown.value = true;
    this._putLayer();
    this.typed = "";
    this.lastSpaceAt = 0;
    this.offers.value = ["", "", ""];
    this._applyField();
    void this._suggest.load();
  }

  close() {
    if (!this.shown.value) return;
    this.shown.value = false;
    this.fieldState.value = null;
    this._layer?.();
    this._layer = null;
    this.layer.value = "letters";
    this.shift.value = "off";
    this._shiftTapped = false;
    this.ctrl.value = "off";
    this.alt.value = "off";
    this.terminal.value = false;
    this.extraKeys.value = false;
    this.typed = "";
    this.lastSpaceAt = 0;
    this._loginField = false;
    this.logins.value = [];
    this._loginAccept = null;
  }

  toggle() {
    if (this.shown.value) this.close();
    else this.open();
  }

  /** @param {string} char */
  typeChar(char) {
    this._undo = null;
    this._beforeKey();
    if (this.ctrl.value !== "off" || this.alt.value !== "off") {
      void this._send(/** @type {KeyOp} */ ({ chord: char, ...this._mods() }));
      this._consumeOnce(true);
      return;
    }
    this._insert(char);
    this.typed = (this.typed + char).slice(-2);
    if (isWordChar(char)) {
      this.word += char;
      this._showOffers();
    } else this._endWord();
    this.shift.value = shiftAfterChar(this.layer.value, this.shift.value, this.typed, this._field.info.capitalize);
    if (this.shift.value !== "lock") this._shiftTapped = false;
    this._consumeOnce();
  }

  typeSpace() {
    this._undo = null;
    this._beforeKey();
    if (this.ctrl.value !== "off" || this.alt.value !== "off") {
      this._endWord();
      void this._send(/** @type {KeyOp} */ ({ chord: " ", ...this._mods() }));
      this._consumeOnce(true);
      return;
    }
    const word = this.word;
    const fixed = this._field.info.suggest && word.length >= 2 ? this._suggest.accented(word) : null;
    if (fixed !== null) {
      for (let i = 0; i < word.length; i++) void this._press("Backspace");
      void this._insert(fixed);
      this.word = fixed;
      this.typed = fixed.slice(-2);
    }
    this._endWord();
    const now = Date.now();
    if (isDoubleSpace(this.typed, now, this.lastSpaceAt)) {
      this._press("Backspace");
      this._insert(". ");
      this.typed = (this.typed.slice(0, -1) + ". ").slice(-2);
    } else {
      this._insert(" ");
      this.typed = (this.typed + " ").slice(-2);
    }
    this.lastSpaceAt = now;
    this.shift.value = shiftAfterSpace(this.shift.value, this.typed, this._field.info.capitalize);
    if (this.shift.value !== "lock") this._shiftTapped = false;
    this._consumeOnce();
    if (fixed !== null) this._undo = { typed: word, fixed };
  }

  tapShift() {
    this._beforeKey();
    const next = shiftAfterTap(this.shift.value, this._shiftTapped);
    this._shiftTapped = next === "once";
    this.shift.value = next;
  }

  /** Tap Ctrl or Alt: off to held for the next key, a second tap locks it, a third lets it go. @param {"ctrl" | "alt"} which */
  tapModifier(which) {
    this._beforeKey();
    const state = which === "ctrl" ? this.ctrl : this.alt;
    const current = state.value;
    state.value = current === "off" ? "once" : current === "once" ? "lock" : "off";
  }

  /** Letters and the numbers and symbols, in turn: a lock comes back with the letters (a password's capitals), a once shift goes. */
  toggleLayer() {
    this._beforeKey();
    if (this.layer.value === "letters") {
      this.layer.value = "symbols";
      if (this.shift.value !== "lock") {
        this.shift.value = "off";
        this._shiftTapped = false;
      }
    } else this.layer.value = "letters";
  }

  /** @param {Layer} layer */
  _setSymbols(layer) {
    this._beforeKey();
    this.layer.value = layer;
    if (this.shift.value !== "lock") {
      this.shift.value = "off";
      this._shiftTapped = false;
    }
  }

  /** A named key from the extra keys row or the more keys page, with the modifiers. @param {KeyName} key */
  _actNamed(key) {
    this._undo = null;
    this._beforeKey();
    if (key === "Enter") this._endWord();
    const nav = key === "ArrowLeft" || key === "ArrowRight" || key === "ArrowUp" || key === "ArrowDown" || key === "Home" || key === "End" || key === "PageUp" || key === "PageDown";
    if (nav) {
      this.word = "";
      this._showOffers();
    } else if (key === "Tab" || key === "Escape" || key === "Delete" || key === "Insert" || key.startsWith("F")) this._endWord();
    void this._pressWithMods(key);
  }

  /**
   * A key that is not a character, by its name on the board.
   * @param {string | null} action
   */
  act(action) {
    if (action === "shift") this.tapShift();
    else if (action === "layer") this.toggleLayer();
    else if (action === "backspace") this.pressBackspace();
    else if (action === "space") this.typeSpace();
    else if (action === "enter") this.pressEnter();
    else if (action === "emoji") this.layer.value = "emoji";
    else if (action === "symbols") this._setSymbols("symbols");
    else if (action === "symbols2") this._setSymbols("symbols2");
    else if (action === "more") {
      this._beforeKey();
      this.layer.value = "more";
    } else if (action === "letters") {
      this._beforeKey();
      this.layer.value = "letters";
    } else if (action === "extra") this.toggleExtra();
    else if (action === "ctrl") this.tapModifier("ctrl");
    else if (action === "alt") this.tapModifier("alt");
    else if (action !== null && action.startsWith("key:")) this._actNamed(/** @type {KeyName} */ (action.slice(4)));
  }

  /**
   * The caret moved a character (a finger sliding on the space bar): the word being typed is over.
   * @param {boolean} back left, else right
   */
  moveCaret(back) {
    this._undo = null;
    this._beforeKey();
    void this._press(back ? "ArrowLeft" : "ArrowRight");
    this.word = "";
    this._showOffers();
  }

  pressBackspace() {
    this._beforeKey();
    const undo = this._undo;
    this._undo = null;
    if (undo !== null) {
      for (let i = 0; i <= undo.fixed.length; i++) void this._press("Backspace");
      void this._insert(undo.typed);
      this.word = undo.typed;
      this.typed = undo.typed.slice(-2);
      this.lastSpaceAt = 0;
      this._suggest.learn(undo.typed);
      this._showOffers();
      return;
    }
    const op = this._keyOp("Backspace");
    this._consumeOnce(true);
    void this._send(op);
    if (this.word.length > 0) {
      this.word = this.word.slice(0, -1);
      this._showOffers();
    }
  }

  pressEnter() {
    this._undo = null;
    this._beforeKey();
    this._endWord();
    const op = this._keyOp("Enter");
    this._consumeOnce(true);
    void this._send(op);
  }

  /**
   * A tap on a suggestion: the word typed so far goes, the suggestion and a space come instead.
   * @param {number} index
   */
  async acceptOffer(index) {
    this._undo = null;
    if (this._loginAccept !== null) {
      this._loginAccept(index);
      return;
    }
    const choice = this.offers.value[index];
    if (!choice) return;
    const known = this._fieldWord();
    const count = known !== null ? known.length : this.word.length;
    this.word = "";
    this._beforeKey();
    for (let i = 0; i < count; i++) void this._press("Backspace");
    await this._insert(choice + " ");
    if (this._field.info.suggest) this._suggest.learn(choice);
    this.typed = (choice + " ").slice(-2);
    this.lastSpaceAt = 0;
    if (this.layer.value === "letters" && this.shift.value === "once") this.shift.value = "off";
  }
}

export default new Keyboard();
