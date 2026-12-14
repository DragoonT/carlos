/**
 * The Cloudflare Worker: requests go to `handleInstagramRequest`, and the
 * cron trigger sweeps expired media and keeps stored tokens fresh.
 */

import { handleInstagramRequest, refreshDueAccounts, sweepExpiredMedia } from "./handler.js";

/** @import { WorkerEnv } from "../types.ts" */

export default {
  /** @param {Request} request @param {WorkerEnv} env @param {{ waitUntil(promise: Promise<unknown>): void }} ctx */
  fetch: (request, env, ctx) => handleInstagramRequest(request, env, { waitUntil: (promise) => ctx.waitUntil(promise) }),
  /** @param {unknown} _event @param {WorkerEnv} env @param {{ waitUntil(promise: Promise<unknown>): void }} ctx */
  scheduled: (_event, env, ctx) =>
    ctx.waitUntil(Promise.all([sweepExpiredMedia(env), refreshDueAccounts(env)]).catch(() => undefined)),
};
