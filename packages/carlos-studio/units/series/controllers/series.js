/**
 * Series: posts that recur on a cadence, each edition filled from a source,
 * made into studio projects from one template, rendered, and handed to social
 * as a post, scheduled right away in auto mode or left a draft to approve.
 * An hourly tick lists the next editions and fills each one inside its lead
 * window; views bind `series` and `busy` and dispatch here.
 */
import { defineController } from "@lightstart/light/controller";
import { resource } from "@lightstart/light/controller/resource";
import { dialogs } from "../../../host/index.js";
import { contentChanged, contentIndexChanged, workspaceOpened, onChange } from "../../../host/signals.js";
import { whenStudioReady } from "../../../ready.js";
import studio from "../../../controllers/studio.js";
import social from "../../../social/controllers/social.js";
import { dateKey, describeCadence, leadStart, nextRun, runsBetween } from "../lib/cadence.js";
import { canTransition, isOpen, newEdition, transition, waitsOnYou } from "../lib/editions.js";
import * as store from "../lib/store.js";
import listSource from "../sources/list.js";
import { seriesSources } from "../sources.js";

/** @import { Resource } from "@lightstart/light/controller" */
/** @import { Series, SeriesCadence, SeriesEdition, SeriesEditionEvent, SeriesFillResult, SeriesForecastEntry, SeriesPastEdition, SeriesSource, VariableSpec } from "../../../types.ts" */
/** @import { Post, PostMetricsSnapshot } from "../../../social/types.ts" */

const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;
const STALE_MS = 30 * 60_000;
const UPCOMING = 3;
const HORIZON_MS = 100 * DAY_MS;

/** @param {Date | number | string} value */
const isoOf = (value) => new Date(value).toISOString();

/** @param {unknown} error */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {unknown} error */
const warn = (error) => console.warn("[series]", messageOf(error));

/** @param {{ path?: string | null } | null | undefined} payload */
const isSeriesChange = (payload) => /^\/?series\//.test(String(payload?.path || ""));

/** @param {Series} series @param {string} at */
const findEdition = (series, at) => series.editions.find((e) => Date.parse(e.at) === Date.parse(at)) ?? null;

/**
 * @param {Series} series
 * @param {string} at
 * @param {(edition: SeriesEdition) => SeriesEdition} fn
 * @returns {Series}
 */
const withEdition = (series, at, fn) => {
  if (!findEdition(series, at)) throw new Error(`"${series.title}" has no edition at ${at}`);
  return { ...series, editions: series.editions.map((e) => (Date.parse(e.at) === Date.parse(at) ? fn(e) : e)) };
};

/** @param {Series} series @param {string} now */
const nextAtOf = (series, now) => {
  const t = Date.parse(now);
  const open = series.editions.filter((e) => isOpen(e.status) && Date.parse(e.at) > t).sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  return open[0]?.at ?? nextRun(series.cadence, now);
};

/** @param {Post | null | undefined} post */
const isPublished = (post) => !!post && (post.status === "posted" || Object.values(post.publications || {}).some((p) => !!p?.mediaId));

/** @returns {Post[]} */
const allPosts = () => social.listPosts();

/** @param {Record<string, string>} map @param {string} key */
const without = (map, key) => Object.fromEntries(Object.entries(map).filter(([k]) => k !== key));

/**
 * The edge that starts filling an edition from where it stands.
 * @param {SeriesEdition} edition
 * @param {string} now
 * @returns {SeriesEdition}
 */
const startEdition = (edition, now) => {
  const patch = { startedAt: now, error: null };
  if (edition.status === "rendering") {
    if (Date.parse(now) - Date.parse(edition.startedAt || now) < STALE_MS) throw new Error("this edition is already rendering");
    return transition(transition(edition, "fail", { error: "the last render stalled" }), "retry", patch);
  }
  /** @type {Record<string, SeriesEditionEvent>} */
  const events = { listed: "start", filled: "start", failed: "retry", rendered: "refill", approved: "refill" };
  return transition(edition, events[edition.status] ?? "start", patch);
};

export const createSeries = defineController({
  name: "series",

  props: {
    series: /** @type {Series[]} */ ([]),
    busy: /** @type {Record<string, string>} */ ({}),
    lastTickAt: "",
  },
  sync: { lastTickAt: { to: "local", key: "series_tick_at" } },
  _list: /** @type {Resource<Series[]>} */ (/** @type {unknown} */ (null)),
  _timer: 0,

  async connected() {
    this._list = resource(async () => {
      await store.refreshIndex();
      return store.listSeries();
    }, {
      name: "series:index",
      ready: false,
      invalidateOn: contentChanged,
      filter: (payload, source) => source !== contentChanged || isSeriesChange(/** @type {{ path?: string }} */ (payload)),
    });
    const automated = globalThis.navigator?.webdriver === true;
    if (!automated) this._timer = window.setInterval(() => this.tick().catch(warn), HOUR_MS);
    this.$own([
      this._list.subscribe((rows) => {
        this.series = rows ?? [];
      }),
      onChange(contentIndexChanged, () => this._list.refresh().catch(warn)),
      workspaceOpened.on(() => {
        this._list.refresh().then(() => (automated ? undefined : this.tick())).catch(warn);
      }),
      () => clearInterval(this._timer),
      () => this._list.dispose(),
    ]);
    if (!(await whenStudioReady()).ready) return;
    await this._list.ensure();
    await social.$ready;
    if (!automated) await this.tick().catch(warn);
  },

  /** @returns {Promise<Series[]>} */
  async refresh() {
    if (!(await whenStudioReady()).ready) return this.series;
    await store.refreshIndex();
    return (await this._list.refresh()) ?? [];
  },

  /** @returns {Series[]} */
  listSeries() {
    return store.listSeries();
  },

  /** @param {string} id @returns {Promise<Series | null>} */
  getSeries(id) {
    return store.getSeries(id);
  },

  /** @param {Partial<Series>} [init] @returns {Series} */
  newSeries(init = {}) {
    return store.newSeries({ ...init, cadence: /** @type {SeriesCadence} */ ({ tz: studio.audienceTz(), ...(init.cadence || {}) }) });
  },

  /** @param {Series} series @returns {Promise<Series>} */
  async saveSeries(series) {
    const kind = series.templateId && !series.kind ? await this._kindOf(series) : series.kind;
    const now = new Date().toISOString();
    const saved = await store.saveSeries({ ...series, kind, nextAt: nextAtOf(series, now) });
    await this.refresh();
    return saved;
  },

  /** @param {string} id @returns {Promise<void>} */
  async deleteSeries(id) {
    await store.deleteSeries(id);
    await this.refresh();
  },

  /** @returns {SeriesSource[]} */
  sources() {
    return [listSource, ...seriesSources.items.value];
  },

  /** @param {string} id @returns {SeriesSource | null} */
  source(id) {
    return this.sources().find((source) => source.id === id) ?? null;
  },

  /** @param {SeriesSource | null | undefined} source @returns {string[]} */
  sourceKinds(source) {
    if (!source) return [];
    return typeof source.kinds === "function" ? source.kinds() : source.kinds;
  },

  /** @param {Series} series @returns {VariableSpec[]} */
  sourceFields(series) {
    const fields = this.source(series.sourceId)?.fields;
    if (!fields) return [];
    return typeof fields === "function" ? fields(series) : fields;
  },

  /** @param {Series} series @param {SeriesEdition} edition @returns {string} */
  editionLabel(series, edition) {
    return this.source(series.sourceId)?.editionLabel(series, edition) || series.title;
  },

  /** @param {SeriesCadence | null | undefined} cadence @returns {string} */
  describeCadence(cadence) {
    return describeCadence(cadence);
  },

  /**
   * The next edition still to go out: the first open one after `now`, else
   * the cadence's next run as an edition not yet listed.
   * @param {Series} series
   * @param {Date | number | string} [now]
   * @returns {SeriesEdition | null}
   */
  nextEdition(series, now = Date.now()) {
    const t = Date.parse(isoOf(now));
    const open = series.editions.filter((e) => isOpen(e.status) && Date.parse(e.at) > t);
    if (open.length) return open[0];
    const at = nextRun(series.cadence, isoOf(now));
    return at ? newEdition(at) : null;
  },

  /**
   * Lists an edition for each of the next runs that has none.
   * @param {Series} series
   * @param {Date | number | string} [now]
   * @returns {Promise<Series>}
   */
  async ensureUpcoming(series, now = Date.now()) {
    const from = isoOf(now);
    const to = isoOf(Date.parse(from) + HORIZON_MS);
    const source = this.source(series.sourceId);
    const runs = series.cadence.every === "after-event"
      ? (await source?.occurrences?.(series, from, to)) ?? []
      : runsBetween(series.cadence, from, to);
    const have = new Set(series.editions.map((e) => Date.parse(e.at)));
    const missing = runs.slice(0, UPCOMING).map(isoOf).filter((at) => !have.has(Date.parse(at)));
    if (!missing.length) return series;
    const next = await store.mutateSeries(series.id, "List upcoming editions", (s) => {
      const known = new Set(s.editions.map((e) => Date.parse(e.at)));
      const added = missing.filter((at) => !known.has(Date.parse(at))).map((at) => newEdition(at, source?.defaults?.(s, at) ?? {}));
      const editions = [...s.editions, ...added].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
      return { ...s, editions, nextAt: nextAtOf({ ...s, editions }, from) };
    });
    await this.refresh();
    return next;
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<SeriesEdition | null>} */
  async edition(seriesId, at) {
    const series = await store.getSeries(seriesId);
    return series ? findEdition(series, isoOf(at)) : null;
  },

  /**
   * Changes an edition's fields (never its status), then moves a listed or
   * filled one to where its inputs put it.
   * @param {string} seriesId
   * @param {string} at
   * @param {Partial<SeriesEdition>} patch
   * @returns {Promise<SeriesEdition | null>}
   */
  async setEdition(seriesId, at, patch) {
    const key = isoOf(at);
    const rest = { ...patch };
    delete rest.status;
    delete rest.at;
    const now = new Date().toISOString();
    const series = await this._settle(await store.mutateSeries(seriesId, "Edit edition", (s) => withEdition(s, key, (e) => ({ ...e, ...rest, updatedAt: now }))), key);
    await this.refresh();
    return findEdition(series, key);
  },

  /**
   * Lists an edition at `at`; one already there takes the inputs given.
   * @param {string} seriesId
   * @param {string} at
   * @param {Partial<SeriesEdition>} [init]
   * @returns {Promise<SeriesEdition | null>}
   */
  async addEdition(seriesId, at, init = {}) {
    const key = isoOf(at);
    const current = await store.getSeries(seriesId);
    if (!current) throw new Error(`unknown series "${seriesId}"`);
    if (findEdition(current, key)) return this.setEdition(seriesId, key, init.inputs ? { inputs: init.inputs } : {});
    const source = this.source(current.sourceId);
    const now = new Date().toISOString();
    const added = await store.mutateSeries(seriesId, "Add edition", (s) => {
      const edition = newEdition(key, { ...(source?.defaults?.(s, key) ?? {}), ...init });
      const editions = [...s.editions, edition].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
      return { ...s, editions, nextAt: nextAtOf({ ...s, editions }, now) };
    });
    const series = await this._settle(added, key);
    await this.refresh();
    return findEdition(series, key);
  },

  /**
   * @param {Series} series
   * @param {string} key
   * @returns {Promise<Series>}
   */
  async _settle(series, key) {
    const edition = findEdition(series, key);
    const source = this.source(series.sourceId);
    if (!edition || !source || (edition.status !== "listed" && edition.status !== "filled")) return series;
    const { ok } = await source.ready(series, edition);
    /** @type {SeriesEditionEvent | null} */
    const event = ok && edition.status === "listed" ? "complete" : !ok && edition.status === "filled" ? "incomplete" : null;
    if (!event) return series;
    return store.mutateSeries(series.id, ok ? "Edition ready" : "Edition incomplete", (s) =>
      withEdition(s, key, (e) => (canTransition(e.status, event) ? transition(e, event) : e)));
  },

  /** @param {Series} series @returns {Promise<string | null>} */
  async _kindOf(series) {
    if (series.kind) return series.kind;
    if (!series.templateId) return null;
    return (await studio.templateEntries()).find((entry) => entry.id === series.templateId)?.kind ?? null;
  },

  /**
   * @param {string} title
   * @param {string} body
   * @param {"warn" | "error" | "info"} level
   * @param {string} id
   * @returns {void}
   */
  _notify(title, body, level, id) {
    const kind = level === "warn" ? "warning" : level === "error" ? "error" : "info";
    dialogs.notify({ title, body, kind });
    console.info(`[series] ${title} (${id}): ${body}`);
  },

  /**
   * Fills, renders and posts one edition: the source's inputs into the
   * template's projects (refilled when the edition has them), a render of
   * each, and the post carrying the first one's output, scheduled in auto
   * mode and a draft to approve otherwise.
   * @param {string} seriesId
   * @param {string} at
   * @returns {Promise<SeriesFillResult>}
   */
  async fillEdition(seriesId, at) {
    const key = isoOf(at);
    if (this.busy[seriesId]) throw new Error(`this series is already filling the edition of ${this.busy[seriesId]}`);
    this.busy = { ...this.busy, [seriesId]: key };
    let started = false;
    try {
      const now = new Date().toISOString();
      let series = await store.mutateSeries(seriesId, "Fill edition", (s) => withEdition(s, key, (e) => startEdition(e, now)));
      started = true;
      await this.refresh();
      const edition = /** @type {SeriesEdition} */ (findEdition(series, key));
      const source = this.source(series.sourceId);
      if (!source) throw new Error(`no source "${series.sourceId}" is installed`);
      const ready = await source.ready(series, edition);
      if (!ready.ok) {
        const label = source.editionLabel(series, edition) || series.title;
        series = await store.mutateSeries(seriesId, "Edition waits for input", (s) =>
          withEdition(s, key, (e) => transition(e, "defer", { startedAt: null, notifiedAt: e.notifiedAt || now })));
        if (!edition.notifiedAt) this._notify(`${series.title} needs input`, `${label}: ${ready.missing || "the edition is not complete"}.`, "warn", seriesId);
        return { ok: false, missing: ready.missing, edition: findEdition(series, key) ?? undefined };
      }
      if (!series.templateId) throw new Error("the series has no template");
      const inputs = await source.inputs(series, edition);
      const label = source.editionLabel(series, edition) || series.title;
      const caption = (await source.caption?.(series, edition, inputs)) || label;
      let projects = edition.projects;
      if (projects.length)
        for (const project of projects) await studio.refillTemplate(project.slug, { templateId: series.templateId, inputs });
      else {
        /** @type {{ projects: Array<{ output: string, slug: string }> }} */
        const made = await studio.createFromTemplate({ templateId: series.templateId, inputs, name: label, slug: `${series.slug}/${dateKey(key, series.cadence.tz)}`, open: false });
        projects = made.projects.map(({ output, slug }) => ({ output, slug }));
        await store.mutateSeries(seriesId, "Record edition projects", (s) => withEdition(s, key, (e) => ({ ...e, projects })));
      }
      /** @type {Record<string, string>} */
      const renders = {};
      /** @type {string[]} */
      let assets = [];
      for (const [i, project] of projects.entries()) {
        /** @type {{ id: string, outputs?: Array<{ uri: string }> }} */
        const render = await studio.renderProject({ slug: project.slug });
        if (!render.outputs) throw new Error("the render was cancelled");
        const previous = edition.renders[project.output];
        if (previous && previous !== render.id) await studio.deleteRender(project.slug, previous).catch(() => {});
        renders[project.output] = render.id;
        const prefix = studio.projectRenderUri(project.slug, render.id, "");
        if (i === 0) assets = render.outputs.map((output) => output.uri).filter((uri) => uri.startsWith(prefix));
      }
      const kind = studio.templateKind((await this._kindOf(series)) || "");
      const carousel = kind?.creates === "carousel";
      const auto = series.mode === "auto";
      const existing = edition.postId ? await social.getPost(edition.postId) : null;
      const base = existing ?? social.newPost({ profileIds: series.accountId ? [series.accountId] : [] });
      const post = await social.savePost({
        ...base,
        profileIds: series.accountId ? [series.accountId] : base.profileIds,
        title: label,
        body: caption,
        format: carousel ? "carousel" : "single",
        carouselSlug: carousel ? projects[0].slug : null,
        assets,
        coverUri: assets[0] || null,
        series: series.id,
        templateId: series.templateId,
        scheduledAt: key,
        status: auto ? "scheduled" : "draft",
      });
      series = await store.mutateSeries(seriesId, auto ? "Schedule edition" : "Edition ready to review", (s) => {
        const next = withEdition(s, key, (e) => transition(e, auto ? "auto" : "render", { projects, renders, postId: post.id, error: null, notifiedAt: null }));
        return { ...next, lastAt: now, nextAt: nextAtOf(next, now) };
      });
      if (auto) social.reconcileJobs().catch(warn);
      return { ok: true, edition: findEdition(series, key) ?? undefined, postId: post.id };
    } catch (error) {
      if (!started) throw error;
      const message = messageOf(error);
      await store.mutateSeries(seriesId, "Edition failed", (s) =>
        withEdition(s, key, (e) => (e.status === "rendering" ? transition(e, "fail", { error: message }) : { ...e, error: message }))).catch(warn);
      const series = this.series.find((s) => s.id === seriesId);
      this._notify(`${series?.title || "A series"} could not make its edition`, message, "error", seriesId);
      return { ok: false, error: message };
    } finally {
      this.busy = without(this.busy, seriesId);
      await this.refresh().catch(warn);
    }
  },

  /**
   * @param {string} seriesId
   * @param {string} at
   * @param {SeriesEditionEvent} event
   * @param {string} label
   * @param {Partial<SeriesEdition>} [patch]
   * @returns {Promise<SeriesEdition | null>}
   */
  async _move(seriesId, at, event, label, patch = {}) {
    const key = isoOf(at);
    const series = await store.mutateSeries(seriesId, label, (s) => withEdition(s, key, (e) => transition(e, event, patch)));
    await this.refresh();
    return findEdition(series, key);
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<{ edition: SeriesEdition, post: Post | null }>} */
  async _post(seriesId, at) {
    const edition = await this.edition(seriesId, at);
    if (!edition) throw new Error(`no edition at ${at}`);
    return { edition, post: edition.postId ? await social.getPost(edition.postId) : null };
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<SeriesEdition | null>} */
  async approveEdition(seriesId, at) {
    const key = isoOf(at);
    const { edition, post } = await this._post(seriesId, key);
    transition(edition, "approve");
    if (post) await social.savePost({ ...social.setPostStatus(post, "scheduled"), scheduledAt: key });
    const next = await this._move(seriesId, key, "approve", "Approve edition");
    social.reconcileJobs().catch(warn);
    return next;
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<SeriesEdition | null>} */
  async unapproveEdition(seriesId, at) {
    const key = isoOf(at);
    const { edition, post } = await this._post(seriesId, key);
    transition(edition, "unapprove");
    if (post) await social.savePost(social.setPostStatus(post, "draft"));
    const next = await this._move(seriesId, key, "unapprove", "Unapprove edition");
    social.reconcileJobs().catch(warn);
    return next;
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<SeriesEdition | null>} */
  skipEdition(seriesId, at) {
    return this._move(seriesId, at, "skip", "Skip edition");
  },

  /** @param {string} seriesId @param {string} at @returns {Promise<SeriesFillResult>} */
  async retryEdition(seriesId, at) {
    const edition = await this.edition(seriesId, at);
    if (edition?.status !== "failed") throw new Error("only a failed edition is retried");
    return this.fillEdition(seriesId, at);
  },

  /**
   * Fills an edition now, the next one unless `at` names another, with
   * `inputs` when given.
   * @param {string} seriesId
   * @param {{ at?: string, inputs?: Record<string, unknown> }} [opts]
   * @returns {Promise<SeriesFillResult>}
   */
  async runNow(seriesId, { at, inputs } = {}) {
    const series = await store.getSeries(seriesId);
    if (!series) throw new Error(`unknown series "${seriesId}"`);
    const key = at ? isoOf(at) : this.nextEdition(series)?.at;
    if (!key) throw new Error("this series has no next edition; name one with at");
    if (!findEdition(series, key)) await this.addEdition(seriesId, key, inputs ? { inputs } : {});
    else if (inputs) await this.setEdition(seriesId, key, { inputs });
    return this.fillEdition(seriesId, key);
  },

  /**
   * One pass of the scheduler, in one tab at a time: lists the next editions
   * of every enabled series, fills each one inside its lead window, and marks
   * the published ones.
   * @param {Date | number | string} [now]
   * @returns {Promise<{ filled: number, published: number } | null>}
   */
  tick(now = Date.now()) {
    const locks = globalThis.navigator?.locks;
    if (!locks) return this._tick(now);
    return /** @type {Promise<{ filled: number, published: number } | null>} */ (locks.request("series:tick", { ifAvailable: true }, (lock) => (lock ? this._tick(now) : null)));
  },

  /** @param {Date | number | string} now @returns {Promise<{ filled: number, published: number }>} */
  async _tick(now) {
    const at = isoOf(now);
    const t = Date.parse(at);
    let filled = 0;
    for (const listed of store.listSeries()) {
      if (!listed.enabled) continue;
      const series = await this.ensureUpcoming(listed, at);
      const source = this.source(series.sourceId);
      for (const edition of series.editions) {
        if (edition.status !== "listed" && edition.status !== "filled") continue;
        if (Date.parse(leadStart(edition.at, series.leadTimeHours)) > t || t >= Date.parse(edition.at)) continue;
        if (this.busy[series.id]) continue;
        if (edition.notifiedAt && source && !(await source.ready(series, edition)).ok) continue;
        const result = await this.fillEdition(series.id, edition.at).catch((error) => {
          warn(error);
          return { ok: false };
        });
        if (result.ok) filled++;
      }
    }
    const published = await this.mirrorPublished();
    this.lastTickAt = new Date().toISOString();
    return { filled, published };
  },

  /**
   * Marks published every approved edition whose post went out.
   * @returns {Promise<number>}
   */
  async mirrorPublished() {
    const posts = new Map(allPosts().map((post) => [post.id, post]));
    let count = 0;
    for (const series of store.listSeries()) {
      const done = series.editions.filter((e) => e.status === "approved" && e.postId && isPublished(posts.get(e.postId)));
      if (!done.length) continue;
      const keys = new Set(done.map((e) => Date.parse(e.at)));
      await store.mutateSeries(series.id, "Mark editions published", (s) => ({
        ...s,
        editions: s.editions.map((e) => (keys.has(Date.parse(e.at)) && e.status === "approved" ? transition(e, "publish") : e)),
      }));
      count += done.length;
    }
    if (count) await this.refresh();
    return count;
  },

  /**
   * The editions due in `[from, to)` whose post is not scheduled yet, listed
   * or still to be listed, for a calendar to draw beside the posts.
   * @param {Date | number | string} from
   * @param {Date | number | string} to
   * @param {{ scope?: string }} [opts]
   * @returns {SeriesForecastEntry[]}
   */
  forecast(from, to, { scope = "all" } = {}) {
    const start = Date.parse(isoOf(from));
    const end = Date.parse(isoOf(to));
    const posts = new Map(allPosts().map((post) => [post.id, post]));
    /** @type {SeriesForecastEntry[]} */
    const out = [];
    for (const series of this.series) {
      if (!series.enabled || (scope && scope !== "all" && series.accountId !== scope)) continue;
      /** @param {SeriesEdition} edition */
      const entry = (edition) => ({
        seriesId: series.id,
        title: series.title,
        at: edition.at,
        status: edition.status,
        mode: series.mode,
        label: this.editionLabel(series, edition),
        postId: edition.postId,
        accountId: series.accountId,
      });
      const known = new Set(series.editions.map((e) => Date.parse(e.at)));
      for (const edition of series.editions) {
        const t = Date.parse(edition.at);
        if (t < start || t >= end || !isOpen(edition.status)) continue;
        if (edition.postId && posts.get(edition.postId)?.status === "scheduled") continue;
        out.push(entry(edition));
      }
      for (const at of runsBetween(series.cadence, isoOf(start), isoOf(end)))
        if (!known.has(Date.parse(at))) out.push(entry(newEdition(at)));
    }
    return out.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  },

  /**
   * The published editions, newest first, each with its reach and that reach
   * against the account's average post.
   * @param {Series} series
   * @returns {SeriesPastEdition[]}
   */
  pastEditions(series) {
    const posts = allPosts();
    const byId = new Map(posts.map((post) => [post.id, post]));
    /** @param {Post | null | undefined} post */
    const reachOf = (post) => {
      /** @type {PostMetricsSnapshot | null} */
      const snap = social.latestSnapshot(post);
      const reach = Number(snap?.reach);
      return Number.isFinite(reach) && reach > 0 ? reach : null;
    };
    const reaches = posts
      .filter((post) => post.status === "posted" && (!series.accountId || post.profileIds.includes(series.accountId)))
      .map(reachOf)
      .filter((reach) => reach != null);
    const avg = reaches.length ? reaches.reduce((a, b) => a + b, 0) / reaches.length : null;
    return series.editions
      .filter((e) => e.status === "published")
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
      .map((e) => {
        const post = e.postId ? byId.get(e.postId) : null;
        const reach = reachOf(post);
        return {
          at: e.at,
          label: this.editionLabel(series, e),
          postId: e.postId,
          publishedAt: post?.postedAt || null,
          reach,
          vsAvg: reach != null && avg ? reach / avg : null,
        };
      });
  },

  /** @returns {number} */
  waitingCount() {
    return this.series.filter((s) => s.enabled).reduce((n, s) => n + s.editions.filter(waitsOnYou).length, 0);
  },

  /** @param {string} id @returns {string} */
  uri(id) {
    return store.seriesUri(id);
  },
});

export default createSeries;
