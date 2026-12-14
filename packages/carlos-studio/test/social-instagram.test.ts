// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles, history } from "../host/index.js";
import { registerAdapter } from "@lightstart/light/controller";
import { memoryStorage } from "@lightstart/light/controller/storage";
import social from "../social/controllers/social.js";
import { setInstagramLoader } from "../social/lib/instagram.js";
import { readAccountInsights } from "../social/lib/insights-store.js";
import { MemoryFilesBackend } from "../host/memory.js";

/** @import { InstagramApi } from "../social/types.ts" */
/** @import { InstagramAccount, Post, SocialProfile } from "../social/types.ts" */
/** @import { QueueJob } from "../social/types.ts" */

const ROOT = "social";
const ASSET = "file:///media/demo/assets/photo.png";

const account = /** @type {InstagramAccount} */ (/** @type {unknown} */ ({
  id: "ig1",
  username: "rio.tour",
  name: "Rio Tour",
  status: "active",
  scopes: ["instagram_business_manage_messages"],
  connectedAt: "2026-11-01T00:00:00.000Z",
  expiresAt: null,
}));

const main = async (): Promise<void> => {
  registerAdapter("local", memoryStorage);
  const backend = new MemoryFilesBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Social Instagram test", folders: [ROOT], tools: { studio: { root: ROOT } } };
  history.clear();
  backend.entries.set(`${ROOT}/media/demo/assets/photo.png`, new Blob(["png"], { type: "image/png" }));

  /** @type {Array<import("../social/types.ts").PublishRequest>} */
  const published = [];
  /** @type {QueueJob[]} */
  const queue = [];
  let subscribed = 0;

  const jobFor = (/** @type {import("../social/types.ts").PublishRequest} */ request, /** @type {string} */ dueAt, /** @type {{ id?: string, ref?: string }} */ options) => /** @type {QueueJob} */ ({
    id: options.id || "job_1",
    ...(options.ref ? { ref: options.ref } : {}),
    accountId: request.accountId,
    request,
    hosted: [],
    dueAt,
    attempts: 0,
    lastError: null,
    status: "queued",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const fake = {
    accounts: [account],
    queue,
    available: true,
    $ready: Promise.resolve(),
    $state: {
      subscribe: () => {
        subscribed++;
        return () => {};
      },
    },
    account: (/** @type {string} */ id: string) => (id === account.id ? account : null),
    connect: async () => account,
    connectWithToken: async () => account,
    disconnect: async () => {},
    refreshAccount: async () => account,
    enableMessages: async () => "",
    canMessage: () => true,
    publishNow: async (/** @type {import("../social/types.ts").PublishRequest} */ request: import("../social/types.ts").PublishRequest) => {
      published.push(request);
      return { mediaId: "media_1", permalink: "https://instagram.com/p/abc" };
    },
    schedule: async (/** @type {import("../social/types.ts").PublishRequest} */ request: import("../social/types.ts").PublishRequest, /** @type {string} */ at: string, /** @type {{ id?: string, ref?: string }} */ options: { id?: string, ref?: string } = {}) => {
      const job = jobFor(request, at, options);
      queue.push(job);
      return job;
    },
    cancel: async (/** @type {string} */ id: string) => {
      const job = queue.find((entry) => entry.id === id) || null;
      if (job) job.status = "cancelled";
      return job;
    },
    retry: async () => null,
    remove: async (/** @type {string} */ id: string) => {
      const index = queue.findIndex((entry) => entry.id === id);
      if (index >= 0) queue.splice(index, 1);
    },
    job: (/** @type {string} */ id: string) => queue.find((entry) => entry.id === id) || null,
    media: async () => ({
      data: [{ id: "media_9", caption: "A sunset", media_type: "IMAGE", permalink: "https://instagram.com/p/sunset", timestamp: "2026-11-02T10:00:00.000Z" }],
      after: null,
    }),
    comments: async () => ({
      data: [{ id: "comment_1", text: "Lovely", username: "ana", timestamp: new Date().toISOString() }],
      after: null,
    }),
    insights: async () => [{ day: "2026-11-01", reach: 10, views: 20, accounts_engaged: 3 }],
    messages: async () => ({ data: [], after: null }),
    conversation: async () => ({ id: "thread_1", participants: { data: [] }, messages: { data: [] } }),
    sendMessage: async () => ({ message_id: "message_1" }),
  };

  setInstagramLoader(async () => ({ instagram: /** @type {InstagramApi} */ (/** @type {unknown} */ (fake)) }));
  await social.$ready;
  clearTimeout(social._reconcileTimer);
  eq("the guarded load makes Instagram available", String(social.available()), "true");
  ok("it subscribes to the account state", subscribed > 0);

  const profile = await social.saveProfile(social.newProfile({ platform: "instagram", handle: "rio.tour", displayName: "Rio Tour", instagramAccountId: account.id }));
  eq("the profile links to the connected account", social.connection(profile), "connected");

  const post = social.newPost({ title: "Sunset", body: "A caption", profileIds: [profile.id], assets: [ASSET] });
  await social.savePost(post);

  const results = await social.publishPost(post.id, { profileIds: [profile.id] });
  eq("publish now calls the controller", String(published.length), "1");
  eq("with the published kind", published[0]?.kind ?? "", "image");
  eq("and writes the media id back into the post", results[profile.id]?.mediaId ?? "", "media_1");
  const stored = await social.getPost(post.id);
  eq("the stored post carries the permalink", stored?.publications[profile.id]?.permalink ?? "", "https://instagram.com/p/abc");
  eq("and the post is marked posted", stored?.status ?? "", "posted");

  const scheduled = social.newPost({
    title: "Queued",
    body: "Later",
    profileIds: [profile.id],
    assets: [ASSET],
    scheduledAt: new Date(Date.now() + 3_600_000).toISOString(),
  });
  scheduled.status = "scheduled";
  await social.savePost(scheduled);
  queue.length = 0;

  const first = await social.reconcileJobs();
  eq("a scheduled post is enqueued", String(first.enqueued), "1");
  const queued = await social.getPost(scheduled.id);
  eq("and its publication holds the job id", queued?.publications[profile.id]?.jobId ?? "", `${scheduled.id}:${account.id}`);
  eq("the controller holds the job", String(queue.length), "1");

  const job = queue[0];
  job.status = "published";
  job.result = { mediaId: "media_2", permalink: "https://instagram.com/p/queued", containerId: "container_2", hostedUrls: [] };
  job.updatedAt = new Date().toISOString();
  const second = await social.reconcileJobs();
  eq("the queue result is mirrored", String(second.published), "1");
  const mirrored = await social.getPost(scheduled.id);
  eq("into the post's publication", mirrored?.publications[profile.id]?.mediaId ?? "", "media_2");

  const insights = await social.pullInsights({ profileIds: [profile.id] });
  eq("insights report the profile", String(insights.profiles), "1");
  const days = await readAccountInsights(profile.id);
  eq("and merge into the account days", String(days.days["2026-11-01"]?.reach), "10");
  const updated = await social.getProfile(profile.id);
  ok("the profile records when insights were pulled", Boolean(updated?.insightsPulledAt));

  const comments = social.comments(post.id, profile.id);
  const list = await comments?.refresh();
  eq("comments read from the published media", list?.[0]?.id ?? "", "comment_1");
  const targets = social.commentTargets();
  eq("the comments inbox targets both published posts", String(targets.length), "2");
  const inbox = await social.commentsInbox().refresh();
  eq("and the inbox holds the unanswered comments", String(inbox.unanswered), "2");

  const synced = await social.syncInstagram(profile.id);
  eq("media syncs in as a post", String(synced.created), "1");

  await social.dispose();
  setInstagramLoader(async () => {
    throw new Error("not installed");
  });
  await social.$ready;
  eq("without the package Instagram is unavailable", String(social.available()), "false");
  try {
    await social.publishPost(post.id);
    ok("publishing without the package throws", false);
  } catch (error) {
    ok("publishing without the package throws", String(error).includes("Instagram publishing"));
  }

  done();
};

await main();
