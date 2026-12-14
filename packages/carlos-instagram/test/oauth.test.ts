// node-only
/**
 * @file OAuth: the authorize URL the worker sends the phone to, and the state
 * nonce it splits back on the callback.
 */

import { done, eq, ok } from "./support.js";
import { buildOAuthState, getAuthorizeUrl, parseOAuthState } from "../oauth.js";
import { SETUPS } from "../setups.js";

const main = () => {
  const url = new URL(getAuthorizeUrl({ clientId: "123", redirectUri: "https://worker.test/oauth/callback", state: "instagram:n1" }));
  eq("the authorize URL is Instagram's", `${url.origin}${url.pathname}`, SETUPS.instagram.authorizeUrl);
  eq("it carries the app", url.searchParams.get("client_id") ?? "", "123");
  eq("it carries the worker callback", url.searchParams.get("redirect_uri") ?? "", "https://worker.test/oauth/callback");
  eq("it asks for a code", url.searchParams.get("response_type") ?? "", "code");
  eq("it carries the setup's scopes", url.searchParams.get("scope") ?? "", SETUPS.instagram.scopes.join(","));
  eq("it carries the state", url.searchParams.get("state") ?? "", "instagram:n1");

  const state = buildOAuthState("instagram");
  const parsed = parseOAuthState(state);
  ok("a built state names its context", parsed?.context === "instagram");
  ok("and carries a nonce", Boolean(parsed?.nonce));
  eq("a state with no colon is null", String(parseOAuthState("nope")), "null");
  done();
};

main();
