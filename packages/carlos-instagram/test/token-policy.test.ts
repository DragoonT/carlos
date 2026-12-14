// node-only
/**
 * @file When a long-lived token is refreshed and when it counts as expired:
 * the day-old minimum, the thirty-day window, and the sixty-day default.
 */

import { done, eq, ok } from "./support.js";
import { DAY_MS, DEFAULT_EXPIRES_IN, expiryFrom, isExpired, shouldRefresh } from "../lib/token-policy.js";

const NOW = Date.parse("2026-09-25T18:30:00.000Z");
const iso = (ms: number) => new Date(NOW + ms).toISOString();

const main = () => {
  const fresh = { status: "active", connectedAt: iso(0), refreshedAt: iso(0), expiresAt: iso(60 * DAY_MS) };
  eq("a fresh token is not refreshed", String(shouldRefresh(fresh, NOW)), "false");
  eq("a token with two days of life left is refreshed", String(shouldRefresh({ ...fresh, refreshedAt: iso(-2 * DAY_MS), expiresAt: iso(2 * DAY_MS) }, NOW)), "true");
  eq("a token refreshed under a day ago is left alone", String(shouldRefresh({ ...fresh, refreshedAt: iso(-DAY_MS / 2), expiresAt: iso(DAY_MS) }, NOW)), "false");
  eq("an expired token is not refreshed, it is expired", String(shouldRefresh({ ...fresh, expiresAt: iso(-1) }, NOW)), "false");
  eq("a token past its expiry is expired", String(isExpired({ expiresAt: iso(-1) }, NOW)), "true");
  eq("a token with no expiry is not expired", String(isExpired({ expiresAt: null }, NOW)), "false");
  ok("a token with no expiry is due once a day old", shouldRefresh({ status: "active", connectedAt: iso(-2 * DAY_MS), refreshedAt: iso(-2 * DAY_MS), expiresAt: null }, NOW));
  eq("no expires_in means sixty days", expiryFrom(undefined, NOW), iso(DEFAULT_EXPIRES_IN * 1000));
  eq("a finite expires_in is used", expiryFrom(3600, NOW), iso(3600 * 1000));
  done();
};

main();
