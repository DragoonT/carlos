// node-only
/**
 * @file The publish pipeline over fakes: validation, the JPEG conversion, the
 * hosted URLs, the carousel's children, the reel's options, the poll and
 * retry, and what a failure does with the uploads it made.
 */

import { done, eq, eqn, ok } from "./support.js";
import { InstagramError, classifyError } from "../errors.js";
import { containerParams, hostItems, hostedKeysOf, publishMedia, validateRequest } from "../publish.js";
import { createInstagramClient } from "../client.js";

const ACCOUNT = "17841400000000001";
const instant = { pollIntervalMs: 1, sleep: async () => {} };

const png = (text = "png") => new Blob([text], { type: "image/png" });
const jpeg = (text = "jpeg") => new Blob([text], { type: "image/jpeg" });
const mp4 = (text = "mp4") => new Blob([text], { type: "video/mp4" });

/** @param {{ publish?: Array<{ id: string } | Error>, permalink?: string | Error }} [options] */
const fakeClient = ({ publish = [], permalink } = {}) => {
  /** @type {Array<[string, ...unknown[]]>} */
  const calls = [];
  let next = 0;
  const client = {
    async createContainer(igUserId, params) {
      calls.push(["createContainer", igUserId, params]);
      next += 1;
      return { id: `c${next}` };
    },
    async waitForContainer(id) {
      calls.push(["waitForContainer", id]);
      return { id, statusCode: "FINISHED" };
    },
    async publishContainer(igUserId, creationId) {
      calls.push(["publishContainer", igUserId, creationId]);
      const answer = publish.shift();
      if (answer instanceof Error) throw answer;
      return answer ?? { id: "m1" };
    },
    async permalink(mediaId) {
      calls.push(["permalink", mediaId]);
      if (permalink instanceof Error) throw permalink;
      return permalink ?? `https://www.instagram.com/p/${mediaId}/`;
    },
  };
  return { client, calls, containers: () => calls.filter(([name]) => name === "createContainer").map(([, , params]) => params) };
};

/** @param {{ failOn?: number }} [options] */
const fakeHost = ({ failOn } = {}) => {
  const uploads = [];
  const released = [];
  const host = {
    async host(blob, meta) {
      if (failOn === uploads.length + 1) throw new InstagramError("The bucket is full", { status: 503 });
      const key = `${meta.accountId}/${uploads.length + 1}`;
      uploads.push({ blob, meta, key });
      return {
        url: `https://media.test/media/${key}`,
        key,
        expiresAt: "2026-09-27T00:00:00.000Z",
        release: async () => {
          released.push(key);
        },
      };
    },
  };
  return { host, uploads, released };
};

const recordingJpeg = () => {
  const converted = [];
  const toJpeg = async (blob, options) => {
    converted.push({ blob, options });
    return new Blob([`jpeg-of-${blob.size}`], { type: "image/jpeg" });
  };
  return { toJpeg, converted };
};

const main = async () => {
  eq("a bad kind is refused", validateRequest({ kind: "video", items: [{ url: "https://x/y" }] }) ?? "", 'Instagram does not publish "video": use image, carousel, reel or story.');
  eq("an empty publish is refused", validateRequest({ kind: "image", items: [] }) ?? "", "Add the media to publish.");
  eq("a one-item carousel is refused", validateRequest({ kind: "carousel", items: [{ url: "https://x/y.jpg" }] }) ?? "", "A carousel takes 2 to 10 items; this one has 1.");
  eq("more than 2200 characters is refused", validateRequest({ kind: "image", items: [{ url: "https://x/y.jpg" }], caption: "x".repeat(2201) })?.includes("2200") ?? false, true);
  eq("an http url is refused", validateRequest({ kind: "image", items: [{ url: "http://x/y.jpg" }] }) ?? "", "Item 1 is not at an https: address, and Instagram only fetches media over HTTPS.");
  eq("a good image passes", String(validateRequest({ kind: "image", items: [{ blob: jpeg() }] })), "null");

  {
    const { client, calls, containers } = fakeClient();
    const { host, uploads, released } = fakeHost();
    const { toJpeg, converted } = recordingJpeg();
    /** @type {string[]} */
    const steps = [];
    const result = await publishMedia(
      client,
      host,
      { accountId: ACCOUNT, kind: "image", items: [{ blob: png(), alt: "A red square" }], caption: "Hello #lightstart" },
      { ...instant, toJpeg, onProgress: (progress) => steps.push(progress.step) },
    );
    eqn("the PNG is converted once", converted.length, 1);
    eq("the upload is JPEG", uploads[0]?.meta.mime ?? "", "image/jpeg");
    eq("the item name becomes .jpg", uploads[0]?.meta.name ?? "", "image-1.jpg");
    eq("the container has the hosted url and the alt text", JSON.stringify(containers()), JSON.stringify([
      { image_url: `https://media.test/media/${ACCOUNT}/1`, caption: "Hello #lightstart", alt_text: "A red square" },
    ]));
    eq("the calls go create, wait, publish, permalink", JSON.stringify(calls.map(([name]) => name)), JSON.stringify(["createContainer", "waitForContainer", "publishContainer", "permalink"]));
    eq("the result carries the media id", result.mediaId, "m1");
    eq("the upload is released", JSON.stringify(released), JSON.stringify([`${ACCOUNT}/1`]));
    eq("the steps are reported in order", JSON.stringify(steps), JSON.stringify(["converting", "hosting", "creating-container", "waiting-container", "publishing", "fetching-permalink", "releasing", "done"]));
  }

  {
    const { client, calls, containers } = fakeClient();
    const result = await publishMedia(client, null, {
      accountId: ACCOUNT,
      kind: "carousel",
      caption: "Two slides",
      items: [
        { url: "https://cdn.test/one.jpg", mime: "image/jpeg" },
        { url: "https://cdn.test/two.mp4", mime: "video/mp4" },
      ],
    }, instant);
    eq("the carousel children are made first", JSON.stringify(containers().slice(0, 2)), JSON.stringify([
      { image_url: "https://cdn.test/one.jpg", is_carousel_item: true },
      { video_url: "https://cdn.test/two.mp4", media_type: "VIDEO", is_carousel_item: true },
    ]));
    eq("the parent names them", JSON.stringify(containers()[2]), JSON.stringify({ media_type: "CAROUSEL", children: ["c1", "c2"], caption: "Two slides" }));
    eq("each child is waited on", JSON.stringify(calls.slice(0, 5).map(([name, id]) => (name === "waitForContainer" ? `wait ${id}` : name))), JSON.stringify(["createContainer", "wait c1", "createContainer", "wait c2", "createContainer"]));
    eq("the media id is the published one", result.mediaId, "m1");
  }

  {
    const { client, containers } = fakeClient();
    const { host, uploads } = fakeHost();
    const { toJpeg, converted } = recordingJpeg();
    await publishMedia(client, host, {
      accountId: ACCOUNT,
      kind: "reel",
      caption: "Reel",
      items: [{ blob: mp4(), thumbOffset: 1500 }],
      options: { cover: { blob: png("cover"), mime: "image/png" }, isAiGenerated: true },
    }, { ...instant, toJpeg });
    eqn("only the cover converts to JPEG", converted.length, 1);
    eq("the video uploads first and the cover second", JSON.stringify(uploads.map((upload) => upload.meta.mime)), JSON.stringify(["video/mp4", "image/jpeg"]));
    eq("the reel carries its options", JSON.stringify(containers()[0]), JSON.stringify({
      media_type: "REELS",
      video_url: `https://media.test/media/${ACCOUNT}/1`,
      caption: "Reel",
      share_to_feed: true,
      cover_url: `https://media.test/media/${ACCOUNT}/2`,
      thumb_offset: 1500,
      is_ai_generated: true,
    }));
  }

  {
    const { client } = fakeClient();
    const notReady = () => new InstagramError("Media is not ready", { code: 9007, subcode: 2207027 });
    const retrying = fakeClient({ publish: [notReady(), notReady(), { id: "m2" }] });
    const slept = [];
    const result = await publishMedia(retrying.client, null, { accountId: ACCOUNT, kind: "image", items: [{ url: "https://cdn.test/a.jpg" }] }, {
      pollIntervalMs: 5000,
      sleep: async (ms) => void slept.push(ms),
    });
    eq("a not-ready publish retries until it lands", result.mediaId, "m2");
    eq("it waits five seconds between tries", JSON.stringify(slept), JSON.stringify([5000, 5000]));
    void client;
  }

  {
    const { client } = fakeClient({ permalink: new Error("no permalink") });
    const result = await publishMedia(client, null, { accountId: ACCOUNT, kind: "image", items: [{ url: "https://cdn.test/a.jpg" }] }, instant);
    eq("a missing permalink is not a failure", String(result.permalink), "");
  }

  {
    const { client } = fakeClient({ publish: [new InstagramError("The aspect ratio is not supported.", { code: 36003, subcode: 2207009 })] });
    const { host, released, uploads } = fakeHost();
    let caught = null;
    try {
      await publishMedia(client, host, { accountId: ACCOUNT, kind: "image", items: [{ blob: jpeg() }] }, instant);
    } catch (error) {
      caught = error;
    }
    ok("a final failure is thrown", caught instanceof InstagramError);
    eqn("the upload was made", uploads.length, 1);
    eq("a final failure releases the upload", JSON.stringify(released), JSON.stringify([`${ACCOUNT}/1`]));
    eq("and carries no hosted keys", JSON.stringify(hostedKeysOf(caught)), "[]");
  }

  {
    const { client } = fakeClient({ publish: [new InstagramError("An unexpected error has occurred.", { code: 1 })] });
    const { host, released, uploads } = fakeHost();
    let caught = null;
    try {
      await publishMedia(client, host, { accountId: ACCOUNT, kind: "image", items: [{ blob: jpeg() }] }, instant);
    } catch (error) {
      caught = error;
    }
    eq("a retryable failure keeps its upload", JSON.stringify(released), "[]");
    eq("and names the key on the error", JSON.stringify(hostedKeysOf(caught)), JSON.stringify([`${ACCOUNT}/1`]));
    eq("there was one upload", String(uploads.length), "1");
  }

  {
    const { host, released } = fakeHost({ failOn: 2 });
    let caught = null;
    try {
      await hostItems({ accountId: ACCOUNT, kind: "carousel", items: [{ blob: jpeg("a") }, { blob: jpeg("b") }] }, host);
    } catch (error) {
      caught = error;
    }
    ok("a failed hosting throws", caught instanceof InstagramError);
    eq("the first upload is released when the second fails", JSON.stringify(released), JSON.stringify([`${ACCOUNT}/1`]));
  }

  {
    const params = containerParams("story", { url: "https://cdn.test/s.jpg", mime: "image/jpeg" }, { caption: "not sent" });
    eq("a story carries no caption", JSON.stringify(params), JSON.stringify({ media_type: "STORIES", image_url: "https://cdn.test/s.jpg" }));
  }

  {
    const fetch = async (url) => {
      const { pathname, searchParams } = new URL(url);
      const reply = (data) => ({ ok: true, status: 200, json: async () => data });
      if (pathname.endsWith("/media") ) return reply({ id: "c1" });
      if (pathname.endsWith("/media_publish")) return reply({ id: "m7" });
      if (searchParams.get("fields") === "status_code,status") return reply({ status_code: "FINISHED" });
      return reply({ permalink: "https://www.instagram.com/p/m7/" });
    };
    const client = createInstagramClient({ token: "tok", fetch: /** @type {import("../types.ts").FetchLike} */ (fetch), userId: ACCOUNT });
    const result = await publishMedia(client, null, { accountId: ACCOUNT, kind: "image", items: [{ url: "https://cdn.test/a.jpg" }] }, instant);
    eq("the real client publishes through the pipeline", result.mediaId, "m7");
  }

  eq("classify keeps a subcode's kind", classifyError({ subcode: 2207009 }).kind, "aspect-ratio");

  done();
};

await main();
