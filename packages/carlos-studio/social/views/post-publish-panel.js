import social from "../controllers/social.js";
import { open } from "../../uri.js";
import { localTz } from "../../lib/tz.js";
import T from "@lightstart/light/types";
import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import { loaded } from "@lightstart/components/feedback/async.js";
import { PLACEMENTS } from "../lib/platforms.js";
import { withInstagramAccounts } from "./with-instagram-accounts.js";

/** @import { Placement, Post, Prop, Publication, PublishingState, SocialProfile } from "../types.ts" */
/** @import { PublishingLimit } from "../types.ts" */

const VIDEO_RE = /\.(mp4|mov|webm)$/i;

/** @type {Record<string, { label: string, variant: string }>} */
const CONNECTION_STATUS = {
  expired: { label: "Expired", variant: "warning" },
  revoked: { label: "Revoked", variant: "danger" },
  none: { label: "Not connected", variant: "default" },
};

/** @type {Record<string, string>} */
const CONNECTION_LINE = {
  connected: "Instagram, connected",
  expired: "Instagram, the connection expired",
  revoked: "Instagram, access removed",
  none: "Instagram, not connected",
};

/** @type {Record<string, string>} */
const VIDEO_PLACEMENT_LABEL = { feed: "Reel, shared to feed", reel: "Reel only", story: "Story" };

/** @param {unknown} error @returns {string} */
const messageOf = (error) => (error instanceof Error ? error.message : String(error));

/** @param {SocialProfile | undefined} profile @returns {profile is SocialProfile} */
const isInstagram = (profile) => profile?.platform === "instagram";

/** @param {SocialProfile} profile */
const handleOf = (profile) => String(profile.handle || profile.displayName || "").replace(/^@+/, "");

/** @param {string | null | undefined} iso */
const formatWhen = (iso) => {
  const at = new Date(iso || "");
  if (Number.isNaN(at.getTime())) return "";
  try {
    return at.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short", timeZone: localTz() });
  } catch {
    return at.toLocaleString();
  }
};

/**
 * The placements Instagram takes for what the post holds: a carousel goes to
 * the feed only, a single image to the feed or a story, a single video (or a
 * post with no media yet) anywhere.
 * @param {Post} post
 * @returns {Placement[]}
 */
const placementsFor = (post) => {
  if (post.format === "carousel" || post.assets.length > 1) return ["feed"];
  if (post.assets.length && !VIDEO_RE.test(post.assets[0])) return ["feed", "story"];
  return ["feed", "reel", "story"];
};

export default defineComponent({
  tag: "social-post-publish-panel",
  mixins: [withInstagramAccounts],
  props: {
    post: /** @type {Prop<Post | null>} */ (T.object({ attribute: false, defaultValue: null })),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ attribute: false, defaultValue: [] })),
    publishing: /** @type {Prop<Record<string, PublishingState>>} */ (T.object({ defaultValue: {}, sync: "social" })),
    _pending: "",
    _errors: /** @type {Prop<Record<string, string>>} */ (T.object({ defaultValue: {} })),
  },

  events: {
    "placement-change": T.object({ placement: T.string() }),
  },

  /** @param {string} value */
  _setPlacement(value) {
    if (!this.post || value === this.post.placement) return;
    this.$emit("placement-change", { placement: value });
  },

  /** @param {string} profileId */
  async _publish(profileId) {
    const post = this.post;
    if (!post || this._pending) return;
    const key = `${post.id}:${profileId}`;
    this._errors = Object.fromEntries(Object.entries(this._errors).filter(([entry]) => entry !== key));
    this._pending = profileId;
    try {
      await social.publishPost(post.id, { profileIds: [profileId] });
    } catch (error) {
      this._errors = { ...this._errors, [key]: messageOf(error) };
    } finally {
      this._pending = "";
    }
  },

  /**
   * @param {Post} post
   * @param {SocialProfile} profile
   * @param {{ running: PublishingState | null, error: string }} state
   */
  _status(post, profile, { running, error }) {
    const publication = post.publications[profile.id];
    if (running) return { label: "Publishing", variant: "info" };
    if (publication?.mediaId) return { label: "Published", variant: "success" };
    if (error) return { label: "Failed", variant: "danger" };
    if (publication?.jobId) return { label: "Queued", variant: "warning" };
    return CONNECTION_STATUS[social.connection(profile)] || { label: "Not published", variant: "default" };
  },

  /** @param {Post} post */
  _renderPlacement(post) {
    const allowed = placementsFor(post);
    const video = VIDEO_RE.test(post.assets[0] || "") && post.assets.length === 1;
    const options = PLACEMENTS.filter((entry) => allowed.includes(entry.id)).map((entry) => ({
      value: entry.id,
      label: video ? VIDEO_PLACEMENT_LABEL[entry.id] || entry.label : entry.label,
    }));
    return html`
      <div class="flex flex-col gap-1.5">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Placement</span>
        <lc-segmented size="sm" block data-placement .value=${post.placement} .options=${options}
          @change=${(/** @type {CustomEvent<{ value: string }>} */ e) => this._setPlacement(e.detail.value)}></lc-segmented>
      </div>
    `;
  },

  /** @param {Publication} publication */
  _renderPublished(publication) {
    return html`
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-[11px] text-muted">${publication.publishedAt ? `Published ${formatWhen(publication.publishedAt)}` : "Published"}</span>
        ${publication.permalink
          ? html`<lc-link class="text-[11px]" href=${publication.permalink} external label="View on Instagram"></lc-link>`
          : ""}
      </div>
    `;
  },

  /**
   * @param {Post} post
   * @param {SocialProfile} profile
   * @param {string} error
   * @param {PublishingLimit | null} quota
   */
  _renderActions(post, profile, error, quota) {
    const blockers = social.blockers(post, profile.id);
    const busy = Boolean(this._pending) || Boolean(this.publishing[post.id]);
    const connected = social.connection(profile) === "connected";
    return html`
      <div class="flex items-center gap-2 flex-wrap">
        ${quota
          ? html`<lc-badge soft size="xs" data-quota variant=${quota.used >= quota.total ? "danger" : "success"}>${quota.used} of ${quota.total} today</lc-badge>`
          : ""}
        <span class="flex-1"></span>
        ${connected
          ? html`<lc-button size="xs" ghost title=${blockers[0] || ""} ?disabled=${blockers.length > 0 || busy}
              @click=${() => this._publish(profile.id)}>
              <lc-icon name=${error ? "rotate-ccw" : "send"} size="12"></lc-icon> ${error ? "Retry" : "Publish to this account"}
            </lc-button>`
          : html`<lc-button size="xs" ghost @click=${() => open(`social://account/${profile.id}`)}>Open account</lc-button>`}
      </div>
    `;
  },

  /**
   * The publish button, under the account's publishing quota once it loads:
   * the blockers read the quota, so the button redraws with it.
   * @param {Post} post
   * @param {SocialProfile} profile
   * @param {string} error
   */
  _renderQuotaActions(post, profile, error) {
    const account = social.connection(profile) === "connected" ? social.accountFor(profile) : null;
    if (!account) return this._renderActions(post, profile, error, null);
    const without = () => this._renderActions(post, profile, error, null);
    return loaded(social.quota(account.id), (quota) => this._renderActions(post, profile, error, quota), {
      loading: without,
      error: without,
    });
  },

  /**
   * @param {Post} post
   * @param {SocialProfile} profile
   */
  _renderTarget(post, profile) {
    const publication = post.publications[profile.id] || {};
    const flight = this.publishing[post.id];
    /** @type {PublishingState | null} */
    const running = flight?.profileId === profile.id ? flight : this._pending === profile.id ? { profileId: profile.id, stage: "hosting" } : null;
    const error = publication.error || this._errors[`${post.id}:${profile.id}`] || "";
    const status = this._status(post, profile, { running, error });
    return html`
      <div class="flex flex-col gap-2" data-profile=${profile.id}>
        <div class="flex items-center gap-2 min-w-0">
          <lc-avatar size="sm" name=${profile.displayName || profile.handle} src=${profile.avatar || ""}></lc-avatar>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-medium text-default truncate">@${handleOf(profile)}</span>
            <span class="text-[11px] text-muted truncate">${CONNECTION_LINE[social.connection(profile)] || ""}</span>
          </div>
          <lc-badge soft dot size="xs" variant=${status.variant}>${status.label}</lc-badge>
        </div>
        ${publication.mediaId && !running
          ? this._renderPublished(publication)
          : html`
            ${error && !running ? html`<lc-alert variant="error">${error}</lc-alert>` : ""}
            ${publication.jobId ? html`<span class="text-[11px] text-muted">Queued for ${formatWhen(publication.dueAt)}</span>` : ""}
            ${running ? "" : this._renderQuotaActions(post, profile, error)}
          `}
      </div>
    `;
  },

  render() {
    const post = this.post;
    if (!post) return "";
    const targets = post.profileIds.map((id) => this.profiles.find((profile) => profile.id === id)).filter(isInstagram);
    if (!targets.length) return "";
    const unpublished = targets.some((profile) => !post.publications[profile.id]?.mediaId);
    return html`
      <div class="flex flex-col gap-3">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">Account</span>
        ${targets.map((profile) => this._renderTarget(post, profile))}
        ${social.available() ? "" : html`<span class="text-[11px] text-muted">Publishing needs the host\u2019s Instagram provider; none is connected yet.</span>`}
        ${unpublished ? this._renderPlacement(post) : ""}
      </div>
    `;
  },
});
