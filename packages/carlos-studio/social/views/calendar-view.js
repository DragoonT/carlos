import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { runningExtensions } from "@lightstart/app";
import social from "../controllers/social.js";
import studio from "../../controllers/studio.js";
import series from "../../units/series/controllers/series.js";
import planning from "../../units/planning/controllers/planning.js";
import { open } from "../../uri.js";
import { localTz } from "../../lib/tz.js";
import { assetUrls } from "../../host/assets.js";
import { extensionsChanged, onChange } from "../../host/signals.js";
import { onRevision, positioningRevision } from "../lib/signals.js";
import { utcISOToZoned, zonedTimeToUtcISO } from "../../lib/tz.js";
import { addDays, dayKeyOf, editionEvent, postEvent, slotEvents, sourceEvent, weekOf, weekStats, zonedInstant } from "../lib/week.js";
import { whenStudioReady } from "../../ready.js";

/** @import { Prop } from "../types.ts" */
/** @import { CalendarEvent, CalendarSource, Post, SocialProfile } from "../types.ts" */
/** @import { Positioning } from "../../types.ts" */

const MODES = [
  { value: "day", label: "Day" },
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
];

const MODE_IDS = MODES.map((mode) => mode.value);

const SOCIAL_SPACE = "Social";

/** @param {string} id */
const INSTALLED = new Set(["series", "planning", "insights", "studio", "library"]);
/** @param {string} id */
const installed = (id) => INSTALLED.has(id) || runningExtensions.value.includes(id);

/** @param {string} uri */
const paramsOf = (uri) => new URLSearchParams(String(uri || "").split("?")[1] || "");

/** @param {string} key */
const isDayKey = (key) => /^\d{4}-\d{2}-\d{2}$/.test(key);

/** @param {string} key @param {number} n */
const addMonths = (key, n) => {
  const [y, m] = key.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  return first.toISOString().slice(0, 10);
};

/** @param {string} key @param {Intl.DateTimeFormatOptions} opts */
const formatDay = (key, opts) => new Intl.DateTimeFormat("en", { ...opts, timeZone: "UTC" }).format(new Date(`${key}T00:00:00Z`));

/** @param {number} n @param {string} noun */
const plural = (n, noun) => `${n} ${noun}${n === 1 ? "" : "s"}`;

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

/** @param {number} n */
const countWord = (n) => WORDS[n] ?? String(n);

export default defineComponent({
  tag: "social-calendar-view",
  style: true,
  props: {
    uri: "",
    posts: /** @type {Prop<Post[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
    scope: T.string({ defaultValue: "all", sync: "social" }),
    mode: T.string({ defaultValue: "week", enum: MODE_IDS }),
    anchor: "",
    positioning: /** @type {Prop<Positioning | null>} */ (T.object({ attribute: false, defaultValue: null })),
    thumbs: /** @type {Prop<Record<string, string>>} */ (T.object({ attribute: false, defaultValue: {} })),
    space: "all",
    sourced: /** @type {Prop<CalendarEvent[]>} */ (T.array({ attribute: false, defaultValue: [] })),
    _sourcedKey: T.string({ reactive: false, defaultValue: "" }),
    _thumbing: /** @type {Prop<Set<string>>} */ (T.object({ reactive: false, defaultValue: null })),
  },

  async connected() {
    if (!(await whenStudioReady()).ready) return;
    this._thumbing = new Set();
    await social.refresh();
    this._applyUri();
    const refresh = () => this.$requestUpdate();
    this.$own(onRevision(positioningRevision, () => this._loadPositioning()));
    if (installed("series")) this.$own(series.$state.subscribe("series", refresh));
    if (installed("planning")) this.$own(planning.$state.subscribe("ideas", refresh));
    this.$own(onChange(/** @type {import("@lightstart/light/signals").Signal<readonly string[]>} */ (/** @type {unknown} */ (extensionsChanged)), () => {
      this._sourcedKey = "";
      return this._loadSourced();
    }));
    this._loadThumbs();
    return this._loadPositioning().then(() => this._loadSourced());
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("uri")) this._applyUri();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  updated({ changedProps }) {
    if (changedProps.has("anchor") || changedProps.has("mode")) return Promise.all([this._loadThumbs(), this._loadSourced()]);
    if (changedProps.has("posts")) return this._loadThumbs();
  },

  /** @returns {CalendarSource[]} */
  _sources() {
    return [];
  },

  _spaces() {
    return [SOCIAL_SPACE, ...new Set(this._sources().map((source) => source.space))];
  },

  async _loadSourced() {
    const sources = this._sources();
    const { from, to } = this._range();
    const key = `${sources.map((source) => source.id).join(",")}|${from}|${to}`;
    if (key === this._sourcedKey) return;
    this._sourcedKey = key;
    const tz = this._tz();
    const lists = await Promise.all(sources.map(async (source) => {
      const entries = await source.entries(from, to).catch(() => []);
      const kinds = new Map(source.kinds.map((kind) => [kind.id, kind]));
      return entries.map((entry) => sourceEvent(entry, { source: source.id, space: source.space, kind: kinds.get(entry.kind), tz }));
    }));
    if (key === this._sourcedKey) this.sourced = lists.flat();
  },

  /** @param {{ kind: string, space?: string }} event */
  _inSpace(event) {
    if (this.space === "all") return true;
    return event.kind === "entry" ? event.space === this.space : this.space === SOCIAL_SPACE;
  },

  _applyUri() {
    const params = paramsOf(this.uri);
    const view = params.get("view") || "";
    const date = params.get("date") || "";
    if (MODE_IDS.includes(view)) this.mode = view;
    if (isDayKey(date)) this.anchor = date;
  },

  async _loadPositioning() {
    this.positioning = null;
  },

  _tz() {
    return this.positioning?.timezone || localTz();
  },

  _today() {
    return dayKeyOf(Date.now(), this._tz());
  },

  _day() {
    return isDayKey(this.anchor) ? this.anchor : this._today();
  },

  /** @param {Post} post */
  _inScope(post) {
    return this.scope === "all" || post.profileIds.includes(this.scope);
  },

  _scopedPosts() {
    return this.posts.filter((post) => this._inScope(post));
  },

  /** @param {string} id */
  _profile(id) {
    return this.profiles.find((profile) => profile.id === id) ?? null;
  },

  _range() {
    const tz = this._tz();
    const day = this._day();
    if (this.mode === "month") {
      const first = `${day.slice(0, 7)}-01`;
      return { from: zonedInstant(addDays(first, -7), "00:00", tz), to: zonedInstant(addDays(addMonths(first, 1), 14), "00:00", tz) };
    }
    const week = weekOf(day, tz);
    return { from: week.from, to: week.to };
  },

  /** @param {string} from @param {string} to */
  _forecast(from, to) {
    if (!installed("series")) return [];
    return series.forecast(from, to, { scope: this.scope });
  },

  /** @returns {CalendarEvent[]} */
  _events() {
    const tz = this._tz();
    const posts = /** @type {CalendarEvent[]} */ (this._scopedPosts().map((post) => postEvent(post, tz)).filter((event) => !!event));
    const shown = new Set(posts.map((event) => event.postId));
    const { from, to } = this._range();
    const editions = this._forecast(from, to)
      .filter((entry) => !entry.postId || !shown.has(entry.postId))
      .map((entry) => editionEvent(entry, tz, series.uri(entry.seriesId)));
    return [...posts, ...editions].sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)));
  },

  _stats() {
    const tz = this._tz();
    const week = weekOf(this._day(), tz);
    return weekStats({
      posts: this._scopedPosts(),
      editions: this._forecast(week.from, week.to),
      cadence: this.positioning?.cadence ?? null,
      now: Date.now(),
      tz,
      day: this._day(),
    });
  },

  /**
   * @param {CalendarEvent[]} events
   * @param {ReturnType<typeof weekStats>} stats
   * @returns {ReturnType<typeof slotEvents>[number][]}
   */
  _slots(events, stats) {
    if (this.mode === "month") return [];
    return slotEvents({
      days: weekOf(this._day(), this._tz()).days,
      events,
      cadence: this.positioning?.cadence ?? null,
      openSlots: stats.openSlots,
      bestHours: stats.bestHours,
      today: this._today(),
    });
  },

  async _loadThumbs() {
    const wanted = this._scopedPosts().filter((post) => !this._thumbing.has(post.id) && (post.coverUri || post.carouselSlug) && !post.remoteMedia?.thumbnailUrl);
    if (!wanted.length) return;
    for (const post of wanted) this._thumbing.add(post.id);
    const covers = wanted.map((post) => post.coverUri).filter((uri) => !!uri && !/\.(mp4|webm|mov|mkv)$/i.test(uri));
    /** @type {Record<string, string>} */
    const urls = covers.length ? await assetUrls(/** @type {string[]} */ (covers)).catch(() => ({})) : {};
    /** @type {Record<string, string>} */
    const next = {};
    for (const post of wanted) {
      const url = post.coverUri ? urls[post.coverUri] : null;
      if (url) next[post.id] = url;
      else if (post.carouselSlug && installed("studio")) {
        const cover = await studio.projectCover({ slug: post.carouselSlug, name: post.title }).catch(() => null);
        if (cover) next[post.id] = cover;
      }
    }
    if (Object.keys(next).length) this.thumbs = { ...this.thumbs, ...next };
  },

  /** @param {CalendarEvent} event */
  _thumbOf(event) {
    if (event.kind === "entry") return event.thumb || "";
    if (event.kind !== "post" || !event.postId) return "";
    return this.thumbs[event.postId] || (event.thumb && /^https?:/.test(event.thumb) ? event.thumb : "");
  },

  /** @param {string} date @param {string} draggedId */
  async _dropOnDay(date, draggedId) {
    if (!draggedId?.startsWith("post:")) return;
    const post = this.posts.find((entry) => entry.id === draggedId.slice(5));
    if (!post || post.status === "posted") return;
    const tz = this._tz();
    const time = (post.scheduledAt && utcISOToZoned(post.scheduledAt, tz).time) || "12:00";
    const scheduledAt = zonedTimeToUtcISO(date, time, tz);
    if (!scheduledAt || scheduledAt === post.scheduledAt) return;
    await social.savePost({ ...post, scheduledAt });
  },

  /** @param {string} [date] @param {string} [time] */
  async _newPost(date, time) {
    const scheduledAt = date ? zonedTimeToUtcISO(date, time || "12:00", this._tz()) : null;
    const draft = social.newPost({ title: "New post", scheduledAt, profileIds: this.scope === "all" ? [] : [this.scope] });
    const saved = await social.savePost(draft);
    await open(`social://post/${saved.id}`);
  },

  /** @param {CalendarEvent | { kind: "slot", date: string, time: string }} event */
  _open(event) {
    if (event.kind === "slot") return this._newPost(event.date, event.time);
    if (event.uri) return open(event.uri);
  },

  /** @param {number} direction */
  _step(direction) {
    const day = this._day();
    this.anchor = this.mode === "month" ? addMonths(day, direction) : addDays(day, direction * (this.mode === "day" ? 1 : 7));
  },

  /** @param {string} mode */
  _setMode(mode) {
    if (MODE_IDS.includes(mode)) this.mode = mode;
  },

  /**
   * @param {CalendarEvent | ReturnType<typeof slotEvents>[number]} event
   * @param {boolean} [compact]
   */
  _renderEvent(event, compact = false) {
    const profile = event.kind !== "slot" && event.accountId ? this._profile(event.accountId) : null;
    const thumb = event.kind === "slot" ? "" : this._thumbOf(event);
    return html`<social-calendar-event .event=${event} .profile=${profile} thumb=${thumb} ?compact=${compact}></social-calendar-event>`;
  },

  _renderTopStrip() {
    const day = this._day();
    const label = this.mode === "day"
      ? formatDay(day, { weekday: "long", month: "long", day: "numeric", year: "numeric" })
      : formatDay(day, { month: "long", year: "numeric" });
    return html`
      <div class="social-cal-strip">
        <div class="social-cal-switch">
          <lc-button size="sm" ghost iconOnly icon="chevron-left" tooltip="Previous" data-nav="prev" @click=${() => this._step(-1)}></lc-button>
          <button class="social-cal-label" type="button" title="Back to today" data-month-label @click=${() => { this.anchor = ""; }}>${label}</button>
          <lc-button size="sm" ghost iconOnly icon="chevron-right" tooltip="Next" data-nav="next" @click=${() => this._step(1)}></lc-button>
        </div>
        <lc-segmented size="sm" .options=${MODES} value=${this.mode}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setMode(e.detail.value)}></lc-segmented>
        <lc-button size="sm" primary icon="plus" data-new-post @click=${() => this._newPost()}>New post</lc-button>
      </div>
    `;
  },

  /** @param {ReturnType<typeof weekStats>} stats */
  _renderWeekCard(stats) {
    const week = weekOf(this._day(), this._tz());
    const current = week.days.some((day) => day.isToday);
    const heading = current ? "This week" : `Week of ${formatDay(week.start, { month: "short", day: "numeric" })}`;
    const rows = [
      { id: "posted", label: "Posted", value: String(stats.posted) },
      { id: "scheduled", label: "Scheduled", value: String(stats.scheduled) },
      { id: "editions", label: "Series editions", value: String(stats.editions) },
      { id: "open", label: "Open slots", value: stats.target ? String(stats.openSlots) : "No target" },
      { id: "best", label: "Best hours", value: stats.bestHours?.label || "Not measured yet" },
      { id: "streak", label: "Streak", value: plural(stats.streak, "week") },
    ];
    return html`
      <lc-card class="social-cal-week-card" icon="calendar-check" heading=${heading} data-week-card>
        <dl class="social-cal-stats">
          ${rows.map((row) => html`
            <div class="social-cal-stat" data-stat=${row.id}>
              <dt>${row.label}</dt>
              <dd data-value>${row.value}</dd>
            </div>
          `)}
        </dl>
      </lc-card>
    `;
  },

  /**
   * @param {ReturnType<typeof weekStats>} stats
   * @param {ReturnType<typeof slotEvents>[number][]} slots
   */
  _renderNotice(stats, slots) {
    const slot = slots[0];
    const ready = installed("planning") ? planning.ideasReady().length : 0;
    if (!slot && !ready) return "";
    const inBest = slot && stats.bestHours && Number(slot.time.slice(0, 2)) >= stats.bestHours.start && Number(slot.time.slice(0, 2)) < stats.bestHours.end;
    const parts = [
      slot ? `${formatDay(slot.date, { weekday: "long" })} ${slot.time} is open${inBest ? " and it is your best hour." : "."}` : "",
      ready ? `${countWord(ready)} ${ready === 1 ? "idea is" : "ideas are"} scripted.` : "",
    ].filter(Boolean);
    return html`
      <lc-alert variant="tip" data-notice>
        <span>${parts.join(" ")}</span>
        <div class="social-cal-notice-actions">
          ${slot ? html`<lc-button size="xs" @click=${() => this._newPost(slot.date, slot.time)}>Plan a post</lc-button>` : ""}
          ${ready ? html`<lc-button size="xs" ghost @click=${() => open("planning://ideas")}>Open ideas</lc-button>` : ""}
        </div>
      </lc-alert>
    `;
  },

  _renderMini() {
    const day = this._day();
    const [y, m] = day.split("-").map(Number);
    return html`
      <lc-card class="social-cal-mini-card" padding="sm">
        <lc-calendar class="social-cal-mini" view-mode="month"
          .showViewToggle=${false} .showNavigation=${false} .showTodayButton=${false} .dayPanel=${false}
          .currentMonth=${m - 1} .currentYear=${y} .selectedDate=${day}
          @day-click=${(/** @type {CustomEvent<{ date: string }>} */ e) => { this.anchor = e.detail.date; }}></lc-calendar>
      </lc-card>
    `;
  },

  /**
   * @param {Array<CalendarEvent | ReturnType<typeof slotEvents>[number]>} events
   */
  _renderDay(events) {
    const day = this._day();
    const rows = events.filter((event) => event.date === day);
    return html`
      <lc-card class="social-cal-day" padding="sm" data-day=${day}>
        ${rows.length
          ? rows.map((event) => html`<div class="social-cal-day-row" @click=${() => this._open(event)}>${this._renderEvent(event)}</div>`)
          : html`<lc-empty-state size="sm" icon="calendar" description="Nothing on this day."></lc-empty-state>`}
      </lc-card>
    `;
  },

  /**
   * @param {Array<CalendarEvent | ReturnType<typeof slotEvents>[number]>} events
   */
  _renderCalendar(events) {
    const day = this._day();
    const [y, m] = day.split("-").map(Number);
    const month = this.mode === "month";
    return html`
      <lc-calendar class=${month ? "social-cal-month" : "social-cal-week"} view-mode=${month ? "month" : "week"}
        .showViewToggle=${false} .showNavigation=${false} .showTodayButton=${false} .dayPanel=${false}
        .currentMonth=${m - 1} .currentYear=${y} .selectedDate=${day}
        .events=${events}
        .renderEvent=${(/** @type {CalendarEvent | ReturnType<typeof slotEvents>[number]} */ event) => this._renderEvent(event, month)}
        .onDayDrop=${(/** @type {string} */ date, /** @type {string} */ draggedId) => this._dropOnDay(date, draggedId)}
        @day-click=${(/** @type {CustomEvent<{ date: string }>} */ e) => { this.anchor = e.detail.date; }}
        @event-click=${(/** @type {CustomEvent<{ event: CalendarEvent | ReturnType<typeof slotEvents>[number] }>} */ e) => this._open(e.detail.event)}></lc-calendar>
    `;
  },

  _renderSpaces() {
    const spaces = this._spaces();
    if (spaces.length < 2) return "";
    const options = [{ value: "all", label: spaces.length === 2 ? "Both" : "All" }, ...spaces.map((space) => ({ value: space, label: space }))];
    const kinds = this._sources().flatMap((source) => source.kinds.map((kind) => ({ ...kind, space: source.space })));
    return html`
      <div class="social-cal-spaces">
        <lc-segmented size="sm" data-cal-spaces .options=${options} value=${this.space}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => { this.space = e.detail.value; }}></lc-segmented>
        <span class="social-cal-legend" data-cal-legend>
          ${kinds.map((kind) => html`<span class="social-cal-legend-item" data-kind=${kind.id}><span class="social-cal-dot" style="background:${kind.color}"></span>${kind.label}<span class="social-cal-legend-space">${kind.space}</span></span>`)}
        </span>
      </div>
    `;
  },

  render() {
    const events = this._events();
    const stats = this._stats();
    const slots = this._slots(events, stats);
    const all = [...events, ...this.sourced, ...slots]
      .filter((event) => this._inSpace(event))
      .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)));
    return html`
      <div class="social-cal-page">
        ${this._renderTopStrip()}
        ${this._renderSpaces()}
        <div class="social-cal-body">
          <aside class="social-cal-side">
            ${this._renderMini()}
            ${this._renderWeekCard(stats)}
            ${this._renderNotice(stats, slots)}
          </aside>
          <main class="social-cal-main">
            ${this.mode === "day" ? this._renderDay(all) : this._renderCalendar(all)}
            ${this.mode === "month" ? html`<p class="social-cal-hint">Drag a post to another day to move it.</p>` : ""}
          </main>
        </div>
      </div>
    `;
  },
});
