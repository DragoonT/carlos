import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { pickColorFromName } from "../../lib/color-hash.js";

/** @import { Prop } from "../types.ts" */
/** @import { CalendarEvent, SocialProfile } from "../types.ts" */
/** @import { slotEvents } from "../lib/week.js" */

const TONE_VARIANT = /** @type {Record<string, string>} */ ({ danger: "danger", warning: "warning", success: "success", info: "info" });

/**
 * One calendar entry as the calendar page draws it: a post or a series
 * edition as a row with its account's colour on the edge, time, thumbnail,
 * title, account and status (a chip when `compact`), a unit's entry with its
 * kind's colour and glyph, or an open slot as a dashed row. A post not yet
 * out drags as `post:<id>` onto another day.
 */
export default defineComponent({
  tag: "social-calendar-event",
  style: true,
  props: {
    event: /** @type {Prop<CalendarEvent | ReturnType<typeof slotEvents>[number] | null>} */ (T.object({ attribute: false, defaultValue: null })),
    profile: /** @type {Prop<SocialProfile | null>} */ (T.object({ attribute: false, defaultValue: null })),
    thumb: "",
    compact: false,
  },

  /** @param {DragEvent} e */
  _dragStart(e) {
    const event = this.event;
    if (!event) return;
    e.stopPropagation();
    e.dataTransfer?.setData("text/plain", event.id);
    if (e.dataTransfer) e.dataTransfer.effectAllowed = "move";
  },

  _renderAccount() {
    const profile = this.profile;
    if (!profile) return "";
    const handle = `@${String(profile.handle || profile.displayName || "").replace(/^@+/, "")}`;
    return html`<span class="social-cal-account"><span class="social-cal-dot" style="background:${pickColorFromName(profile.id)}"></span>${handle}</span>`;
  },

  render() {
    const event = this.event;
    if (!event) return "";
    if (event.kind === "slot")
      return html`
        <div class="social-cal-slot" data-slot=${event.date} data-time=${event.time}>
          <lc-icon name="plus" size="14"></lc-icon>
          <span>Open slot, ${event.reason}</span>
        </div>
      `;
    const edge = event.color || (this.profile ? pickColorFromName(this.profile.id) : "var(--color-surface-darker, var(--border-color))");
    const glyph = event.kind === "entry" ? event.icon || "calendar" : event.kind === "edition" ? "repeat" : "";
    const draggable = event.kind === "post" && event.status !== "posted";
    const onDrag = draggable ? (/** @type {DragEvent} */ e) => this._dragStart(e) : null;
    if (this.compact)
      return html`
        <div class="social-cal-chip" data-event=${event.id} data-kind=${event.kind} style="--social-cal-edge:${edge}"
          draggable=${draggable ? "true" : "false"} @dragstart=${onDrag}>
          ${glyph ? html`<lc-icon name=${glyph} size="10"></lc-icon>` : ""}
          <span class="social-cal-chip-time">${event.time}</span>
          <span class="social-cal-chip-title">${event.title}</span>
        </div>
      `;
    return html`
      <div class="social-cal-event" data-event=${event.id} data-kind=${event.kind} style="--social-cal-edge:${edge}"
        draggable=${draggable ? "true" : "false"} @dragstart=${onDrag}>
        <span class="social-cal-time">${event.time}</span>
        <span class="social-cal-thumb">
          ${this.thumb ? html`<img src=${this.thumb} alt="" loading="lazy" />` : html`<lc-icon name=${glyph || "image"} size="16"></lc-icon>`}
        </span>
        <span class="social-cal-text">
          <span class="social-cal-title">
            ${event.kind === "edition" ? html`<lc-icon name="repeat" size="12" data-repeat></lc-icon>` : ""}
            <span>${event.title}</span>
          </span>
          <span class="social-cal-sub">${this._renderAccount()}<span>${event.detail}</span></span>
        </span>
        <lc-badge soft dot size="sm" variant=${TONE_VARIANT[event.tone] || "default"} data-note>${event.note}</lc-badge>
      </div>
    `;
  },
});
