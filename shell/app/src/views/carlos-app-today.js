/**
 * @file Today: the page of prepared work, a glance row per card (where it came from on the left,
 * what happened and the taps that finish it on the right), the greeting over it and the finished
 * rows under Done. The cards, their order and their words are the today controller's.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import today from "../controllers/today.js";
import person from "../controllers/person.js";
import clock from "../controllers/clock.js";
import { firstName, greetingFor } from "../lib/greeting.js";
import { clockOf } from "../lib/today.js";
import { longDate } from "../lib/weather.js";

/** @import { TodayCard, TodayDone } from "../controllers/today.js" */

/** @typedef {"all" | "done"} Pivot */

/** @type {import("@lightstart/light/signals").Signal<Pivot>} */
const pivot = signal(/** @type {Pivot} */ ("all"));

/** @type {import("@lightstart/light/signals").Signal<{ card: string, action: string } | null>} */
const form = signal(/** @type {{ card: string, action: string } | null} */ (null));

/**
 * Who a card names, for the question a risky action asks: the conversation's name, or the caller's
 * in "Bruno called twice".
 * @param {TodayCard} card
 * @returns {string}
 */
const nameOf = (card) => {
  if (card.source === "messages") return card.title;
  const match = /^(.+?) (?:called|ligou)\b/.exec(card.title);
  return match === null ? card.title : match[1] ?? card.title;
};

class TodayApp extends View {
  updated() {
    if (form.value === null) return;
    const field = this.querySelector(".today-input");
    if (field instanceof HTMLInputElement && document.activeElement !== field) field.focus();
  }

  /** @param {TodayDone} row */
  _done(row) {
    return html`
      <div class="today-done">
        <div class="today-label">${row.label}</div>
        <div class="today-done-body">
          <span class="today-done-title">${row.title} <small>· ${clockOf(row.at)}</small></span>
          ${row.undo
            ? html`<button type="button" class="today-undo" @click=${() => void today.undo(row.key)}>${t("today.undo")}</button>`
            : nothing}
        </div>
      </div>
    `;
  }

  /** @param {TodayDone[]} rows */
  _doneList(rows) {
    if (rows.length === 0) return html`<p class="today-empty">${t("today.empty.done")}</p>`;
    return html`<div class="today-dones">${rows.map((row) => this._done(row))}</div>`;
  }

  /**
   * @param {TodayCard} card
   * @param {{ id: string, label: string, main: boolean, risk: "safe" | "confirm", input: boolean }} action
   * @param {boolean} first whether the card is the first ready one
   */
  _action(card, action, first) {
    // Only the first card's main action is filled: the one thing the page asks for (design/mobile,
    // Today). The other cards' main actions come first in their row but stay plain.
    return html`
      <button type="button" class=${"today-action" + (action.main && first ? " main" : "")}
        @click=${() => {
          if (action.input) form.value = { card: card.id, action: action.id };
          else today.act(card.id, action.id);
        }}>${action.label}</button>
    `;
  }

  /** @param {TodayCard} card */
  _ask(card) {
    const asking = today.asking.value;
    if (asking === null || asking.card !== card.id) return nothing;
    const action = card.actions.find((entry) => entry.id === asking.action);
    if (action === undefined) return nothing;
    const question = card.source === "messages"
      ? t("today.ask.send", { name: nameOf(card) })
      : t("today.ask.call", { name: nameOf(card) });
    return html`
      <div class="today-ask">
        <p class="today-question">${question}</p>
        <div class="today-actions">
          <button type="button" class="today-action" @click=${() => today.cancel()}>${t("today.action.cancel")}</button>
          <button type="button" class="today-action main" @click=${() => today.confirm()}>${action.label}</button>
        </div>
      </div>
    `;
  }

  /** @param {TodayCard} card */
  _form(card) {
    const open = form.value;
    if (open === null || open.card !== card.id) return nothing;
    const action = card.actions.find((entry) => entry.id === open.action);
    if (action === undefined) return nothing;
    return html`
      <div class="today-ask">
        <input class="today-input" type="text" autocomplete="off" spellcheck="false"
          placeholder=${t("today.reply.placeholder")} aria-label=${t("today.reply.placeholder")}>
        <div class="today-actions">
          <button type="button" class="today-action" @click=${() => { form.value = null; today.cancel(); }}>${t("today.action.cancel")}</button>
          <button type="button" class="today-action main" @click=${() => {
            const field = this.querySelector(".today-input");
            const text = field instanceof HTMLInputElement ? field.value : "";
            form.value = null;
            today.act(card.id, action.id, text);
          }}>${t("today.action.send")}</button>
        </div>
      </div>
    `;
  }

  /** @param {TodayCard} card @param {boolean} first */
  _card(card, first) {
    const time = clockOf(card.at);
    const asking = today.asking.value !== null && today.asking.value.card === card.id;
    const typing = form.value !== null && form.value.card === card.id;
    return html`
      <div class="today-card" data-source=${card.source}>
        <div class="today-label">${card.label}</div>
        <div class="today-body">
          <button type="button" class="today-title" @click=${() => today.openCard(card.id)}>
            <span>${card.title}</span>${time === "00:00" ? nothing : html` <small>· ${time}</small>`}
          </button>
          ${card.text.length > 0 ? html`<p class="today-text">${card.text}</p>` : nothing}
          ${card.why.length > 0 ? html`<p class="today-why">${card.why}</p>` : nothing}
          ${card.prepared.length > 0 ? html`<p class="today-prepared">${card.prepared}</p>` : nothing}
          ${this._ask(card)}
          ${this._form(card)}
          ${asking || typing ? nothing : html`<div class="today-actions">${card.actions.map((action) => this._action(card, action, first))}</div>`}
        </div>
      </div>
    `;
  }

  render() {
    const now = clock.now.value;
    const cards = today.cards.value;
    const finished = today.finished.value;
    const first = firstName(person.name.value);
    const greeting = greetingFor(now.getHours(), false) + (first.length > 0 ? ", " + first : "");
    const lede = cards.length === 0
      ? t("today.lede.done")
      : t("today.lede.count", { count: cards.length });
    return html`
      <div class="today-app" data-pivot=${pivot.value}>
        <main class="today-main">
          <div class="today-head">
            <div class="today-date">${longDate(now)}</div>
            <h1 class="today-hi">${greeting}</h1>
            <p class="today-lede">${lede}</p>
            <lc-segmented class="pivots today-pivots" block label=${t("today.pivots.label")}
              .options=${[{ value: "all", label: t("today.view.all") }, { value: "done", label: t("today.view.done") }]}
              value=${pivot.value}
              @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => { pivot.value = /** @type {Pivot} */ (event.detail.value); }}></lc-segmented>
          </div>
          <div class="today-content">
            ${pivot.value === "done"
              ? this._doneList(finished)
              : cards.length > 0
                ? html`<div class="today-cards">${cards.map((card, index) => this._card(card, index === 0))}</div>`
                : html`<p class="today-empty">${t("today.empty.all")}</p>${finished.length > 0 ? this._doneList(finished) : nothing}`}
          </div>
        </main>
      </div>
    `;
  }
}

View.register("carlos-app-today", TodayApp);
