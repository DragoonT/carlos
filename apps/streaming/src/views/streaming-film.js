/**
 * @file A film's page: its poster (or title card), title and facts, where the person stopped,
 * the description and credits, its parts when there are several, and the commands Resume or
 * Play, Restart and Share. On the desktop the commands are a row of flat labelled buttons.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { t } from "@lightstart/i18n";
import { currentRoute, navigate } from "@lightstart/app/web";
import streaming from "../controllers/streaming.ts";
import { filmCreditsLine, filmPath, minutesLeft, playPath, providerOfQuery } from "../lib/films.ts";
import { formatClock, formatLength, progressFraction } from "../lib/playback.ts";
import { filmArt, progressLine, quietLine } from "./parts.js";

/** @typedef {import("../providers/types.ts").FilmDetails} FilmDetails */
/** @typedef {import("../store/progress.ts").ProgressEntry} ProgressEntry */

class StreamingFilm extends View.props({ id: "" }) {
  static icons = ["play", "rotate-ccw", "send", "info"];

  /** @type {import("@lightstart/light/signals").Signal<FilmDetails | null>} */
  film = signal(/** @type {FilmDetails | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<ProgressEntry | null>} */
  progress = signal(/** @type {ProgressEntry | null} */ (null));
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  loading = signal(true);
  /** @type {import("@lightstart/light/signals").Signal<boolean>} */
  missing = signal(false);
  /** @type {import("@lightstart/light/signals").Signal<string>} */
  note = signal("");
  /** @type {string} */
  _key = "";
  /** @type {ReturnType<typeof setTimeout> | null} */
  _noteTimer = null;

  connected() {
    return this._load();
  }

  updated() {
    void this._load();
  }

  disconnected() {
    if (this._noteTimer !== null) clearTimeout(this._noteTimer);
    this._noteTimer = null;
    return null;
  }

  _providerId() {
    return providerOfQuery(currentRoute.value?.query);
  }

  async _load() {
    const providerId = this._providerId();
    const key = [providerId, this.id, streaming.catalogueTick.value].join("|");
    if (key === this._key) return;
    this._key = key;
    this.loading.value = true;
    this.missing.value = false;
    this.film.value = null;
    this.progress.value = null;
    await streaming.load();
    try {
      const [details, progress] = await Promise.all([
        streaming.film(providerId, this.id),
        streaming.progressFor(providerId, this.id),
      ]);
      if (key !== this._key) return;
      this.film.value = details;
      this.progress.value = progress;
    } catch {
      if (key === this._key) this.missing.value = true;
    } finally {
      if (key === this._key) this.loading.value = false;
    }
  }

  _hasResume() {
    const progress = this.progress.value;
    if (progress === null || progress.position <= 0) return false;
    if (progress.duration > 0 && progress.position >= progress.duration - 10) return false;
    return true;
  }

  _commands() {
    return [
      { id: "play", icon: "play", short: t(this._hasResume() ? "streaming.film.resume" : "streaming.film.play"), long: t(this._hasResume() ? "streaming.film.resume" : "streaming.film.play"), primary: true },
      { id: "restart", icon: "rotate-ccw", short: t("streaming.film.restart"), long: t("streaming.film.restart") },
      { id: "share", icon: "send", short: t("streaming.film.share"), long: t("streaming.film.share") },
    ];
  }

  /** @param {string} id @param {FilmDetails} film */
  _command(id, film) {
    const providerId = film.providerId;
    if (id === "play") navigate(playPath(providerId, film.id));
    else if (id === "restart") navigate(playPath(providerId, film.id, { restart: true }));
    else if (id === "share") void this._share(film);
  }

  /** @param {FilmDetails} film */
  async _share(film) {
    const address = new URL(filmPath(film.providerId, film.id), location.href).href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: film.title, url: address });
        this._say(t("streaming.film.shared"));
      } else if (navigator.clipboard !== undefined) {
        await navigator.clipboard.writeText(address);
        this._say(t("streaming.film.shared"));
      } else {
        this._say(t("streaming.film.shareFailed"));
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) this._say(t("streaming.film.shareFailed"));
    }
  }

  /** @param {string} message */
  _say(message) {
    this.note.value = message;
    if (this._noteTimer !== null) clearTimeout(this._noteTimer);
    this._noteTimer = setTimeout(() => {
      this.note.value = "";
      this._noteTimer = null;
    }, 2400);
  }

  /** @param {ProgressEntry | null} progress */
  _progressBlock(progress) {
    if (progress === null || progress.position <= 0) return nothing;
    const at = formatClock(progress.position);
    const left = minutesLeft(progress.position, progress.duration);
    const leftText = left === null ? "" : t("streaming.film.timeLeft", { time: String(left) + " min" });
    return html`<div class="st-at">
      <div class="st-at-line">
        <span>${t("streaming.film.resumedAt", { time: at })}</span>
        ${leftText.length > 0 ? html`<span>${leftText}</span>` : nothing}
      </div>
      ${progressLine(progressFraction(progress.position, progress.duration))}
    </div>`;
  }

  /**
   * @param {string} label
   * @param {string} value
   */
  _fact(label, value) {
    if (value.length === 0) return nothing;
    return html`<div class="st-fact"><span class="st-fact-value">${value}</span><span class="st-caption">${label}</span></div>`;
  }

  /** @param {FilmDetails} film */
  _facts(film) {
    const length = formatLength(film.minutes);
    const provider = streaming.providerById(film.providerId);
    const providerName = provider === null ? film.providerId : provider.name;
    return html`<div class="st-facts">
      ${this._fact(t("streaming.film.year"), film.year ?? "")}
      ${this._fact(t("streaming.film.length"), length)}
      ${this._fact(t("streaming.film.directedBy"), film.directors.join(", "))}
      ${this._fact(t("streaming.film.from"), providerName)}
    </div>`;
  }

  /** @param {FilmDetails} film */
  _credits(film) {
    const line = filmCreditsLine(film, {
      withCast: (cast) => t("streaming.film.withCast", { cast }),
      publicDomain: t("streaming.film.publicDomain"),
      mayCopyright: t("streaming.film.mayCopyright"),
    });
    return line.length > 0 ? html`<p class="st-credits">${line}</p>` : nothing;
  }

  /** @param {FilmDetails} film */
  _parts(film) {
    if (film.parts.length <= 1) {
      return film.parts.length === 0 ? quietLine(t("streaming.film.noPlayable")) : nothing;
    }
    return html`<section class="st-parts-section">
      <div class="st-eyebrow">${t("streaming.film.parts")}</div>
      <div class="st-parts">
        ${film.parts.map((part, index) => key(index, html`<button type="button" class="st-part" @click=${() => navigate(playPath(film.providerId, film.id, { part: index }))}>
          <span class="st-part-label">${part.label.length > 0 ? part.label : t("streaming.film.part", { number: index + 1 })}</span>
          <span class="st-caption st-tabular">${part.duration === null ? "" : formatClock(part.duration)}</span>
        </button>`))}
      </div>
    </section>`;
  }

  /** @param {FilmDetails} film */
  _description(film) {
    return html`<p class="st-description">${film.description.trim().length > 0 ? film.description : t("streaming.film.noDescription")}</p>`;
  }

  /** @param {FilmDetails} film */
  _compact(film) {
    const provider = streaming.providerById(film.providerId);
    const providerName = provider === null ? film.providerId : provider.name;
    const length = formatLength(film.minutes);
    return html`<div class="st-place st-film">
      <div class="st-scroll-body st-film-scroll">
        <div class="st-film-eyebrow">${t("streaming.film.eyebrow", { provider: providerName })}</div>
        <div class="st-fhead">
          <div class="st-fhead-ph">${filmArt(film, { width: 132, height: 196, eager: true })}</div>
          <div class="st-fhead-info">
            <h1 class="st-fhead-title">${film.title}</h1>
            <div class="st-kv">
              ${film.year === null ? nothing : html`<div><span>${film.year}</span><span class="st-caption">${t("streaming.film.year")}</span></div>`}
              ${length.length === 0 ? nothing : html`<div><span>${length}</span><span class="st-caption">${t("streaming.film.length")}</span></div>`}
              ${film.directors.length === 0 ? nothing : html`<div><span>${film.directors.join(", ")}</span><span class="st-caption">${t("streaming.film.directedBy")}</span></div>`}
            </div>
          </div>
        </div>
        ${this._progressBlock(this.progress.value)}
        ${this._description(film)}
        ${this._credits(film)}
        ${this._parts(film)}
        <div class="st-caption st-src">${t("streaming.film.source")}</div>
        <div class="st-bottom-space"></div>
      </div>
      <carlos-command-bar .items=${this._commands()}
        @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this._command(event.detail.id, film)}></carlos-command-bar>
      ${this.note.value.length > 0 ? html`<div class="st-film-note" role="status">${this.note.value}</div>` : nothing}
    </div>`;
  }

  /** @param {FilmDetails} film */
  _desktop(film) {
    const provider = streaming.providerById(film.providerId);
    const providerName = provider === null ? film.providerId : provider.name;
    return html`<div class="st-place st-film st-film-desktop">
      <div class="st-scroll-body">
        <div class="st-film-eyebrow">${t("streaming.film.eyebrow", { provider: providerName })}</div>
        <div class="st-fwrap">
          <div class="st-fwrap-ph">${filmArt(film, { width: 320, height: 474, eager: true })}</div>
          <div class="st-fwrap-main">
            <h1 class="st-fwrap-title">${film.title}</h1>
            <div class="st-cmds">
              ${this._commands().map((item) => html`<button type="button" class=${"st-cmd" + (item.primary === true ? " primary" : "")} @click=${() => this._command(item.id, film)}>
                <lc-icon name=${item.id === "play" ? "play" : item.id === "restart" ? "rotate-ccw" : "send"} size="18"></lc-icon><span>${item.long}</span>
              </button>`)}
            </div>
            ${this._facts(film)}
            ${this._progressBlock(this.progress.value)}
            ${this._description(film)}
            ${this._credits(film)}
            ${this._parts(film)}
            <div class="st-caption st-src">${t("streaming.film.source")}</div>
          </div>
        </div>
        ${this.note.value.length > 0 ? html`<div class="st-film-note" role="status">${this.note.value}</div>` : nothing}
        <div class="st-bottom-space"></div>
      </div>
    </div>`;
  }

  render() {
    if (this.loading.value) return html`<div class="st-place"><div class="st-scroll-body">${quietLine(t("streaming.film.loading"))}</div></div>`;
    if (this.missing.value || this.film.value === null) return html`<div class="st-place"><div class="st-scroll-body">${quietLine(t("streaming.film.notFound"))}</div></div>`;
    return streaming.desktop.value ? this._desktop(this.film.value) : this._compact(this.film.value);
  }
}

View.register("streaming-film", StreamingFilm);
