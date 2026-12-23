/**
 * @file Carlos's floating card: one card beside the thing the mustache was let go on, or over the
 * bar when nothing was, drawing the state of the turn the controller holds. It shows Carlos's own
 * actions and a field that holds the microphone, the word being said, the strip of a turn at work,
 * the pending confirmation and the ended lines that can be corrected in place. The card measures
 * itself and places itself with lib/card.js; the mark, the ring and the bar's outline are drawn
 * here while the card is open, and the voice and the edge are the card's too.
 */
import View from "@lightstart/light";
import { html, nothing, svg } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import carlos from "../controllers/carlos.js";
import carry from "../controllers/carry.js";
import apps from "../controllers/apps.js";
import keyboard from "../controllers/keyboard.js";
import navigation from "../controllers/navigation.js";
import system from "../controllers/system.js";
import tools from "../controllers/tools.js";
import windows from "../controllers/windows.js";
import { CARD_GAP, cardPlace, cardStretch } from "../lib/card.js";
import { cardActions, cardRequest } from "../lib/card-actions.js";
import { groupedActions, narrowedActions, shownActions } from "../lib/quick-actions.js";
import { HEARD_LINE, PENDING_LINE, pendingLineId, stepLineId } from "../lib/carlos-correct.js";
import { confirmFrom, confirmHeadline, recipientOf } from "../lib/carlos-confirm.js";
import { endedSteps, label, notDoneText, say, sourceWhere, stepText, stripSummary, toolWord } from "../lib/carlos-work.js";
import { ringBox } from "../lib/carry.js";
import { windowId } from "../lib/installed.js";
import { createVoice } from "../attach/carlos-voice.js";
import { MUSTACHE } from "./carlos-boot.js";
import { actionGrid, actionGroups, askPlaceholder, requestOf, titleOf } from "./carlos-card-parts.js";

/** @import { ToolSource } from "@carlos/ai" */
/** @import { TemplateValue } from "@lightstart/light/html" */
/** @import { Signal } from "@lightstart/light/signals" */
/** @import { CardRoom, CardSide } from "../lib/card.js" */
/** @import { Box } from "../lib/carry.js" */
/** @import { Thing as CarriedThing } from "../controllers/carry.js" */

/** @typedef {{ id: number, tool: string, input: unknown, text: string, isError: boolean, status: string, undo?: { tool: string, input: unknown }, source?: ToolSource }} EndedStep */
/** @typedef {{ key: string, x: number, y: number, height: number, max: number, side: CardSide, mark: { x: number, y: number }, markShown: boolean, ring: Box | null, tall: boolean }} Layout */
/** @typedef {{ id: number, x: number, y: number }} Mic */
/** @typedef {{
 *   phase: string,
 *   typed: boolean,
 *   telling: boolean,
 *   strip: boolean,
 *   overBar: boolean,
 *   open: boolean,
 *   ask: boolean,
 *   workingShort: boolean,
 *   width: number,
 *   pointed: CarriedThing | null,
 *   chain: readonly import("@carlos/ai").Thing[],
 *   moreOpen: boolean,
 *   key: string,
 * }} CardState */

const TICKS = [6, 12, 18, 24, 16, 10, 20, 26, 18, 12, 16, 22, 14, 8, 18, 24, 12, 10];

/** @param {string} id @returns {string} */
const appName = (id) => apps.shell.value.find((entry) => entry.id === id)?.name ?? apps.byId(id)?.name ?? id;

/** @param {ToolSource | undefined} source @returns {boolean} */
const isOffered = (source) => source !== undefined && source.kind !== "built-in";

/** @param {unknown} value @returns {Record<string, unknown>} */
const recordOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {string} */
const displayValue = (value) => (typeof value === "string" ? value : JSON.stringify(value));

class CarlosCard extends View {
  /** @type {Signal<Layout | null>} */
  layout = signal(/** @type {Layout | null} */ (null));
  /** @type {Signal<number>} */
  tick = signal(0);
  /** @type {string} */
  _draft = "";
  /** @type {number | null} */
  _caret = null;
  _moreOpen = false;
  _editKey = "";
  _editDraft = "";
  _baseHeight = 0;
  /** @type {Mic | null} */
  _mic = null;
  _holding = false;
  _focusField = false;
  _focusedForHears = false;
  _pointedKey = "";
  _pointedFront = false;
  /** @type {ReturnType<typeof navigation.layer> | null} */
  _moreLayer = null;
  /** @type {ResizeObserver | null} */
  _resize = null;
  /** @type {Element | null} */
  _observed = null;

  connected() {
    this.id = "carlos";
    const voice = createVoice();
    carlos.attachVoice(voice);
    this._resize = new ResizeObserver(() => {
      void this.$requestUpdate();
    });
    window.addEventListener("resize", this._resizeWindow);
    window.addEventListener("pointermove", this._pointerMove);
    window.addEventListener("pointerup", this._pointerUp);
    window.addEventListener("pointercancel", this._pointerCancel);
    this.$own(() => {
      carlos.attachVoice(null);
      this._resize?.disconnect();
      this._resize = null;
      window.removeEventListener("resize", this._resizeWindow);
      window.removeEventListener("pointermove", this._pointerMove);
      window.removeEventListener("pointerup", this._pointerUp);
      window.removeEventListener("pointercancel", this._pointerCancel);
      this._moreLayer?.();
      this._moreLayer = null;
    });
    return null;
  }

  _resizeWindow = () => {
    this.tick.value += 1;
    void this.$requestUpdate();
  };

  /** @param {PointerEvent} event */
  _pointerMove = (event) => {
    const current = this._mic;
    if (current === null || event.pointerId !== current.id) return;
    const zoom = system.viewport().zoom;
    const dx = (event.clientX - current.x) / zoom;
    const dy = (event.clientY - current.y) / zoom;
    if (dx * dx + dy * dy > 3600) this._cancelMic();
  };

  /** @param {PointerEvent} event */
  _pointerUp = (event) => {
    const current = this._mic;
    if (current === null || event.pointerId !== current.id) return;
    this._mic = null;
    this._holding = false;
    this._releaseCapture(current.id);
    void carlos.stopListening();
    void this.$requestUpdate();
  };

  /** @param {PointerEvent} event */
  _pointerCancel = (event) => {
    const current = this._mic;
    if (current === null || event.pointerId !== current.id) return;
    this._cancelMic();
  };

  /** @param {number} id */
  _releaseCapture(id) {
    const target = this.querySelector(".cc-mic");
    if (!(target instanceof Element)) return;
    try {
      if (target.hasPointerCapture(id)) target.releasePointerCapture(id);
    } catch {}
  }

  _cancelMic() {
    const current = this._mic;
    if (current === null) return;
    this._mic = null;
    this._holding = false;
    this._releaseCapture(current.id);
    carlos.cancel();
    carlos.typeRequest();
    void this.$requestUpdate();
  }

  _sendMode() {
    return this._draft.trim().length > 0 || carlos.hears.peek() === false;
  }

  /** @param {PointerEvent} event */
  _micDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    if (carlos.phase.peek() === "listening") return;
    if (this._sendMode()) return;
    event.preventDefault();
    this._holding = true;
    this._mic = { id: event.pointerId, x: event.clientX, y: event.clientY };
    const target = event.currentTarget;
    if (target instanceof HTMLElement) {
      try {
        target.setPointerCapture(event.pointerId);
      } catch {}
    }
    carlos.startListening();
    void this.$requestUpdate();
  }

  _micClick() {
    if (carlos.phase.peek() === "listening") return;
    if (this._sendMode()) this._submit();
  }

  _submit() {
    const text = this._draft.trim();
    if (text.length === 0) return;
    this._draft = "";
    this._caret = null;
    this._moreOpen = false;
    this._focusField = false;
    void carlos.ask(text);
    void this.$requestUpdate();
  }

  /** @param {string} id */
  _choose(id) {
    const request = cardRequest(id, requestOf);
    this._moreOpen = false;
    if (request.how === "ask") {
      this._draft = "";
      this._caret = null;
      this._focusField = false;
      void carlos.ask(request.words);
      void this.$requestUpdate();
      return;
    }
    this._draft = request.words;
    this._caret = request.words.length;
    this._focusField = true;
    void this.$requestUpdate();
  }

  _more() {
    this._moreOpen = true;
    void this.$requestUpdate();
  }

  /** @param {boolean} want */
  _syncMoreLayer(want) {
    if (want && this._moreLayer === null) {
      this._moreLayer = navigation.layer({
        priority: 86,
        back: () => {
          this._moreOpen = false;
          void this.$requestUpdate();
          return true;
        },
      });
    } else if (!want && this._moreLayer !== null) {
      const teardown = this._moreLayer;
      this._moreLayer = null;
      teardown();
    }
  }

  /** @param {HTMLInputElement} field @param {number} caret */
  _focus(field, caret) {
    field.focus();
    try {
      field.setSelectionRange(caret, caret);
    } catch {}
  }

  /** @param {string} phase @param {boolean} typed @param {boolean} strip @param {boolean} telling @param {string} answer @param {boolean} open @param {number} screenWidth @returns {number} */
  _width(phase, typed, strip, telling, answer, open, screenWidth) {
    if (!open) return 0;
    const room = Math.max(0, screenWidth - 32);
    const ask = !strip && !telling && ((typed && phase === "idle") || phase === "listening");
    if (ask) return Math.min(room, 420);
    if (phase === "done" && (answer.length > 60 || answer.includes("\n"))) return Math.min(room, 340);
    return Math.min(room, 300);
  }

  /** @returns {CardState} */
  _state() {
    const phase = carlos.phase.value;
    const typed = carlos.typed.value;
    const telling = carlos.telling.value;
    const carrying = carry.carry.value.phase !== "idle";
    const steps = carlos.steps.value;
    const paused = carlos.paused.value;
    const over = carlos.over.value;
    const strip = phase === "working" && !telling && (steps.length > 0 || paused || over);
    const overBar = strip || telling;
    const open = !carrying && phase !== "cancelled" && (phase !== "idle" || typed);
    const ask = open && !strip && !telling && ((typed && phase === "idle") || phase === "listening");
    const workingShort = open && !strip && !telling && (phase === "heard" || phase === "working");
    const pointed = carry.pointed.value;
    const chain = pointed?.answer.chain ?? [];
    const moreOpen = this._moreOpen && ask;
    const view = system.viewport();
    const front = windows.front.value;
    const frontOwner = tools.frontOwner.value;
    const width = this._width(phase, typed, strip, telling, carlos.answer.value, open, view.width);
    system.width.value;
    system.size.value;
    keyboard.shown.value;
    const key = [
      phase,
      strip ? 1 : 0,
      telling ? 1 : 0,
      ask ? 1 : 0,
      workingShort ? 1 : 0,
      String(width),
      moreOpen ? 1 : 0,
      pointed === null ? "-" : `${String(pointed.box.x)},${String(pointed.box.y)},${String(pointed.box.w)},${String(pointed.box.h)}:${pointed.owner.kind}:${pointed.owner.id}:${pointed.owner.name}`,
      this._pointedFront ? 1 : 0,
      String(view.width),
      String(view.height),
      String(view.zoom),
      String(this.tick.value),
      front ?? "-",
      frontOwner === null ? "-" : `${frontOwner.kind}:${frontOwner.id}:${frontOwner.name}`,
    ].join("|");
    return { phase, typed, telling, strip, overBar, open, ask, workingShort, width, pointed, chain, moreOpen, key };
  }

  /** @param {CarriedThing} pointed @returns {boolean} */
  _sameFront(pointed) {
    const owner = pointed.owner;
    const front = windows.front.value;
    if (owner.kind === "system") return front === null;
    if (owner.kind === "app") return front === owner.id || front === windowId(owner.id);
    const current = tools.frontOwner.value;
    if (current === null) return false;
    return current.kind === owner.kind && (current.id === owner.id || current.name === owner.name);
  }

  /** @param {CarriedThing | null} pointed */
  _trackPointed(pointed) {
    const found = pointed;
    const next = found === null ? "" : `${found.owner.kind}:${found.owner.id}:${found.owner.name}:${String(found.box.x)},${String(found.box.y)},${String(found.box.w)},${String(found.box.h)}`;
    if (next === this._pointedKey) return;
    this._pointedKey = next;
    this._pointedFront = found !== null && this._sameFront(found);
  }

  /** @param {CardState} state @returns {Box | null} */
  _thingForPlace(state) {
    const pointed = state.pointed;
    if (pointed === null) return null;
    if (state.overBar) return null;
    if (state.phase === "done" && this._pointedFront && !this._sameFront(pointed)) return null;
    return pointed.box;
  }

  /**
   * The room the card may take in layout pixels: the status bar's height above, the bar's top or the
   * keyboard's top below, and a 16 px side margin.
   * @param {{ width: number, height: number, zoom: number }} view
   * @returns {CardRoom}
   */
  _room(view) {
    const root = getComputedStyle(document.documentElement);
    let top = 0;
    const status = document.querySelector("carlos-statusbar");
    if (status instanceof Element) {
      const rect = status.getBoundingClientRect();
      if (rect.height > 0) top = rect.bottom / view.zoom;
    }
    if (top <= 0) {
      const value = parseFloat(root.getPropertyValue("--carlos-status"));
      if (Number.isFinite(value) && value > 0) top = value;
    }
    let bottom = view.height - 62;
    let keyboardUp = false;
    const board = document.querySelector("carlos-keyboard");
    if (keyboard.shown.peek() && board instanceof Element && !board.hasAttribute("hidden")) {
      const rect = board.getBoundingClientRect();
      if (rect.height > 0) {
        bottom = rect.top / view.zoom;
        keyboardUp = true;
      }
    }
    if (!keyboardUp) {
      const clear = parseFloat(root.getPropertyValue("--layout-navbar-clear"));
      if (Number.isFinite(clear) && clear > 0) bottom = view.height - clear;
    }
    return { top, bottom, side: 16, keyboard: keyboardUp };
  }

  /** @param {Layout} a @param {Layout} b @returns {boolean} */
  _sameLayout(a, b) {
    if (a.key !== b.key || a.x !== b.x || a.y !== b.y || a.height !== b.height || a.max !== b.max || a.side !== b.side || a.tall !== b.tall || a.markShown !== b.markShown) return false;
    if (a.mark.x !== b.mark.x || a.mark.y !== b.mark.y) return false;
    if (a.ring === null || b.ring === null) return a.ring === b.ring;
    return a.ring.x === b.ring.x && a.ring.y === b.ring.y && a.ring.w === b.ring.w && a.ring.h === b.ring.h;
  }

  /** @param {Element | null} card */
  _observe(card) {
    if (this._observed === card) return;
    this._resize?.disconnect();
    this._observed = card;
    if (card !== null) this._resize?.observe(card);
  }

  updated() {
    const state = this._state();
    this._trackPointed(state.pointed);
    if (!state.open) {
      this._draft = "";
      this._caret = null;
      this._moreOpen = false;
      this._holding = false;
      this._mic = null;
      this._focusField = false;
      this._focusedForHears = false;
      this._editKey = "";
      this._syncMoreLayer(false);
      this._observe(null);
      if (this.layout.peek() !== null) this.layout.value = null;
      return;
    }
    if (!state.ask) this._moreOpen = false;
    this._syncMoreLayer(state.ask && this._moreOpen);
    const card = /** @type {HTMLElement | null} */ (this.querySelector(".ccard"));
    if (card === null) return;
    this._observe(card);
    const view = system.viewport();
    const rect = card.getBoundingClientRect();
    const naturalHeight = rect.height / view.zoom;
    const naturalWidth = rect.width / view.zoom;
    const tall = state.moreOpen;
    if (!tall) this._baseHeight = naturalHeight;
    const room = this._room(view);
    const max = room.bottom - room.top - 2 * CARD_GAP;
    const cardSize = { width: naturalWidth > 0 ? naturalWidth : state.width, height: Math.min(max, tall && this._baseHeight > 0 ? this._baseHeight : naturalHeight) };
    const thingBox = this._thingForPlace(state);
    const place = cardPlace(thingBox, cardSize, { width: view.width, height: view.height }, room);
    let y = place.y;
    let height = cardSize.height;
    if (tall) {
      const stretch = cardStretch(place, cardSize, room);
      y = stretch.y;
      height = stretch.height;
    }
    const markShown = !state.overBar;
    const gone = state.pointed !== null && state.phase === "done" && this._pointedFront && !this._sameFront(state.pointed);
    const ring = markShown && state.pointed !== null && !gone ? ringBox(state.pointed.box, { width: view.width, height: view.height }) : null;
    const next = { key: state.key, x: place.x, y, height, max, side: place.side, mark: place.mark, markShown, ring, tall };
    const before = this.layout.peek();
    const changed = before === null || !this._sameLayout(before, next);
    if (changed) this.layout.value = next;
    const hears = carlos.hears.value;
    if (hears) this._focusedForHears = false;
    if (state.ask && !hears && !this._focusedForHears && !this._focusField) this._focusField = true;
    if (changed) return;
    if (this._caret !== null) {
      const field = this.querySelector(".cc-field");
      if (field instanceof HTMLInputElement && document.activeElement === field) {
        try {
          field.setSelectionRange(this._caret, this._caret);
        } catch {}
      }
      this._caret = null;
    }
    if (this._focusField) {
      const field = this.querySelector(".cc-field");
      if (field instanceof HTMLInputElement) {
        this._focus(field, field.value.length);
        if (!hears) this._focusedForHears = true;
      }
      this._focusField = false;
    }
  }

  render() {
    const state = this._state();
    const layout = this.layout.value;
    const shown = layout !== null && layout.key === state.key;
    if (!state.open) return html`<carlos-edge></carlos-edge>`;
    const dismissable = state.ask || state.phase === "done" || state.phase === "stopped" || state.phase === "error";
    const layer = dismissable || state.phase === "confirm";
    const over = state.overBar || state.pointed === null || (state.phase === "done" && this._pointedFront && state.pointed !== null && !this._sameFront(state.pointed)) || (shown && layout !== null && layout.side === "bar");
    const style = this._cardStyle(state, layout, shown);
    return html`
      <carlos-edge></carlos-edge>
      ${layer ? html`<div class="scrim" aria-hidden="true" @click=${() => { if (dismissable) carlos.dismiss(); }}></div>` : nothing}
      ${shown && layout !== null && layout.ring !== null
        ? html`<div class="ring" style=${"transform:translate(" + layout.ring.x + "px," + layout.ring.y + "px);width:" + layout.ring.w + "px;height:" + layout.ring.h + "px"} aria-hidden="true"></div>`
        : nothing}
      <div class=${"ccard open" + (over ? " over" : "") + (state.moreOpen && state.ask ? " tall" : "")} role="dialog" aria-label=${label("carlos.eyebrow", "Carlos")} style=${style}>
        ${this._content(state)}
      </div>
      ${shown && layout !== null && layout.markShown
        ? html`<div class="mark" style=${"transform:translate(" + layout.mark.x + "px," + layout.mark.y + "px) translate(-50%,-50%)"} aria-hidden="true">
            <svg viewBox="6 76 244 102" width="38">${svg`<path d=${MUSTACHE}></path>`}</svg>
          </div>
          <div class="hole" aria-hidden="true">
            <svg viewBox="6 76 244 102" width="26">${svg`<path d=${MUSTACHE}></path>`}</svg>
          </div>`
        : nothing}
    `;
  }

  /** @param {CardState} state @param {Layout | null} layout @param {boolean} shown @returns {string} */
  _cardStyle(state, layout, shown) {
    const parts = ["width:" + state.width + "px"];
    if (shown && layout !== null) {
      parts.push("transform:translate(" + layout.x + "px," + layout.y + "px)");
      if (layout.tall) parts.push("height:" + layout.height + "px");
      parts.push("max-height:" + layout.max + "px");
      parts.push("visibility:visible");
    } else {
      parts.push("visibility:hidden");
    }
    return parts.join(";");
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _content(state) {
    if (state.ask) return this._ask(state);
    if (state.phase === "confirm") return this._confirm(state);
    if (state.phase === "done") return this._done(state);
    if (state.phase === "stopped") return this._stopped(state);
    if (state.phase === "error") return this._error(state);
    if (state.telling) return this._telling(state);
    if (state.strip) return this._strip();
    if (state.workingShort) return this._workingShort();
    return nothing;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _ask(state) {
    const actions = cardActions(state.chain, titleOf);
    const narrowed = narrowedActions(actions, this._draft);
    const groups = groupedActions(narrowed);
    const shown = shownActions(narrowed);
    const placeholder = state.moreOpen
      ? label("carlos.askMorePlaceholder", "Ask, or type to find")
      : askPlaceholder(state.pointed, state.chain);
    const list = state.moreOpen
      ? groups.length > 0
        ? actionGroups(groups, state.chain, (id) => this._choose(id))
        : nothing
      : narrowed.length > 0
        ? actionGrid(shown.actions, shown.more, (id) => this._choose(id), () => this._more())
        : nothing;
    return html`${list}${this._askRow(state, placeholder)}`;
  }

  /** @param {CardState} state @param {string} placeholder @returns {TemplateValue} */
  _askRow(state, placeholder) {
    const listening = state.phase === "listening";
    const hearing = listening && !state.telling;
    if (hearing) {
      const held = this._holding;
      const text = held ? label("carlos.letGoToSend", "Let go to send") : label("carlos.listening", "Listening");
      return html`<div class="cc-ask">
        <div class="cc-hear">${this._ticks(14)}<span>${text}</span></div>
        <button type="button" class="cc-mic on" aria-label=${held ? label("carlos.speaking", "Speaking") : label("carlos.listening", "Listening")}
          @click=${() => this._micClick()}
          @pointerdown=${(/** @type {PointerEvent} */ event) => this._micDown(event)}
          @pointermove=${this._pointerMove}
          @pointerup=${this._pointerUp}
          @pointercancel=${this._pointerCancel}>
          <lc-icon name="os-mic"></lc-icon>
        </button>
      </div>`;
    }
    const send = this._draft.trim().length > 0 || carlos.hears.value === false;
    return html`<div class="cc-ask">
      <input class="cc-field" type="text" .value=${this._draft} placeholder=${placeholder} aria-label=${placeholder} autocomplete="off"
        @input=${(/** @type {Event} */ event) => {
          const field = event.target;
          if (!(field instanceof HTMLInputElement)) return;
          this._draft = field.value;
          this._caret = field.selectionStart ?? field.value.length;
          void this.$requestUpdate();
        }}
        @keydown=${(/** @type {KeyboardEvent} */ event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            this._submit();
          }
        }} />
      <button type="button" class=${"cc-mic" + (send ? " on" : "")} aria-label=${send ? label("carlos.send", "Send") : label("carlos.holdToSpeak", "Hold to speak")}
        @click=${() => this._micClick()}
        @pointerdown=${(/** @type {PointerEvent} */ event) => this._micDown(event)}
        @pointermove=${this._pointerMove}
        @pointerup=${this._pointerUp}
        @pointercancel=${this._pointerCancel}>
        <lc-icon name=${send ? "os-send" : "os-mic"}></lc-icon>
      </button>
    </div>`;
  }

  /** @param {number} count @returns {TemplateValue} */
  _ticks(count) {
    return html`<div class="cf-level small" aria-hidden="true">${TICKS.slice(0, count).map((height, index) => html`<i style=${`height:${height}px;animation-delay:${String((index % 7) * 90)}ms`}></i>`)}</div>`;
  }

  /** @param {boolean} editable @returns {TemplateValue} */
  _said(editable) {
    const heard = carlos.heard.value;
    if (heard.length === 0) return nothing;
    const marked = carlos.yours.value.includes(HEARD_LINE);
    if (carlos.editing.value === HEARD_LINE) {
      return html`<div class="cc-said edit">${this._editField(HEARD_LINE, heard, label("carlos.youSaid", "You said"))}</div>`;
    }
    const content = html`“${heard}”${marked ? html`<span class="you">${label("carlos.you", "you")}</span>` : nothing}`;
    if (!editable) return html`<div class="cc-said">${content}</div>`;
    return html`<button type="button" class="cc-said cc-said-btn" @click=${() => this._beginEdit(HEARD_LINE, heard)}>${content}</button>`;
  }

  /** @returns {TemplateValue} */
  _workingShort() {
    const editing = carlos.editing.value;
    return html`${this._said(false)}
      <div class="cc-hi">${label("carlos.working", "Working")}</div>
      ${editing.length > 0
        ? this._editActions(editing)
        : html`<div class="cc-acts"><button type="button" class="cf-act" @click=${() => carlos.cancel()}>${label("carlos.cancel", "Cancel")}</button></div>`}`;
  }

  /** @returns {TemplateValue} */
  _strip() {
    const steps = carlos.steps.value;
    const paused = carlos.paused.value;
    const over = carlos.over.value;
    const where = carlos.where.value;
    const note = carlos.note.value;
    const summary = stripSummary(steps, { paused, over });
    const running = [...steps].reverse().find((step) => step.status === "running");
    const now = over
      ? say("carlos.takeOverHeadline", "You have {where}", { where: where.length > 0 ? where : label("carlos.theApp", "the app") })
      : paused
        ? label("carlos.paused", "Paused")
        : running !== undefined
          ? toolWord(running.tool)
          : label("carlos.working", "Working");
    let sub = "";
    if (over) sub = label("carlos.takeOverSub", "Continue, and Carlos reads what you changed.");
    else if (paused) {
      const head = summary.stepNumber > 0 ? say("carlos.afterStep", "After step {n}", { n: summary.stepNumber }) : "";
      const outcome = summary.outcome.length > 0 ? summary.outcome : "";
      sub = [head, outcome, label("carlos.tellHint", "Hold the mustache to tell him something.")].filter((part) => part.length > 0).join(" · ");
    } else if (summary.stepNumber > 0) {
      const head = say("carlos.step", "Step {n}", { n: summary.stepNumber });
      sub = [head, summary.previous].filter((part) => part.length > 0).join(" · ");
    }
    const actions = over
      ? html`<button type="button" class="cf-act" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button><button type="button" class="cf-act commit" @click=${() => carlos.continueTurn()}>${label("carlos.continue", "Continue")}</button>`
      : paused
        ? html`<button type="button" class="cf-act" @click=${() => carlos.takeOver()}>${label("carlos.takeOver", "Take over")}</button><button type="button" class="cf-act" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button><button type="button" class="cf-act commit" @click=${() => carlos.continueTurn()}>${label("carlos.continue", "Continue")}</button>`
        : html`<button type="button" class="cf-act" @click=${() => carlos.pause()}>${label("carlos.pause", "Pause")}</button><button type="button" class="cf-act" @click=${() => carlos.takeOver()}>${label("carlos.takeOver", "Take over")}</button><button type="button" class="cf-act end" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button>`;
    return html`<div class="cc-strip">
      <div class="cc-eyebrow">${label("carlos.eyebrow", "Carlos")}${where.length > 0 ? " · " + where : ""}</div>
      <div class="cc-hi">${now}</div>
      ${sub.length > 0 ? html`<div class="cc-sub">${sub}</div>` : nothing}
      ${note.length > 0 ? html`<div class="cc-note">${say("carlos.noteSpoken", "You said “{note}”", { note })}</div>` : nothing}
      <div class="cc-acts">${actions}</div>
    </div>`;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _telling(state) {
    const where = carlos.where.value;
    const whereText = where.length > 0 ? say("carlos.pausedIn", "paused in {where}", { where }) : "";
    const rows = this._rows(state, false);
    return html`<div class="cc-eyebrow">${label("carlos.eyebrow", "Carlos")}${where.length > 0 ? " · " + whereText : ""}</div>
      <div class="cc-hi">${label("carlos.listening", "Listening")}</div>
      ${rows.length > 0 ? html`<dl class="cc-rows">${rows}</dl>` : nothing}`;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _confirm(state) {
    const pending = carlos.pending.value;
    const headline = pending === null ? label("carlos.confirm", "Confirm") : confirmHeadline(pending.tool, pending.input, pending.source);
    const editing = carlos.editing.value;
    const rows = this._rows(state, true);
    return html`${this._said(true)}
      <div class="cc-hi">${headline}</div>
      ${rows.length > 0 ? html`<dl class="cc-rows">${rows}</dl>` : nothing}
      ${this._errorNote()}
      ${editing.length > 0 ? this._editActions(editing) : this._confirmActions(pending)}`;
  }

  /** @param {{ tool: string, input: unknown, source?: ToolSource } | null} pending @returns {TemplateValue} */
  _confirmActions(pending) {
    const commit = pending !== null && isOffered(pending.source) ? label("carlos.allow", "Allow") : label("carlos.send", "Send");
    return html`<div class="cc-acts">
      <button type="button" class="cf-act" @click=${() => carlos.change()}>${label("carlos.change", "Change")}</button>
      <button type="button" class="cf-act commit" @click=${() => carlos.confirm(true)}>${commit}</button>
    </div>`;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _done(state) {
    const answer = carlos.answer.value;
    const long = answer.length > 60 || answer.includes("\n");
    const editing = carlos.editing.value;
    const rows = this._rows(state, true);
    const source = carlos.answeredBy.value.length > 0
      ? html`<div class="cc-line dim">${label("carlos.answeredBy", "Answered by")} ${carlos.answeredBy.value}</div>`
      : nothing;
    return html`${this._said(true)}
      ${answer.length > 0 && long
        ? html`<div class="cc-line">${answer}</div>`
        : html`<div class="cc-hi">${answer.length > 0 ? answer : label("carlos.done", "Done")}</div>`}
      ${rows.length > 0 ? html`<dl class="cc-rows">${rows}</dl>` : nothing}
      ${this._errorNote()}
      ${this._kept()}
      ${source}
      ${editing.length > 0 ? this._editActions(editing) : this._doneActions()}`;
  }

  /** @returns {TemplateValue} */
  _doneActions() {
    const list = endedSteps(carlos.records.value, carlos.steps.value);
    if (list.length > 1) {
      return html`<div class="cc-acts">
        <button type="button" class="cf-act" @click=${() => void carlos.undoAll()}>${label("carlos.undoAll", "Undo all")}</button>
        <button type="button" class="cf-act commit" @click=${() => carlos.dismiss()}>${label("carlos.keep", "Keep")}</button>
      </div>`;
    }
    if (carlos.undo.value !== null) {
      return html`<div class="cc-acts"><button type="button" class="cf-act" @click=${() => void carlos.undoLast()}>${label("carlos.undo", "Undo")}</button></div>`;
    }
    return nothing;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _stopped(state) {
    const editing = carlos.editing.value;
    const rows = this._rows(state, true);
    const notes = [
      this._kept(),
      html`<div class="cc-line dim">${label("carlos.notDone", "Not done")}: ${this._notDone()}</div>`,
      html`<div class="cc-line dim">${label("carlos.stoppedNote", "The app stays where Carlos left it.")}</div>`,
    ];
    return html`${this._said(true)}
      <div class="cc-hi">${label("carlos.stopped", "Stopped")}</div>
      ${rows.length > 0 ? html`<dl class="cc-rows">${rows}</dl>` : nothing}
      ${this._errorNote()}
      ${notes}
      ${editing.length > 0
        ? this._editActions(editing)
        : html`<div class="cc-acts"><button type="button" class="cf-act" @click=${() => void carlos.startAgain()}>${label("carlos.startAgain", "Start again")}</button></div>`}`;
  }

  /** @param {CardState} state @returns {TemplateValue} */
  _error(state) {
    const headline = carlos.error.value.length > 0 ? carlos.error.value : label("carlos.error", "Something went wrong");
    const editing = carlos.editing.value;
    const rows = this._rows(state, false);
    return html`${this._said(false)}
      <div class="cc-hi">${headline}</div>
      ${carlos.unreachable.value ? html`<div class="cc-line dim">${label("carlos.unreachableHint", "Check that it is on, and that this phone is on Wi-Fi.")}</div>` : nothing}
      ${rows.length > 0 ? html`<dl class="cc-rows">${rows}</dl>` : nothing}
      ${editing.length > 0
        ? this._editActions(editing)
        : carlos.unreachable.value
          ? html`<div class="cc-acts"><button type="button" class="cf-act" @click=${() => void carlos.startAgain()}>${label("carlos.tryAgain", "Try again")}</button></div>`
          : nothing}`;
  }

  /** @returns {TemplateValue} */
  _kept() {
    const kept = carlos.couldNot.value;
    if (kept.length === 0) return nothing;
    const names = [...new Set(kept.map((step) => toolWord(step.tool)))].join(", ");
    return html`<div class="cc-line dim">${say("carlos.keptSteps", "Kept: {names}", { names })}</div>`;
  }

  /** @returns {TemplateValue} */
  _errorNote() {
    if (carlos.error.value.length === 0 || carlos.phase.value === "error") return nothing;
    return html`<div class="cc-line dim">${carlos.error.value}</div>`;
  }

  _notDone() {
    const steps = carlos.steps.value;
    const pending = steps.filter((step) => step.status === "running" || step.status === "stopped");
    if (pending.length > 0) return notDoneText(steps);
    const records = endedSteps(carlos.records.value, steps);
    const unfinished = records.filter((step) => step.status === "running" || step.status === "stopped");
    if (unfinished.length > 0) return notDoneText(steps);
    return steps.length > 0 ? label("carlos.notDoneNothing", "nothing else") : label("carlos.nothingDone", "nothing was done");
  }

  /** @param {CardState} state @param {boolean} editable @returns {import("@lightstart/light/html").TemplateResult[]} */
  _rows(state, editable) {
    const rows = [];
    const phase = state.phase;
    const heard = carlos.heard.value;
    const yours = carlos.yours.value;
    const editing = carlos.editing.value;
    if (phase === "listening" && state.telling) {
      if (heard.length > 0) rows.push(this._line(label("carlos.task", "The task"), "“" + heard + "”"));
      rows.push(this._line(label("carlos.adding", "Adding"), label("carlos.listening", "Listening"), true));
    }
    for (const mark of carlos.marked.value)
      rows.push(this._line(toolWord(mark.tool), html`${mark.text}<span class="you">${label("carlos.you", "you")}</span>`));
    if (phase === "done" || phase === "stopped" || phase === "confirm" || phase === "error") {
      const list = endedSteps(carlos.records.value, carlos.steps.value);
      list.forEach((step, index) => rows.push(this._stepRow(step, index, editable, editing)));
    } else {
      for (const step of carlos.steps.value) rows.push(this._line(toolWord(step.tool), stepText(step.status, step.text), step.status === "running" || step.status === "declined" || step.status === "refused" || step.status === "stopped"));
    }
    const pending = carlos.pending.value;
    if (pending !== null && phase === "confirm") rows.push(...this._confirmRows(pending.tool, pending.input, pending.source, editable, yours));
    return rows;
  }

  /**
   * @param {string} name
   * @param {TemplateValue} value
   * @param {boolean} [pending]
   * @returns {import("@lightstart/light/html").TemplateResult}
   */
  _line(name, value, pending = false) {
    return html`<dt class="eyebrow">${name}</dt><dd class=${pending ? "pending" : ""}>${value}</dd>`;
  }

  /**
   * @param {string} name
   * @param {TemplateValue} content
   * @param {boolean} editable
   * @param {string} raw
   * @returns {import("@lightstart/light/html").TemplateResult}
   */
  _lineInput(name, content, editable, raw) {
    if (!editable) return html`<dd>${content}</dd>`;
    return html`<dd><button type="button" class="cc-line-btn" @click=${() => this._beginEdit(name, raw)}>${content}</button></dd>`;
  }

  /** @param {EndedStep} step @param {number} index @param {boolean} editable @param {string} editing */
  _stepRow(step, index, editable, editing) {
    const id = stepLineId(index);
    const title = toolWord(step.tool);
    const where = sourceWhere(step.source, step.source?.kind === "app" ? appName(step.source.id) : "");
    const content = html`${stepText(step.status, step.text)}${where.length > 0 ? html`<span class="where"> · ${where}</span>` : nothing}`;
    if (editing === id) return html`<dt class="eyebrow">${title}</dt><dd class="edit">${this._editField(id, step.text, title)}</dd>`;
    return html`<dt class="eyebrow">${title}</dt>${this._lineInput(id, content, editable, step.text)}`;
  }

  /**
   * @param {string} title
   * @param {TemplateValue} content
   * @param {string} id
   * @param {boolean} editable
   * @param {string} raw
   * @param {boolean} marked
   */
  _fieldRow(title, content, id, editable, raw, marked) {
    if (carlos.editing.value === id) return html`<dt class="eyebrow">${title}</dt><dd class="edit">${this._editField(id, raw, title)}</dd>`;
    const withMark = html`${content}${marked ? html`<span class="you">${label("carlos.you", "you")}</span>` : nothing}`;
    return html`<dt class="eyebrow">${title}</dt>${this._lineInput(id, withMark, editable, raw)}`;
  }

  /** @param {string} id @param {string} raw @param {string} aria */
  _editField(id, raw, aria) {
    if (this._editKey !== id) {
      this._editKey = id;
      this._editDraft = raw;
    }
    return html`<input class="cc-edit" type="text" .value=${this._editDraft} aria-label=${aria} autocomplete="off" @input=${(/** @type {Event} */ event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement) this._editDraft = field.value;
    }} @keydown=${(/** @type {KeyboardEvent} */ event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        void carlos.submitEdit(id, this._editDraft);
      } else if (event.key === "Escape") {
        event.preventDefault();
        carlos.cancelEdit();
      }
    }} />`;
  }

  /** @param {string} id @param {string} raw */
  _beginEdit(id, raw) {
    this._editKey = id;
    this._editDraft = raw;
    carlos.editLine(id);
    queueMicrotask(() => {
      const field = this.querySelector(".cc-edit");
      if (field instanceof HTMLInputElement) field.focus();
    });
  }

  /** @param {string} tool @param {unknown} input @param {ToolSource | undefined} source @param {boolean} editable @param {string[]} yours */
  _confirmRows(tool, input, source, editable, yours) {
    const fields = recordOf(input);
    if (isOffered(source) && source !== undefined) {
      const rows = [this._line("", confirmFrom(source, source.kind === "app" && source.trusted ? appName(source.id) : ""))];
      for (const [name, value] of Object.entries(fields)) {
        const id = pendingLineId(name);
        rows.push(this._fieldRow(name, displayValue(value), id, editable, displayValue(value), yours.includes(id)));
      }
      return rows;
    }
    if (tool === "send_message") {
      const toId = pendingLineId("__to");
      const textId = pendingLineId("text");
      const toRaw = String(fields["name"] ?? fields["number"] ?? fields["to"] ?? "");
      return [
        this._fieldRow(label("carlos.to", "To"), recipientOf(fields), toId, editable, toRaw, yours.includes(toId)),
        this._fieldRow(label("carlos.message", "Message"), String(fields["text"] ?? ""), textId, editable, String(fields["text"] ?? ""), yours.includes(textId)),
      ];
    }
    const inputId = pendingLineId("input");
    const rawInput = JSON.stringify(fields);
    return [
      this._line(label("carlos.toolLabel", "Tool"), toolWord(tool)),
      this._fieldRow(label("carlos.input", "Input"), rawInput, inputId, editable, rawInput, yours.includes(inputId)),
    ];
  }

  /** @param {string} editing @returns {TemplateValue} */
  _editActions(editing) {
    const heard = editing === HEARD_LINE;
    const pending = editing.startsWith(PENDING_LINE);
    const commit = heard ? label("carlos.runAgain", "Run it again") : pending ? label("carlos.save", "Save") : label("carlos.goOn", "Go on from here");
    return html`<div class="cc-acts">
      <button type="button" class="cf-act" @click=${() => carlos.cancelEdit()}>${label("carlos.cancel", "Cancel")}</button>
      <button type="button" class="cf-act commit" @click=${() => void carlos.submitEdit(editing, this._editDraft)}>${commit}</button>
    </div>`;
  }
}

View.register("carlos-card", CarlosCard);
