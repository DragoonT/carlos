/**
 * @file carlOS's Instagram package: the pure Graph client, the publish
 * pipeline, the worker (deployed separately to Cloudflare) and Posts' provider
 * over it. The browser imports the provider; the worker imports the client,
 * setups and pipeline. No module here reaches the network on import.
 */

export {
  ACCOUNT_TOTAL_METRICS,
  COMMENT_FIELDS,
  CONVERSATION_FIELDS,
  GRAPH_VERSION,
  MEDIA_FIELDS,
  MEDIA_METRICS,
  MESSAGE_FIELDS,
  createInstagramClient,
} from "./client.js";
export { InstagramError, classifyError, normalizeGraphError } from "./errors.js";
export { buildOAuthState, getAuthorizeUrl, parseOAuthState } from "./oauth.js";
export { createWorkerMediaHost, releaseHosted } from "./lib/media-host.js";
export { publishMedia, validateRequest } from "./publish.js";
export { SETUPS, setupFor, MESSAGES_SCOPE } from "./setups.js";
export { encodeRequest, decodeRequest } from "./lib/wire.js";
export {
  clearWorkerConfig,
  createInstagramProvider,
  instagramProvider,
  saveWorkerConfig,
  workerConfig,
} from "./provider.js";
