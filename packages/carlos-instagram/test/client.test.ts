// node-only
/**
 * @file The Graph client: the host and version, the token in the query or the
 * POST form, paging, and an error body normalized to `InstagramError`.
 */

import { done, eq, eqn, ok } from "./support.js";
import { createInstagramClient, GRAPH_VERSION, MEDIA_FIELDS } from "../client.js";
import { InstagramError } from "../errors.js";
import { SETUPS } from "../setups.js";
import { jsonResponse, recordingFetch } from "./support.js";

/** @param {Array<Response | Error>} answers @param {Record<string, unknown>} [options] */
const clientWith = (answers, options = {}) => {
  const { fetch, calls } = recordingFetch(answers);
  return { client: createInstagramClient({ token: "tok", fetch, ...options }), calls };
};

/** @param {{ url: string }} call */
const query = (call) => new URL(call.url).searchParams;

/** @param {{ init: RequestInit | undefined }} call */
const form = (call) => new URLSearchParams(String(call.init?.body ?? ""));

const main = async () => {
  {
    const { client, calls } = clientWith([jsonResponse({ id: "1", user_id: "17841", username: "alan" })]);
    const me = await client.me();
    eq("the account is read from /me", me.username, "alan");
    const url = new URL(calls[0].url);
    eq("GET goes to the versioned Graph host", `${url.origin}${url.pathname}`, `https://graph.instagram.com/${GRAPH_VERSION}/me`);
    eq("the Graph version is v23.0", GRAPH_VERSION, "v23.0");
    eq("the token rides in the query", query(calls[0]).get("access_token") ?? "", "tok");
    eq("the setup's fields are asked for", query(calls[0]).get("fields") ?? "", SETUPS.instagram.meFields);
    eq("GET has no body", String(calls[0].init?.body), "undefined");
  }

  {
    const { client, calls } = clientWith([jsonResponse({ id: "c1" })], { userId: "17841" });
    const created = await client.createContainer(null, { image_url: "https://m/x.jpg", caption: "hi", is_carousel_item: true });
    eq("a container answers its id", created.id, "c1");
    eq("it posts to the bound account", calls[0].url, `https://graph.instagram.com/${GRAPH_VERSION}/17841/media`);
    eq("POST is used", calls[0].init?.method ?? "", "POST");
    eq("the form carries the token", form(calls[0]).get("access_token") ?? "", "tok");
    eq("the form carries the image", form(calls[0]).get("image_url") ?? "", "https://m/x.jpg");
    eq("the boolean is stringified", form(calls[0]).get("is_carousel_item") ?? "", "true");
  }

  {
    const { client, calls } = clientWith([jsonResponse({ id: "p" })], { userId: "17841" });
    await client.createContainer("999", { media_type: "CAROUSEL", children: ["a", "b", "c"] });
    ok("an explicit account wins", calls[0].url.includes("/999/media"));
    eq("children are comma-joined", form(calls[0]).get("children") ?? "", "a,b,c");
  }

  {
    const { client, calls } = clientWith([jsonResponse({ success: true })]);
    const answer = await client.deleteComment("cm1");
    eq("DELETE answers as Graph does", String(answer.success), "true");
    eq("DELETE uses the method", calls[0].init?.method ?? "", "DELETE");
    eq("DELETE keeps the token in the query", query(calls[0]).get("access_token") ?? "", "tok");
  }

  {
    const { client } = clientWith([
      jsonResponse({ error: { message: "Invalid OAuth access token", type: "OAuthException", code: 190, fbtrace_id: "tr" } }, 400),
    ]);
    let caught = null;
    try {
      await client.me();
    } catch (error) {
      caught = error;
    }
    ok("an error body throws an InstagramError", caught instanceof InstagramError);
    if (caught instanceof InstagramError) {
      eqn("its code is kept", caught.code ?? 0, 190);
      eq("its kind is auth", caught.kind, "auth");
      eq("its trace is kept", caught.fbtraceId ?? "", "tr");
      eqn("its status is kept", caught.status ?? 0, 400);
    }
  }

  {
    const { client } = clientWith([new Response("not json", { status: 502 })]);
    let caught = null;
    try {
      await client.me();
    } catch (error) {
      caught = error;
    }
    ok("a non-JSON failure still throws InstagramError", caught instanceof InstagramError);
    if (caught instanceof InstagramError) {
      eqn("the status is read", caught.status ?? 0, 502);
      eq("HTTP 5xx is transient", caught.kind, "transient");
      eq("and retryable", String(caught.retryable), "true");
    }
  }

  {
    const { client, calls } = clientWith([
      jsonResponse({ data: [{ id: "m1" }], paging: { cursors: { after: "A" }, next: "https://next" } }),
    ]);
    const page = await client.media({ limit: 10 });
    eq("media keeps the cursor", page.data[0]?.id ?? "", "m1");
    eq("media answers the next cursor", page.after ?? "", "A");
    eq("media asks for the default fields", query(calls[0]).get("fields") ?? "", MEDIA_FIELDS);
    eq("media sends the limit", query(calls[0]).get("limit") ?? "", "10");
  }

  {
    const { client, calls } = clientWith([
      jsonResponse({ data: [{ id: "m1" }, { id: "m2" }], paging: { cursors: { after: "A" }, next: "https://n1" } }),
      jsonResponse({ data: [{ id: "m3" }], paging: { cursors: { after: "B" }, next: "https://n2" } }),
      jsonResponse({ data: [{ id: "m4" }], paging: { cursors: { before: "B", after: "C" } } }),
    ]);
    /** @type {string[][]} */
    const pages = [];
    for await (const page of client.mediaPages({ limit: 2 })) pages.push(page.map((item) => item.id));
    eq("mediaPages follows each cursor", JSON.stringify(pages), JSON.stringify([["m1", "m2"], ["m3"], ["m4"]]));
    eqn("one request per page", calls.length, 3);
    eq("the second page asks with the first cursor", query(calls[1]).get("after") ?? "", "A");
  }

  {
    const { client } = clientWith([jsonResponse({ data: [{ name: "reach", total_value: { value: 12 } }] })]);
    const rows = await client.accountInsights(null, { since: "2026-09-24", until: "2026-09-25" });
    eq("insights answer one day of totals", JSON.stringify(rows), JSON.stringify([{ day: "2026-09-24", reach: 12 }]));
  }

  done();
};

await main();
