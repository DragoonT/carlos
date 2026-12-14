import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import social from "../controllers/social.js";
import { open } from "../../uri.js";

/** @import { Prop, SocialProfile } from "../types.ts" */
/** @import { DropdownItem } from "@lightstart/components/types.ts" */

/** @param {SocialProfile} profile */
const handleOf = (profile) => `@${String(profile.handle || profile.displayName || "").replace(/^@+/, "")}`;

export default defineComponent({
  tag: "social-scope-picker",
  style: true,
  props: {
    scope: T.string({ defaultValue: "all", sync: "social" }),
    profiles: /** @type {Prop<SocialProfile[]>} */ (T.array({ defaultValue: [], sync: "social" })),
  },

  /** @param {SocialProfile} profile */
  _itemLabel(profile) {
    const count = profile.followerSnapshots.at(-1)?.count;
    return count == null ? handleOf(profile) : `${handleOf(profile)} · ${social.compactNumber(count)}`;
  },

  /** @returns {DropdownItem[]} */
  _items() {
    return [
      { label: "All accounts", checked: this.scope === "all", onClick: () => social.setScope("all") },
      ...this.profiles.map((profile) => ({
        label: this._itemLabel(profile),
        checked: this.scope === profile.id,
        onClick: () => social.setScope(profile.id),
      })),
      { divider: true },
      { label: "Add account", icon: "plus", onClick: () => open("social://account/new") },
    ];
  },

  render() {
    const scoped = this.profiles.find((profile) => profile.id === this.scope);
    return html`
      <lc-button size="sm" popovertarget="social-scope-menu" title="Account scope">
        <lc-icon name="layers" size="14"></lc-icon>
        <span class="social-scope-label">${scoped ? handleOf(scoped) : "All accounts"}</span>
        <lc-icon name="chevron-down" size="12"></lc-icon>
      </lc-button>
      <lc-dropdown id="social-scope-menu" bordered rounded shadow .items=${this._items()}></lc-dropdown>
    `;
  },
});
