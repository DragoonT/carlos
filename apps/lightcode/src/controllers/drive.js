/**
 * @file Driving a live session: the completions for the composer's text, the session's commands,
 * its sheet (settings, pages and actions) and its plugins' pages. The session says what it offers
 * (`computer.offers`, `computer.suggest`, `computer.command`, `computer.page`, `computer.item`);
 * one whose lightcode or carlOS is older offers nothing and keeps the plain composer.
 */
import { Controller } from "@lightstart/light/controller/class";
import { effect, signal } from "@lightstart/light/signals";
import { navigate } from "@lightstart/app/web";
import sessions from "./sessions.js";
import { goBack, replaceRoute } from "../lib/router.js";
import {
  isCommand,
  isCompletable,
  itemRoute,
  pageRoute,
  parseCommandAnswer,
  parseItem,
  parseOffers,
  parsePage,
  parseSuggestions,
  takeSuggestion,
  worthShowing,
} from "../lib/drive.js";
import { isEnded, sessionRoute, stateKey, transcriptPollMs } from "../lib/sessions.js";

/** @import { CommandAnswer, Offer, Offers, PageItem, PageNode, PluginPage, Suggestion } from "../lib/drive.js" */
/** @import { SessionSummary } from "../lib/sessions.js" */

/** @typedef {{ view: "rows" } | { view: "choices", offer: Offer } | { view: "confirm", title: string, ask: string, text: string }} Sheet */
/** @typedef {{ computer: string, key: string, page: string, node: string, item: boolean }} PagePlace */

const SUGGEST_REST_MS = 120;

/** @param {unknown} error @param {string} fallback @returns {string} */
const reasonOf = (error, fallback) => (error instanceof Error && error.message.length > 0 ? error.message : fallback);

/** @param {PagePlace} place @returns {string} */
const routeOf = (place) =>
  place.item ? itemRoute(place.computer, place.key, place.page, place.node) : pageRoute(place.computer, place.key, place.page, place.node);

class Drive extends Controller {
  offers = signal(/** @type {Offers | null} */ (null));
  asking = signal(false);
  suggestions = signal(/** @type {Suggestion[]} */ ([]));
  picked = signal(0);
  sheet = signal(/** @type {Sheet | null} */ (null));
  choices = signal(/** @type {Suggestion[] | null} */ (null));
  search = signal("");
  busy = signal(false);
  sheetError = signal("");
  page = signal(/** @type {PluginPage | null} */ (null));
  item = signal(/** @type {PageItem | null} */ (null));
  pageError = signal("");

  _session = "";
  _computer = "";
  _target = "";
  _suggestRun = 0;
  _choicesRun = 0;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _suggestTimer = null;
  /** @type {PagePlace | null} */
  _place = null;
  /** @type {ReturnType<typeof setTimeout> | null} */
  _pageTimer = null;
  /** The pages opened from inside the app, by route, with the label of the row that opened each. @type {Map<string, string>} */
  _opened = new Map();
  /** @type {object | null} */
  _shownBy = null;

  constructor() {
    super("drive");
  }

  connected() {
    this._forget();
    this.page.value = null;
    this.item.value = null;
    this.pageError.value = "";
    this._place = null;
    this._opened.clear();
    const watch = effect(() => {
      if (sessions.asleep.value) this._clearPageTimer();
      else if (this._place !== null) void this._readPage();
    });
    this.$own(() => {
      watch.dispose();
      this._clearPageTimer();
      this._stopSuggesting();
    });
    return null;
  }

  _forget() {
    this._session = "";
    this._computer = "";
    this._target = "";
    this.offers.value = null;
    this.asking.value = false;
    this.busy.value = false;
    this._stopSuggesting();
    this.closeSheet();
  }

  /** @param {string} method @param {Record<string, unknown>} fields @returns {Promise<unknown>} */
  async _ask(method, fields) {
    const host = await sessions.host();
    if (host === null) throw new Error("No carlOS host is on this page.");
    return host.request(method, [fields]);
  }

  /** @returns {{ computer: string, target: string }} */
  _where() {
    return { computer: this._computer, target: this._target };
  }

  /**
   * Follow the session the person has open: a live one in reach is asked what it offers, once.
   * @param {SessionSummary | null} session
   * @param {boolean} online
   */
  follow(session, online) {
    if (session === null || isEnded(session) || !online) {
      if (this._session.length > 0) this._forget();
      return;
    }
    const id = session.computer + "\n" + (session.pid > 0 ? String(session.pid) : session.key);
    if (this._session === id) return;
    this._forget();
    this._session = id;
    this._computer = session.computer;
    this._target = session.pid > 0 ? String(session.pid) : session.key;
    this.asking.value = true;
    void this._readOffers();
  }

  /** @returns {Promise<void>} */
  async _readOffers() {
    const session = this._session;
    if (session.length === 0) return;
    /** @type {Offers | null} */
    let offers = null;
    try {
      offers = parseOffers(await this._ask("computer.offers", this._where()));
    } catch {
      offers = this._session === session ? this.offers.value : null;
    }
    if (this._session !== session) return;
    this.offers.value = offers;
    this.asking.value = false;
  }

  _stopSuggesting() {
    this._suggestRun += 1;
    if (this._suggestTimer !== null) clearTimeout(this._suggestTimer);
    this._suggestTimer = null;
    this.suggestions.value = [];
    this.picked.value = 0;
  }

  /** The composer's text changed: ask the session what it would complete. @param {string} text */
  typed(text) {
    sessions.setComposerText(text);
    if (this.offers.value === null || !isCompletable(text)) {
      this._stopSuggesting();
      return;
    }
    const run = ++this._suggestRun;
    if (this._suggestTimer !== null) clearTimeout(this._suggestTimer);
    this._suggestTimer = setTimeout(() => {
      this._suggestTimer = null;
      void this._suggest(text, run);
    }, SUGGEST_REST_MS);
  }

  /** @param {string} text @param {number} run @returns {Promise<void>} */
  async _suggest(text, run) {
    /** @type {Suggestion[]} */
    let items = [];
    try {
      items = parseSuggestions(await this._ask("computer.suggest", { ...this._where(), text }));
    } catch {}
    if (run !== this._suggestRun) return;
    this.suggestions.value = worthShowing(text, items);
    this.picked.value = 0;
  }

  /** @param {number} step */
  move(step) {
    const count = this.suggestions.value.length;
    if (count > 0) this.picked.value = (this.picked.value + step + count) % count;
  }

  closeSuggestions() {
    this._stopSuggesting();
  }

  /** Put a suggestion in the composer; a command's name asks for its values next. @param {Suggestion} suggestion */
  take(suggestion) {
    const text = sessions.composerText.value;
    const next = takeSuggestion(text, suggestion);
    this._stopSuggesting();
    if (text.startsWith("/") && !text.includes(" ")) this.typed(next);
    else sessions.setComposerText(next);
  }

  /** Whether the open session's turn can be stopped from here. @param {SessionSummary} session @returns {boolean} */
  canStop(session) {
    return this.offers.value !== null && !this.busy.value && stateKey(session, null) === "working";
  }

  /** Send the composer's text: a command runs in the session, anything else is a message. @returns {Promise<void>} */
  async send() {
    const text = sessions.composerText.value.trim();
    this._stopSuggesting();
    if (this.offers.value === null || !isCommand(text)) {
      await sessions.send();
      return;
    }
    if (this.busy.value) return;
    if ((await this._tell(text)).ok) sessions.setComposerText("");
  }

  /** @returns {Promise<void>} */
  async stop() {
    if (!this.busy.value) await this._tell("/stop");
  }

  /** Run a command and say what became of it over the composer. @param {string} text @returns {Promise<CommandAnswer>} */
  async _tell(text) {
    sessions.sendError.value = "";
    sessions.sendNotice.value = "";
    const answer = await this._run(text);
    if (answer.ok) sessions.sendNotice.value = answer.said;
    else sessions.sendError.value = answer.why;
    return answer;
  }

  /** @param {string} text @returns {Promise<CommandAnswer>} */
  async _run(text) {
    this.busy.value = true;
    try {
      const answer = parseCommandAnswer(await this._ask("computer.command", { ...this._where(), text }));
      if (!answer.ok) return { ...answer, why: answer.why || "The command did not run." };
      void this._readOffers();
      void sessions.reload();
      return answer;
    } catch (error) {
      return { ok: false, why: reasonOf(error, "The command did not run."), said: "" };
    } finally {
      this.busy.value = false;
    }
  }

  openSheet() {
    this.sheetError.value = "";
    this.sheet.value = { view: "rows" };
    void this._readOffers();
  }

  closeSheet() {
    this._choicesRun += 1;
    this.sheet.value = null;
    this.choices.value = null;
    this.search.value = "";
    this.sheetError.value = "";
  }

  /** Open a setting's values. @param {Offer} offer */
  openSetting(offer) {
    this.sheetError.value = "";
    this.search.value = "";
    this.choices.value = null;
    this.sheet.value = { view: "choices", offer };
    void this._readChoices(offer, "");
  }

  /** @param {Offer} offer @param {string} search */
  searchChoices(offer, search) {
    this.search.value = search;
    void this._readChoices(offer, search);
  }

  /** @param {Offer} offer @param {string} search @returns {Promise<void>} */
  async _readChoices(offer, search) {
    const run = ++this._choicesRun;
    try {
      const choices = parseSuggestions(await this._ask("computer.suggest", { ...this._where(), text: offer.id + " " + search }));
      if (run !== this._choicesRun) return;
      this.choices.value = choices;
      this.sheetError.value = "";
    } catch (error) {
      if (run !== this._choicesRun) return;
      this.choices.value = [];
      this.sheetError.value = reasonOf(error, "The choices did not come.");
    }
  }

  /** Set a setting to one of its values. @param {Offer} offer @param {Suggestion} choice */
  choose(offer, choice) {
    this._confirmed(offer.title + ": " + choice.label, choice.confirm, offer.id + " " + choice.value);
  }

  /** Run one of the sheet's actions. @param {Offer} offer */
  act(offer) {
    this._confirmed(offer.title, offer.confirm, offer.id);
  }

  /** @param {string} title @param {string} ask @param {string} text */
  _confirmed(title, ask, text) {
    if (ask.length === 0) {
      void this.apply(text);
      return;
    }
    this.sheetError.value = "";
    this.sheet.value = { view: "confirm", title, ask, text };
  }

  /** Run the sheet's command, closing it once it ran. @param {string} text @returns {Promise<void>} */
  async apply(text) {
    if (this.busy.value) return;
    this.sheetError.value = "";
    const answer = await this._run(text);
    if (!answer.ok) {
      this.sheetError.value = answer.why;
      return;
    }
    this.closeSheet();
    sessions.sendError.value = "";
    sessions.sendNotice.value = answer.said;
  }

  /** Open a plugin's page. @param {string} computer @param {string} key @param {Offer} offer */
  openPage(computer, key, offer) {
    this.closeSheet();
    this._go(pageRoute(computer, key, offer.id), offer.title);
  }

  /** Open a row of the page shown: a folder's rows, or what the row holds. @param {PageNode} node */
  openNode(node) {
    const place = this._place;
    if (place === null) return;
    const route = node.folder ? pageRoute(place.computer, place.key, place.page, node.id) : itemRoute(place.computer, place.key, place.page, node.id);
    this._go(route, node.label);
  }

  /** @param {string} route @param {string} label */
  _go(route, label) {
    this._opened.set(route, label);
    navigate(route);
  }

  back() {
    const place = this._place;
    if (place === null) return;
    if (this._opened.has(routeOf(place))) goBack();
    else replaceRoute(sessionRoute(place.computer, place.key));
  }

  /** What the row that opened this page was called. @param {PagePlace} place @returns {string} */
  labelOf(place) {
    return this._opened.get(routeOf(place)) ?? "";
  }

  /** Show a page or an item, read again while the session runs. @param {object} view @param {PagePlace} place */
  showPage(view, place) {
    this._shownBy = view;
    if (this._place !== null && routeOf(this._place) === routeOf(place)) return;
    this._place = place;
    this.page.value = null;
    this.item.value = null;
    this.pageError.value = "";
    void this._readPage();
  }

  /** @param {object} view */
  leavePage(view) {
    if (this._shownBy !== view) return;
    this._shownBy = null;
    this._place = null;
    this._clearPageTimer();
    this.page.value = null;
    this.item.value = null;
    this.pageError.value = "";
  }

  _clearPageTimer() {
    if (this._pageTimer !== null) clearTimeout(this._pageTimer);
    this._pageTimer = null;
  }

  /** @returns {Promise<void>} */
  async _readPage() {
    const place = this._place;
    this._clearPageTimer();
    if (place === null) return;
    const where = { computer: place.computer, target: place.key, page: place.page };
    try {
      if (place.item) {
        const item = parseItem(await this._ask("computer.item", { ...where, row: place.node }));
        if (this._place !== place) return;
        if (item.ok) this.item.value = item;
        this.pageError.value = item.ok ? "" : item.why || "It did not open.";
      } else {
        const page = parsePage(await this._ask("computer.page", { ...where, parent: place.node }));
        if (this._place !== place) return;
        if (page.ok) this.page.value = page;
        this.pageError.value = page.ok ? "" : page.why || "The page did not open.";
      }
    } catch (error) {
      if (this._place !== place) return;
      this.pageError.value = reasonOf(error, "The page did not open.");
    }
    this._schedulePage(place);
  }

  /** A page, and a subagent's steps, follow the session; a diff or a text stays as it was read. @param {PagePlace} place */
  _schedulePage(place) {
    this._clearPageTimer();
    if (sessions.asleep.value || (place.item && this.item.value?.kind !== "agent")) return;
    const session = sessions.findSession(place.computer, place.key);
    const delay = transcriptPollMs(session, session === null ? null : sessions.requestFor(session));
    if (delay === null) return;
    this._pageTimer = setTimeout(() => {
      this._pageTimer = null;
      void this._readPage();
    }, delay);
  }
}

export default new Drive();
