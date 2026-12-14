// node-only
import assert from "node:assert/strict";
import test from "node:test";
import {
  PUBLISH_STAGES,
  accountInsightsToDays,
  buildCaption,
  captionIssues,
  insightsToSnapshot,
  matchPublication,
  mediaNodeToPost,
  newComments,
  publishBlockers,
  publishKind,
  stageOf,
  toPublishRequest,
} from "../social/lib/instagram-map.js";
import { PLACEMENTS } from "../social/lib/platforms.js";
import { contentKind } from "../lib/social-metrics.js";

const NOW = "2026-09-25T12:00:00.000Z";

const post = (/** @type {Record<string, unknown>} */ extra = {}) => /** @type {import("../social/types.ts").Post} */ (/** @type {unknown} */ ({
  id: "post_1",
  format: "single",
  placement: "feed",
  assets: ["file:///media/p/slide-1.png"],
  captions: {},
  body: "Five beaches in Rio",
  perSlideCaptions: false,
  slideCaptions: [],
  publications: {},
  postedUrls: {},
  remoteMedia: null,
  ...extra,
}));

const profile = (/** @type {Record<string, unknown>} */ extra = {}) => /** @type {import("../social/types.ts").SocialProfile} */ (/** @type {unknown} */ ({ id: "prof_1", platform: "instagram", handle: "rio", defaultHashtags: [], ...extra }));
const account = { id: "1789", status: "active" };
const tags = (/** @type {number} */ n, /** @type {string} */ prefix = "t") => Array.from({ length: n }, (_, i) => `#${prefix}${i}`).join(" ");

test("the kind follows the asset count, the file type and the placement", () => {
  const video = ["file:///media/p/cut.mp4"];
  assert.equal(publishKind(post()), "image");
  assert.equal(publishKind(post({ placement: "story" })), "story");
  assert.equal(publishKind(post({ format: "carousel", assets: ["a.png"] })), "carousel");
  assert.equal(publishKind(post({ assets: ["a.png", "b.png"] })), "carousel");
  assert.equal(publishKind(post({ assets: video })), "reel");
  assert.equal(publishKind(post({ assets: video, placement: "reel" })), "reel");
  assert.equal(publishKind(post({ assets: ["file:///media/p/cut.MOV"], placement: "story" })), "story");
  assert.equal(publishKind(post({ assets: ["file:///media/p/cut.webm"], placement: "reel" })), "reel");
  assert.deepEqual(PLACEMENTS.map((p) => p.id), ["feed", "reel", "story"]);
});

test("the caption is the Instagram override or the body, with the missing default hashtags on a new line", () => {
  assert.equal(buildCaption(post(), profile()), "Five beaches in Rio");
  assert.equal(buildCaption(post({ captions: { instagram: "  Rio, saved  " } }), profile()), "Rio, saved");
  assert.equal(
    buildCaption(post({ body: "Beaches #Rio #travelgram" }), profile({ defaultHashtags: ["rio", "#travel", "brazil trips", "#"] })),
    "Beaches #Rio #travelgram\n#travel #braziltrips",
  );
  assert.equal(buildCaption(post({ body: "" }), profile({ defaultHashtags: ["rio"] })), "#rio");
});

test("the default hashtags stop where the caption would break a limit", () => {
  const full = buildCaption(post({ body: `Beaches ${tags(29)}` }), profile({ defaultHashtags: ["one", "two"] }));
  assert.equal(full, `Beaches ${tags(29)}\n#one`);
  const long = "x".repeat(2195);
  assert.equal(buildCaption(post({ body: long }), profile({ defaultHashtags: ["rio", "brazil"] })), `${long}\n#rio`);
});

test("a caption over the length, hashtag or mention limit reports each", () => {
  assert.deepEqual(captionIssues("Hello @rio #beach, write to me@example.com"), []);
  assert.deepEqual(captionIssues(tags(30)), []);
  const issues = captionIssues(`${"x".repeat(2200)} ${tags(31)} ${Array.from({ length: 21 }, (_, i) => `@u${i}`).join(" ")}`);
  assert.equal(issues.length, 3);
  assert.match(issues[0], /characters\. Instagram allows 2200\.$/);
  assert.equal(issues[1], "The caption has 31 hashtags. Instagram allows 30.");
  assert.equal(issues[2], "The caption mentions 21 accounts. Instagram allows 20.");
  for (const issue of issues) assert.doesNotMatch(issue, /—/);
});

test("a ready post has no blockers", () => {
  assert.deepEqual(publishBlockers({ post: post(), profile: profile(), account, quota: { used: 3, total: 100 } }), []);
  assert.deepEqual(publishBlockers({ post: post({ assets: [], remoteMedia: { id: "m" } }), profile: profile(), account }), []);
});

test("each thing that stops a publish is named", () => {
  assert.deepEqual(publishBlockers({ post: post(), profile: profile({ platform: "x" }), account }), ["This profile is not an Instagram account."]);
  assert.deepEqual(publishBlockers({ post: post(), profile: profile(), account: null }), ["Connect the Instagram account first."]);
  assert.deepEqual(
    publishBlockers({ post: post(), profile: profile(), account: { id: "1", status: "expired" } }),
    ["The Instagram connection expired. Reconnect the account."],
  );
  assert.deepEqual(publishBlockers({ post: post({ assets: [] }), profile: profile(), account }), ["Add an image or a video to the post."]);
  assert.deepEqual(
    publishBlockers({ post: post({ placement: "story", assets: ["a.png", "b.png"] }), profile: profile(), account }),
    ["A story takes one image or one video, not a carousel."],
  );
  assert.deepEqual(
    publishBlockers({ post: post({ format: "carousel", assets: ["a.png"] }), profile: profile(), account }),
    ["A carousel takes 2 to 10 items. This one has 1."],
  );
  assert.deepEqual(
    publishBlockers({ post: post({ assets: Array.from({ length: 11 }, (_, i) => `${i}.png`) }), profile: profile(), account }),
    ["A carousel takes 2 to 10 items. This one has 11."],
  );
  assert.deepEqual(
    publishBlockers({ post: post({ body: tags(31) }), profile: profile(), account }),
    ["The caption has 31 hashtags. Instagram allows 30."],
  );
  assert.deepEqual(publishBlockers({ post: post({ placement: "story", body: tags(31) }), profile: profile(), account }), []);
  assert.deepEqual(
    publishBlockers({ post: post(), profile: profile(), account, quota: { used: 100, total: 100 } }),
    ["The account used its 100 posts for the last 24 hours. Try again later."],
  );
});

test("the publish request carries the kind, the caption, the slide captions as alt text and the options", () => {
  const blob = new Blob(["x"], { type: "image/png" });
  const items = [{ blob, mime: "image/png" }, { blob, mime: "image/png", alt: "Given" }, { blob, mime: "image/png" }];
  const carousel = toPublishRequest({
    post: post({ format: "carousel", assets: ["a.png", "b.png", "c.png"], perSlideCaptions: true, slideCaptions: ["Copacabana", "Ipanema"] }),
    profile: profile({ defaultHashtags: ["rio"] }),
    account,
    items,
  });
  assert.deepEqual(carousel, {
    accountId: "1789",
    kind: "carousel",
    items: [{ blob, mime: "image/png", alt: "Copacabana" }, { blob, mime: "image/png", alt: "Given" }, { blob, mime: "image/png" }],
    caption: "Five beaches in Rio\n#rio",
    options: {},
  });
  assert.equal(toPublishRequest({ post: post(), profile: profile(), account, items: [items[0]] }).items[0].alt, undefined);

  const cover = { blob, mime: "image/jpeg" };
  const reel = toPublishRequest({ post: post({ assets: ["cut.mp4"], placement: "reel" }), profile: profile(), account, items: [{ blob, mime: "video/mp4" }], cover });
  assert.equal(reel.kind, "reel");
  assert.deepEqual(reel.options, { cover, shareToFeed: false });
  const feedVideo = toPublishRequest({ post: post({ assets: ["cut.mp4"] }), profile: profile(), account, items: [{ blob, mime: "video/mp4" }] });
  assert.deepEqual(feedVideo.options, { shareToFeed: true });

  const story = toPublishRequest({ post: post({ placement: "story" }), profile: profile({ defaultHashtags: ["rio"] }), account, items: [items[0]] });
  assert.equal(story.kind, "story");
  assert.equal(story.caption, "");
  assert.deepEqual(story.options, {});
});

test("every publish step lands on a stage the editor draws", () => {
  assert.deepEqual(PUBLISH_STAGES.map((s) => s.id), ["hosting", "container", "processing", "publishing"]);
  const steps = {
    converting: "hosting",
    hosting: "hosting",
    "creating-children": "container",
    "waiting-children": "container",
    "creating-container": "container",
    "waiting-container": "processing",
    publishing: "publishing",
    "fetching-permalink": "publishing",
    releasing: "publishing",
    done: "done",
  };
  for (const [step, stage] of Object.entries(steps)) assert.equal(stageOf(step), stage, step);
});

test("a synced media node becomes a posted post with its publication and remote media", () => {
  const node = {
    id: "1801",
    caption: "\n  Sunset at Arpoador, the best in Rio  \nMore below #rio",
    media_type: "VIDEO",
    media_product_type: "REELS",
    media_url: "https://cdninstagram.com/v.mp4",
    thumbnail_url: "https://cdninstagram.com/t.jpg",
    permalink: "https://www.instagram.com/reel/Cx12_ab/",
    timestamp: "2026-09-20T18:30:00+0000",
  };
  const fields = mediaNodeToPost(node, profile(), NOW);
  assert.deepEqual(fields, {
    title: "Sunset at Arpoador, the best in Rio",
    body: node.caption,
    status: "posted",
    postedAt: "2026-09-20T18:30:00.000Z",
    format: "single",
    placement: "reel",
    profileIds: ["prof_1"],
    assets: [],
    remoteMedia: {
      id: "1801",
      mediaType: "VIDEO",
      thumbnailUrl: "https://cdninstagram.com/t.jpg",
      permalink: node.permalink,
      mediaUrl: "https://cdninstagram.com/v.mp4",
      fetchedAt: NOW,
    },
    postedUrls: { prof_1: node.permalink },
    publications: { prof_1: { mediaId: "1801", permalink: node.permalink, publishedAt: "2026-09-20T18:30:00.000Z", kind: "reel" } },
    tags: ["instagram-sync"],
  });
  assert.equal(contentKind(post({ ...fields, assets: [] })), "video");

  const album = mediaNodeToPost(
    { id: "1802", media_type: "CAROUSEL_ALBUM", media_url: "https://cdninstagram.com/a.jpg", permalink: "https://www.instagram.com/p/Ab1/", timestamp: "2026-09-21T09:00:00+0000" },
    profile(),
    NOW,
  );
  assert.equal(album.title, "Instagram 2026-09-21");
  assert.equal(album.format, "carousel");
  assert.equal(album.placement, "feed");
  assert.equal(album.remoteMedia?.thumbnailUrl, "https://cdninstagram.com/a.jpg");
  assert.equal(album.publications?.prof_1.kind, "carousel");
  assert.equal(contentKind(post({ ...album })), "carousel");

  const story = mediaNodeToPost(
    { id: "1803", caption: "x".repeat(120), media_type: "IMAGE", media_product_type: "STORY", permalink: "https://www.instagram.com/stories/rio/1803/", timestamp: "2026-09-22T09:00:00+0000" },
    profile(),
    NOW,
  );
  assert.equal(story.title, "x".repeat(80));
  assert.equal(story.placement, "story");
  assert.equal(story.remoteMedia?.thumbnailUrl, "");
  assert.equal("mediaUrl" in (story.remoteMedia || {}), false);
  assert.equal(contentKind(post({ ...story, assets: [] })), "image");

  const bare = mediaNodeToPost(
    { id: "1804", media_type: "CAROUSEL_ALBUM", children: { data: [{ media_url: "https://cdninstagram.com/v.mp4", thumbnail_url: "https://cdninstagram.com/c.jpg" }] } },
    profile(),
    NOW,
  );
  assert.equal(bare.postedAt, NOW);
  assert.equal(bare.title, "Instagram 2026-09-25");
  assert.equal(bare.remoteMedia?.thumbnailUrl, "https://cdninstagram.com/c.jpg");
  assert.equal(bare.remoteMedia?.permalink, "");
  assert.deepEqual(bare.postedUrls, {});
  assert.deepEqual(bare.publications, { prof_1: { mediaId: "1804", publishedAt: NOW, kind: "carousel" } });
});

test("a node matches its post by media id first, then by the permalink among the posted URLs", () => {
  const byId = post({ id: "a", publications: { prof_1: { mediaId: "1801" } } });
  const byUrl = post({ id: "b", postedUrls: { prof_1: "https://instagram.com/p/Cx12_ab?igsh=abc" } });
  const other = post({ id: "c", postedUrls: { prof_2: "" } });
  const posts = [other, byUrl, byId];
  assert.equal(matchPublication(posts, { id: "1801", permalink: "https://www.instagram.com/reel/Cx12_ab/" }), byId);
  assert.equal(matchPublication(posts, { id: "9999", permalink: "https://www.instagram.com/reel/Cx12_ab/" }), byUrl);
  assert.equal(matchPublication(posts, { id: "9999", permalink: "https://www.instagram.com/p/Cx12_AB/" }), null);
  assert.equal(matchPublication(posts, { id: "9999" }), null);
  assert.equal(matchPublication([], { id: "1801", permalink: "x" }), null);
});

test("media insights become a snapshot tagged instagram", () => {
  assert.deepEqual(
    insightsToSnapshot({ views: 1200, likes: 80, comments: 4, saved: 9, shares: 3, reach: 950, total_interactions: 96 }, NOW),
    { at: NOW, views: 1200, likes: 80, comments: 4, saves: 9, shares: 3, follows: 0, reach: 950, interactions: 96, source: "instagram" },
  );
  assert.deepEqual(
    insightsToSnapshot({ views: 40, follows: 2 }, NOW),
    { at: NOW, views: 40, likes: 0, comments: 0, saves: 0, shares: 0, follows: 2, source: "instagram" },
  );
});

test("account insight rows key by day, and a follower row merges into its day", () => {
  assert.deepEqual(
    accountInsightsToDays([
      { day: "2026-09-23", reach: 500, views: 900, accounts_engaged: 40 },
      { day: "2026-09-24T07:00:00+0000", reach: "610" },
      { day: "2026-09-23", follower_count: 1204 },
    ]),
    {
      "2026-09-23": { reach: 500, views: 900, accountsEngaged: 40, followers: 1204 },
      "2026-09-24": { reach: 610, views: 0, accountsEngaged: 0 },
    },
  );
  assert.deepEqual(accountInsightsToDays([]), {});
});

test("new comments are the ones and the replies after the last visit, every one on a first visit", () => {
  const reply = { id: "r1", timestamp: "2026-09-25T10:00:00+0000" };
  const oldReply = { id: "r0", timestamp: "2026-09-20T10:00:00+0000" };
  const list = [
    { id: "c1", timestamp: "2026-09-21T10:00:00+0000", replies: { data: [oldReply, reply] } },
    { id: "c2", timestamp: "2026-09-24T10:00:00+0000", replies: { data: [] } },
    { id: "c3", timestamp: "2026-09-19T10:00:00+0000" },
  ];
  assert.deepEqual(newComments(list, "2026-09-22T00:00:00.000Z").map((c) => c.id), ["r1", "c2"]);
  assert.deepEqual(newComments(list, "").map((c) => c.id), ["c1", "r0", "r1", "c2", "c3"]);
  assert.deepEqual(newComments(list, null).length, 5);
  assert.deepEqual(newComments([{ id: "c", timestamp: "2026-09-25T00:00:00Z", replies: { data: [reply] } }], "2026-09-25T12:00:00Z"), []);
  assert.deepEqual(newComments([{ id: "c" }], "2026-09-25T12:00:00Z"), []);
});
