/**
 * The Graph setups this package speaks, one per login flavour: the OAuth
 * endpoints, the Graph host, the token paths and the scopes. `instagram` is
 * Instagram Login (graph.instagram.com, no Facebook Page) and is the one the
 * flows use; `facebook` is Facebook Login for Business, carried as data until
 * a flow reads it.
 */

/** @import { InstagramSetup, InstagramSetupId } from "./types.ts" */

/** The permission direct messages need: `conversations`, `conversation` and `sendMessage`. */
export const MESSAGES_SCOPE = "instagram_business_manage_messages";

/** @type {Readonly<Record<InstagramSetupId, InstagramSetup>>} */
export const SETUPS = Object.freeze({
  instagram: Object.freeze({
    id: "instagram",
    authorizeUrl: "https://www.instagram.com/oauth/authorize",
    tokenUrl: "https://api.instagram.com/oauth/access_token",
    graphHost: "https://graph.instagram.com",
    exchangePath: "/access_token",
    exchangeGrant: "ig_exchange_token",
    refreshPath: "/refresh_access_token",
    refreshGrant: "ig_refresh_token",
    mePath: "/me",
    meFields: "user_id,username,name,account_type,profile_picture_url,followers_count,follows_count,media_count",
    scopes: Object.freeze([
      "instagram_business_basic",
      "instagram_business_content_publish",
      "instagram_business_manage_comments",
      "instagram_business_manage_insights",
    ]),
    optionalScopes: Object.freeze([MESSAGES_SCOPE]),
    scopeSeparator: ",",
    extraAuthorizeParams: Object.freeze({ enable_fb_login: "0", force_reauth: "true" }),
  }),
  facebook: Object.freeze({
    id: "facebook",
    authorizeUrl: "https://www.facebook.com/v23.0/dialog/oauth",
    tokenUrl: "https://graph.facebook.com/v23.0/oauth/access_token",
    graphHost: "https://graph.facebook.com",
    exchangePath: "/oauth/access_token",
    exchangeGrant: "fb_exchange_token",
    refreshPath: null,
    refreshGrant: null,
    mePath: "/me/accounts",
    meFields: "id,name,instagram_business_account{id,username,name,profile_picture_url,followers_count,follows_count,media_count}",
    scopes: Object.freeze([
      "instagram_basic",
      "instagram_content_publish",
      "instagram_manage_comments",
      "instagram_manage_insights",
      "pages_show_list",
      "business_management",
    ]),
    optionalScopes: Object.freeze([]),
    scopeSeparator: ",",
    extraAuthorizeParams: Object.freeze({}),
  }),
});

/**
 * The setup named `id`. Throws on a name the table does not carry, so a typo
 * in `manifest.instagram.setup` fails at the first call rather than talking to
 * the wrong host.
 * @param {InstagramSetupId | string} [id]
 * @returns {InstagramSetup}
 */
export const setupFor = (id = "instagram") => {
  if (!Object.hasOwn(SETUPS, id)) throw new Error(`Unknown Instagram setup "${id}"`);
  return SETUPS[/** @type {InstagramSetupId} */ (id)];
};
