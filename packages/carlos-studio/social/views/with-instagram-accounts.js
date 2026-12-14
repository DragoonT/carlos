import social from "../controllers/social.js";
import T from "@lightstart/light/types";
import { defineMixin } from "@lightstart/light";

/** @import { Prop } from "../types.ts" */
/** @import { InstagramAccount } from "../types.ts" */

/**
 * The connected Instagram accounts as the host's `accounts`, so a view that
 * draws a connection's status redraws when an account connects, expires or
 * disconnects. Bound by subscription rather than `sync:`, so an app without
 * `@lightstart/instagram` leaves it empty and queues no binding.
 */
export const withInstagramAccounts = defineMixin({
  props: {
    accounts: /** @type {Prop<InstagramAccount[]>} */ (T.array({ defaultValue: [] })),
  },

  connected() {
    this.accounts = social.instagramAccounts;
    this.$own(social.$state.subscribe("instagramAccounts", (/** @type {unknown} */ value) => {
      this.accounts = /** @type {InstagramAccount[]} */ (value);
    }));
  },
});
