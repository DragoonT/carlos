/**
 * When a long-lived Instagram token is refreshed and when it counts as
 * expired. Graph refreshes a token that is older than a day and still valid,
 * for another sixty days, so an account is refreshed once it is past a day
 * old and inside the last thirty days of its life.
 */

/** @import { InstagramAccount } from "../types.ts" */

export const DAY_MS = 86_400_000;

/** What a long-lived token lasts, in seconds, when the answer carries no `expires_in`. */
export const DEFAULT_EXPIRES_IN = 60 * 86_400;

/** A token refreshed more recently than this is left alone (Graph refuses it). */
export const REFRESH_MIN_AGE_MS = DAY_MS;

/** A token with less life than this left is refreshed. */
export const REFRESH_WINDOW_MS = 30 * DAY_MS;

/** @param {string | null | undefined} iso @returns {number} */
const timeOf = (iso) => (iso ? Date.parse(iso) : Number.NaN);

/**
 * Whether the account's token is past its expiry. An account whose expiry is
 * unknown is not.
 * @param {Pick<InstagramAccount, "expiresAt">} account
 * @param {number} [now]
 * @returns {boolean}
 */
export const isExpired = (account, now = Date.now()) => {
  const expires = timeOf(account.expiresAt);
  return Number.isFinite(expires) && expires <= now;
};

/**
 * Whether the account's token is due a refresh: the account is active, the
 * token is still valid, it was refreshed (or connected) more than a day ago,
 * and it has under thirty days left. A token whose expiry is unknown is due
 * once it is a day old, since the refresh answers the expiry.
 * @param {Pick<InstagramAccount, "status" | "expiresAt" | "refreshedAt" | "connectedAt">} account
 * @param {number} [now]
 * @returns {boolean}
 */
export const shouldRefresh = (account, now = Date.now()) => {
  if (account.status !== "active" || isExpired(account, now)) return false;
  const refreshed = timeOf(account.refreshedAt ?? account.connectedAt);
  if (!Number.isFinite(refreshed) || now - refreshed <= REFRESH_MIN_AGE_MS) return false;
  const expires = timeOf(account.expiresAt);
  return !Number.isFinite(expires) || expires - now < REFRESH_WINDOW_MS;
};

/**
 * The ISO expiry of a token issued at `now` that lives `expiresIn` seconds,
 * sixty days when the token answer carried no usable `expires_in`.
 * @param {number | string | null | undefined} expiresIn
 * @param {number} [now]
 * @returns {string}
 */
export const expiryFrom = (expiresIn, now = Date.now()) => {
  const seconds = Number(expiresIn);
  return new Date(now + (Number.isFinite(seconds) && seconds > 0 ? seconds : DEFAULT_EXPIRES_IN) * 1000).toISOString();
};
