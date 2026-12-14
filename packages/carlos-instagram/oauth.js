/**
 * Instagram Login's authorize URL and the state nonce. The worker starts the
 * login and receives Meta's callback, so the phone never takes part in the
 * redirect; `getAuthorizeUrl` is what the worker answers `/oauth/start` with.
 */

import { SETUPS } from "./setups.js";

/** @import { InstagramSetup } from "./types.ts" */

/**
 * The URL that starts an Instagram login: the app, where to come back, the
 * scopes and the state, plus the setup's own extra parameters.
 * @param {{ setup?: InstagramSetup, clientId: string, redirectUri: string, scopes?: readonly string[], state?: string }} options
 * @returns {string}
 */
export const getAuthorizeUrl = ({ setup = SETUPS.instagram, clientId, redirectUri, scopes = setup.scopes, state }) => {
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: scopes.join(setup.scopeSeparator),
  });
  if (state) params.set("state", state);
  for (const [key, value] of Object.entries(setup.extraAuthorizeParams)) if (!params.has(key)) params.set(key, value);
  return `${setup.authorizeUrl}?${params}`;
};

/**
 * A fresh state for a login: `<context>:<nonce>`. The worker keeps the nonce
 * in KV, so this is only the value that comes back on the callback.
 * @param {string} context
 * @returns {string}
 */
export const buildOAuthState = (context) => `${context}:${crypto.randomUUID()}`;

/**
 * Split a state back into its context and nonce; `null` when it is not one.
 * @param {string | null | undefined} state
 * @returns {{ context: string, nonce: string } | null}
 */
export const parseOAuthState = (state) => {
  if (!state) return null;
  const at = state.indexOf(":");
  if (at <= 0 || at === state.length - 1) return null;
  return { context: state.slice(0, at), nonce: state.slice(at + 1) };
};
