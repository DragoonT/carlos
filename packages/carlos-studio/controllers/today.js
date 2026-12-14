/**
 * The Today page's data: the Setup rows (what the workspace holds and still
 * lacks) and whether the card was dismissed, the stat strip, the Next up rows,
 * the post that worked this week and the inbox counts. Social is the only
 * contributing unit; the others are not ported, so their counts read empty.
 */
import { defineController } from "@lightstart/light/controller";
import { contentChanged, contentIndexChanged, extensionsChanged, onChange } from "../host/signals.js";
import { brandRevision, onRevision, positioningRevision, projectsRevision } from "../signals.js";
import { utcISOToZoned, zonedTimeToUtcISO } from "../lib/tz.js";
import { cadenceStats, followerStats, inboxCounts, nextUp, setupRows, whatWorked, windowStats } from "../lib/today.js";
import { runningExtensions } from "@lightstart/app";
import { loadSocial, socialController } from "./social-bridge.js";
import { whenStudioReady } from "../ready.js";
import studioModule from "./studio.js";

const studio = /** @type {import("./controller-types.d.ts").StudioController} */ (/** @type {unknown} */ (studioModule));

/** @import { SetupRow, TodayContributed } from "../types.ts" */
/** @import { Post, PostMetricsSnapshot } from "../social/types.ts" */

const EMPTY_INBOX = { comments: 0, commentPosts: 0, messages: 0, windowClosesAt: null, verdicts: 0, tasks: 0 };

/** @returns {Array<{ id: string, brand?: string, title?: string, nextAt?: string, nextAction?: string, accountId?: string | null }>} */
const dealsDue = () => [];

/**
 * An optional inbox member of the social controller.
 * @param {string} unit @param {"commentsInbox" | "messagesInbox"} member
 * @returns {(() => unknown) | null}
 */
const optional = (unit, member) => {
  if (!runningExtensions.value.includes(unit)) return null;
  const social = socialController();
  const fn = social?.[member];
  return typeof fn === "function" ? () => fn.call(social) : null;
};

/**
 * An inbox member answers a resource or a list; either way the open items.
 * @param {(() => unknown) | null} read
 * @param {(item: unknown) => boolean} open
 * @returns {Promise<unknown[]>}
 */
const readInbox = async (read, open) => {
  if (!read) return [];
  try {
    const answer = await read();
    const record = answer !== null && typeof answer === "object" ? /** @type {Record<string, unknown>} */ (answer) : null;
    const value = record !== null && typeof record.ensure === "function" ? await record.ensure() : answer;
    const list = Array.isArray(value) ? value : (value !== null && typeof value === "object" && Array.isArray(/** @type {Record<string, unknown>} */ (value).items) ? /** @type {unknown[]} */ (/** @type {Record<string, unknown>} */ (value).items) : []);
    return list.filter(open).map((item) => {
      const row = item !== null && typeof item === "object" ? /** @type {Record<string, unknown>} */ (item) : {};
      const window = row.window !== null && typeof row.window === "object" ? /** @type {Record<string, unknown>} */ (row.window) : null;
      return window?.closesAt ? { ...row, windowClosesAt: window.closesAt } : item;
    });
  } catch {
    return [];
  }
};

export default defineController({
  name: "today",

  props: {
    stats: /** @type {{ followers: ReturnType<typeof followerStats>, views: { value: number, deltaPct: number | null }, engagement: { value: number, delta: number | null }, cadence: ReturnType<typeof cadenceStats> } | null} */ (null),
    nextUp: /** @type {ReturnType<typeof nextUp>} */ ([]),
    whatWorked: /** @type {ReturnType<typeof whatWorked>} */ (/** @type {unknown} */ (null)),
    inbox: /** @type {ReturnType<typeof inboxCounts>} */ (EMPTY_INBOX),
    pending: false,
    setup: /** @type {SetupRow[]} */ ([]),
    setupDismissed: false,
    contributed: /** @type {TodayContributed} */ ({ stats: [], needs: [], cards: [] }),
  },
  sync: { setupDismissed: { to: "local", key: "today_setup_dismissed" } },
  _tz: "",
  _active: false,
  _bound: /** @type {Set<string>} */ (new Set()),
  _inflight: /** @type {Promise<void> | null} */ (null),
  _restart: false,

  async connected() {
    this._bound = new Set();
    const refresh = () => {
      if (this._active) return this.refresh();
    };
    this.$own([
      contentChanged.on(refresh),
      onChange(contentIndexChanged, refresh),
      onRevision(projectsRevision, refresh),
      onRevision(brandRevision, refresh),
      onRevision(positioningRevision, refresh),
      extensionsChanged.subscribe(() => {
        this._bindUnits();
        if (this._active) void this.refresh();
      }),
    ]);
    await loadSocial();
    this._bindUnits();
  },

  _bindUnits() {
    const refresh = () => {
      if (this._active) return this.refresh();
    };
    const social = socialController();
    if (this._bound.has("social") || social === null) return;
    this._bound.add("social");
    this.$own(["scope", "posts", "profiles", "experiments"].map((key) => social.$state.subscribe(key, refresh)));
  },

  /** @returns {Promise<void>} */
  async start() {
    this._active = true;
    return this.refresh();
  },

  /** @returns {Promise<void>} */
  async refresh() {
    if (!(await whenStudioReady()).ready) return;
    if (this._inflight) {
      this._restart = true;
      return this._inflight;
    }
    this.pending = true;
    this._inflight = this._load().finally(() => {
      this._inflight = null;
      if (this._restart) {
        this._restart = false;
        this.refresh();
        return;
      }
      this.pending = false;
    });
    return this._inflight;
  },

  /** @returns {Promise<TodayContributed>} */
  async _contributed() {
    return { stats: [], needs: [], cards: [] };
  },

  async _load() {
    this.contributed = await this._contributed();
    const now = Date.now();
    const [positioning, kit] = await Promise.all([
      studio.getPositioning().catch(() => null),
      studio.getBrandKit().catch(() => null),
    ]);
    const tz = positioning?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;
    this._tz = tz;
    const social = socialController();
    if (social === null) {
      this.setup = setupRows({
        profiles: [],
        posts: [],
        kit,
        positioning,
        ideasCount: 0,
        seriesCount: 0,
        units: { social: false, planning: false, series: false },
      });
      this.stats = null;
      this.nextUp = [];
      this.whatWorked = null;
      this.inbox = { ...EMPTY_INBOX };
      return;
    }
    const posts = /** @type {Post[]} */ (social.scopedPosts());
    const profiles = social.scopedProfiles();
    const experiments = social.scopedExperiments();
    this.setup = setupRows({
      profiles: /** @type {import("../social/types.ts").SocialProfile[]} */ (social.profiles),
      posts: /** @type {Post[]} */ (social.posts),
      kit,
      positioning,
      ideasCount: 0,
      seriesCount: 0,
      units: { social: true, planning: false, series: false },
    });
    const latest = (/** @type {Post} */ post) => social.latestSnapshot(post);
    const rate = (/** @type {PostMetricsSnapshot | null} */ snap) => social.engagementRate(snap);
    const windows = windowStats(posts, latest, rate, now);
    this.stats = {
      followers: followerStats(profiles, now),
      views: windows.views,
      engagement: windows.engagement,
      cadence: cadenceStats(posts, positioning?.cadence, now, tz),
    };
    /** @type {Record<string, string[]>} */
    const blockers = {};
    for (const post of posts) {
      if (post.status !== "scheduled" && post.status !== "draft") continue;
      const profileId = post.profileIds[0];
      if (profileId) blockers[post.id] = social.blockers(post, profileId);
    }
    const commentsInbox = optional("social", "commentsInbox");
    const messagesInbox = optional("social", "messagesInbox");
    const [comments, messages] = await Promise.all([
      readInbox(commentsInbox, (item) => !(/** @type {Record<string, unknown>} */ (item)).answered && !(/** @type {Record<string, unknown>} */ (item)).hidden),
      readInbox(messagesInbox, (item) => !(/** @type {Record<string, unknown>} */ (item)).done && !!(/** @type {Record<string, unknown>} */ (item)).inbound),
    ]);
    this.nextUp = nextUp({ posts, blockers, editions: [], deals: dealsDue(), ideas: [], now });
    this.whatWorked = whatWorked({ posts, latestSnapshot: latest, cuts: /** @type {{ byHour?: Array<{ key: unknown, n: number, avgViews: number }> } | null} */ (social.buildCuts(posts)), now, tz });
    /** @type {Record<string, { variants: Array<{ posts: Post[] }> }>} */
    const summaries = {};
    for (const experiment of experiments) summaries[experiment.id] = social.experimentSummary(experiment, social.posts);
    this.inbox = inboxCounts({ comments: /** @type {Array<{ postId?: string | null }>} */ (comments), messages: /** @type {Array<{ windowClosesAt?: string | null }>} */ (messages), experiments, summaries, tasks: 0, now });
  },

  dismissSetup() {
    this.setupDismissed = true;
  },

  restoreSetup() {
    this.setupDismissed = false;
  },

  /**
   * Move scheduled posts to the best hour on their own day, in the audience
   * timezone.
   * @param {string[]} ids
   * @returns {Promise<number>}
   */
  async moveToBestHour(ids) {
    const hour = this.whatWorked?.bestHour;
    const social = socialController();
    if (hour == null || social === null) return 0;
    const tz = this._tz || studio.audienceTz();
    let moved = 0;
    for (const id of ids) {
      const post = /** @type {Post | null} */ (await social.getPost(id));
      if (!post?.scheduledAt) continue;
      const { date } = utcISOToZoned(post.scheduledAt, tz);
      const scheduledAt = zonedTimeToUtcISO(date, `${String(hour).padStart(2, "0")}:00`, tz);
      if (!scheduledAt || scheduledAt === post.scheduledAt) continue;
      await social.savePost({ ...post, scheduledAt });
      moved++;
    }
    await this.refresh();
    return moved;
  },
});
