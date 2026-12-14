/**
 * Social records as markdown files under Studio's root: posts at
 * `<root>/posts/<slug>.md`, accounts at `<root>/accounts/<slug>.md` and
 * experiments at `<root>/media/_social/experiments/<id>.md`. Reading walks the
 * folders through the admin's `files`; every write is wrapped in an undo
 * snapshot.
 */

import { history } from "../../host/index.js";
import { zonedTimeToUtcISO, utcISOToZoned, localTz } from "../../lib/tz.js";
import { parseMarkdown, serializeMarkdown } from "../../lib/markdown.js";
import { ACCOUNTS_DIR, EXPERIMENTS_DIR, POSTS_DIR, SOCIAL_DIR, listDir, projectPath, readText, remove, writeText } from "./storage.js";

/** @import { Post, SocialProfile, SocialExperiment } from "../types.ts" */

/** @type {Map<string, Record<string, unknown>>} */
const cache = new Map();

/** @param {string} prefix @param {string} name */
const slugOf = (prefix, name) => `${prefix}/${name}`;

/**
 * Read every social folder again and keep the parsed records for the
 * synchronous list readers.
 * @returns {Promise<void>}
 */
export const refreshIndex = async () => {
  cache.clear();
  for (const [dir, type] of [[POSTS_DIR, "social-post"], [ACCOUNTS_DIR, "social-profile"], [EXPERIMENTS_DIR, "social-experiment"]]) {
    for (const entry of await listDir(dir)) {
      if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
      const source = await readText(`${dir}/${entry.name}`);
      if (source === null) continue;
      const record = parseMarkdown(source);
      if (record.type !== type) continue;
      cache.set(slugOf(dir, entry.name.replace(/\.md$/, "")), record);
    }
  }
};

/** @param {string} prefix */
const newId = (prefix) => `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** @param {unknown} text */
const slugify = (text) => String(text || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 60);

/** @param {string} id */
const postSlugForId = (id) =>
  [...cache.entries()].find(([, record]) => record.type === "social-post" && record.id === id)?.[0] ?? null;

/** @param {string} title @param {string} id */
const newPostSlug = async (title, id) => {
  const base = slugify(title) || id;
  let slug = `${POSTS_DIR}/${base}`;
  let n = 2;
  while (await readContent(slug)) slug = `${POSTS_DIR}/${base}-${n++}`;
  return slug;
};

/** @param {string} id */
const profileSlugForId = (id) =>
  [...cache.entries()].find(([, record]) => record.type === "social-profile" && record.id === id)?.[0] ?? null;

/** @param {string} handle @param {string} id @param {string | null} prev */
const uniqueProfileSlug = async (handle, id, prev) => {
  const base = `${ACCOUNTS_DIR}/${slugify(handle) || id}`;
  if (base === prev) return base;
  let slug = base;
  let n = 2;
  for (;;) {
    const record = await readContent(slug);
    if (!record || record.id === id) return slug;
    slug = `${base}-${n++}`;
  }
};

/** @param {unknown} value */
const isPlainObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);

/** @param {string} slug @returns {Promise<Record<string, unknown> | null>} */
export const readContent = async (slug) => {
  const source = await readText(`${slug}.md`);
  return source === null ? null : parseMarkdown(source);
};

/**
 * @param {string} slug
 * @param {Record<string, unknown>} record
 * @param {string} [label]
 * @returns {Promise<void>}
 */
export const writeContent = async (slug, record, label = "Save social record") => {
  await history.snapshot([projectPath(`${slug}.md`)], label, () => writeText(`${slug}.md`, serializeMarkdown(record)));
  cache.set(slug, { ...record });
};

/** @param {string} slug @param {string} [label] @returns {Promise<void>} */
export const deleteContent = async (slug, label = "Delete social record") => {
  await history.snapshot([projectPath(`${slug}.md`)], label, () => remove(`${slug}.md`));
  cache.delete(slug);
};

/**
 * The cached records as content-index entries, for code that still walks the
 * old index shape.
 * @param {{ type?: string, under?: string }} [filter]
 */
export const contentEntries = ({ type, under } = {}) => {
  const prefix = under ? `/${under.replace(/^\/+|\/+$/g, "")}/` : null;
  const out = [];
  for (const [slug, record] of cache) {
    if (prefix && !`/${slug}.md`.startsWith(prefix)) continue;
    if (type && record.type !== type) continue;
    const { body: _body, ...frontmatter } = record;
    out.push({ path: `/${slug}.md`, slug, frontmatter });
  }
  return out;
};

/** @param {Record<string, unknown>} record */
const fmToRecord = (record) => /** @type {Omit<Post, "slug">} */ ({
  id: record.id,
  type: record.type,
  title: record.title || "",
  status: record.status || "draft",
  format: record.format === "carousel" ? "carousel" : "single",
  carouselSlug: record.carouselSlug || null,
  scheduledAt: record.scheduledAt || null,
  postedAt: record.postedAt || null,
  profileIds: Array.isArray(record.profileIds) ? record.profileIds : [],
  assets: Array.isArray(record.assets) ? record.assets : [],
  coverUri: record.coverUri || null,
  postedUrls: isPlainObject(record.postedUrls) ? /** @type {Record<string, string>} */ (record.postedUrls) : {},
  captions: isPlainObject(record.captions) ? record.captions : {},
  perSlideCaptions: Boolean(record.perSlideCaptions),
  slideCaptions: Array.isArray(record.slideCaptions) ? /** @type {string[]} */ (record.slideCaptions) : [],
  tags: Array.isArray(record.tags) ? /** @type {string[]} */ (record.tags) : [],
  series: record.series || null,
  hook: record.hook || null,
  templateId: record.templateId || null,
  experimentId: record.experimentId || null,
  variant: record.variant || null,
  objective: record.objective || null,
  metrics: Array.isArray(record.metrics) ? record.metrics : [],
  placement: record.placement === "reel" || record.placement === "story" ? record.placement : "feed",
  publications: isPlainObject(record.publications) ? /** @type {Record<string, import("../types.ts").Publication>} */ (record.publications) : {},
  remoteMedia: isPlainObject(record.remoteMedia) ? /** @type {import("../types.ts").RemoteMedia} */ (record.remoteMedia) : null,
  about: Array.isArray(record.about) ? record.about.filter((key) => typeof key === "string" && key) : [],
  createdAt: record.createdAt || null,
  updatedAt: record.updatedAt || null,
});

/** @param {Record<string, unknown>} record */
const fmToProfile = (record) => /** @type {Omit<SocialProfile, "slug">} */ ({
  id: record.id,
  type: record.type,
  platform: record.platform || "custom",
  handle: record.handle || "",
  displayName: record.displayName || record.handle || "",
  avatar: record.avatar || null,
  defaultHashtags: Array.isArray(record.defaultHashtags) ? /** @type {string[]} */ (record.defaultHashtags) : [],
  followerSnapshots: Array.isArray(record.followerSnapshots) ? /** @type {import("../types.ts").FollowerSnapshot[]} */ (record.followerSnapshots) : [],
  instagramAccountId: record.instagramAccountId || null,
  connectedAt: record.connectedAt || null,
  insightsPulledAt: record.insightsPulledAt || null,
  createdAt: record.createdAt || null,
  updatedAt: record.updatedAt || null,
});

/** @returns {Post[]} */
export const listPosts = () => {
  const out = [...cache.entries()]
    .filter(([slug]) => slug.startsWith(`${POSTS_DIR}/`))
    .map(([slug, record]) => ({ ...fmToRecord(record), slug }));
  out.sort((a, b) => (b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1);
  return out;
};

/** @returns {SocialProfile[]} */
export const listProfiles = () => {
  const out = [...cache.entries()]
    .filter(([slug]) => slug.startsWith(`${ACCOUNTS_DIR}/`))
    .map(([slug, record]) => ({ ...fmToProfile(record), slug }));
  out.sort((a, b) => (a.displayName || a.handle || "").localeCompare(b.displayName || b.handle || ""));
  return out;
};

/**
 * The account new posts are pre-assigned to: the settings default, else the
 * first profile.
 * @returns {Promise<SocialProfile | null>}
 */
export const getActiveProfile = async () => {
  const profiles = listProfiles();
  if (!profiles.length) return null;
  const { getSettings } = await import("./settings.js");
  const settings = await getSettings();
  return profiles.find((profile) => profile.id === settings.defaultProfileId) || profiles[0];
};

/** @param {string} id @returns {Promise<Post | null>} */
export const getPost = async (id) => {
  const slug = postSlugForId(id);
  if (!slug) return null;
  const record = await readContent(slug);
  if (!record) return null;
  return { ...fmToRecord(record), body: String(record.body || ""), slug };
};

/** @param {string} id @returns {Promise<SocialProfile | null>} */
export const getProfile = async (id) => {
  const slug = profileSlugForId(id);
  if (!slug) return null;
  const record = await readContent(slug);
  if (!record) return null;
  return { ...fmToProfile(record), body: String(record.body || ""), slug };
};

/** @param {unknown} body */
const deriveHook = (body) => {
  const line = String(body || "").split("\n").map((value) => value.trim()).find(Boolean) || "";
  return line.slice(0, 80) || null;
};

/** @param {Post} post @returns {Promise<Post>} */
export const savePost = async (post) => {
  if (!post?.id) throw new Error("Post id required");
  const now = new Date().toISOString();
  const record = {
    type: "social-post",
    id: post.id,
    title: post.title || "Untitled post",
    status: post.status || "draft",
    format: post.format === "carousel" ? "carousel" : "single",
    carouselSlug: post.carouselSlug || null,
    scheduledAt: post.scheduledAt || null,
    postedAt: post.postedAt || null,
    profileIds: Array.isArray(post.profileIds) ? post.profileIds : [],
    assets: Array.isArray(post.assets) ? post.assets : [],
    coverUri: post.coverUri || null,
    postedUrls: post.postedUrls || {},
    captions: post.captions && typeof post.captions === "object" ? post.captions : {},
    ...(post.perSlideCaptions ? { perSlideCaptions: true } : {}),
    ...(Array.isArray(post.slideCaptions) && post.slideCaptions.some((caption) => caption) ? { slideCaptions: post.slideCaptions } : {}),
    tags: Array.isArray(post.tags) ? post.tags : [],
    series: post.series || null,
    hook: post.hook || deriveHook(post.body),
    templateId: post.templateId || null,
    experimentId: post.experimentId || null,
    variant: post.variant || null,
    objective: post.objective || null,
    metrics: Array.isArray(post.metrics) ? post.metrics : [],
    ...(post.placement === "reel" || post.placement === "story" ? { placement: post.placement } : {}),
    ...(isPlainObject(post.publications) && Object.keys(post.publications).length ? { publications: post.publications } : {}),
    ...(post.remoteMedia ? { remoteMedia: post.remoteMedia } : {}),
    ...(post.about?.length ? { about: post.about } : {}),
    createdAt: post.createdAt || now,
    updatedAt: now,
    body: post.body || "",
  };
  const slug = post.slug || postSlugForId(post.id) || await newPostSlug(String(record.title), post.id);
  await writeContent(slug, record, `Save post ${record.title}`);
  return { ...fmToRecord(record), body: String(record.body), slug };
};

/** @param {SocialProfile} profile @returns {Promise<SocialProfile>} */
export const saveProfile = async (profile) => {
  if (!profile?.id) throw new Error("Profile id required");
  const now = new Date().toISOString();
  const record = {
    type: "social-profile",
    id: profile.id,
    platform: profile.platform || "custom",
    handle: profile.handle || "",
    displayName: profile.displayName || profile.handle || "",
    avatar: profile.avatar || null,
    defaultHashtags: Array.isArray(profile.defaultHashtags) ? profile.defaultHashtags : [],
    followerSnapshots: Array.isArray(profile.followerSnapshots) ? profile.followerSnapshots : [],
    ...(profile.instagramAccountId ? { instagramAccountId: profile.instagramAccountId } : {}),
    ...(profile.connectedAt ? { connectedAt: profile.connectedAt } : {}),
    ...(profile.insightsPulledAt ? { insightsPulledAt: profile.insightsPulledAt } : {}),
    createdAt: profile.createdAt || now,
    updatedAt: now,
    body: profile.body || "",
  };
  const prevSlug = profileSlugForId(profile.id);
  const slug = await uniqueProfileSlug(String(record.handle), profile.id, prevSlug);
  await writeContent(slug, record, `Save account ${record.handle || record.displayName}`);
  if (prevSlug && prevSlug !== slug) await deleteContent(prevSlug, "Move account record");
  return { ...fmToProfile(record), body: String(record.body), slug };
};

/** @param {string} profileId @param {number} count @returns {Promise<SocialProfile | null>} */
export const logFollowerCount = async (profileId, count) => {
  const profile = await getProfile(profileId);
  if (!profile) return null;
  const snapshots = [...(profile.followerSnapshots || []), { at: new Date().toISOString(), count: Number(count) || 0 }];
  return saveProfile({ ...profile, followerSnapshots: snapshots });
};

/** @param {string} id @returns {Promise<void>} */
export const deletePost = async (id) => {
  const slug = postSlugForId(id);
  if (slug) await deleteContent(slug, "Delete post");
};

/** @param {string} id @returns {Promise<void>} */
export const deleteProfile = async (id) => {
  const slug = profileSlugForId(id);
  if (slug) await deleteContent(slug, "Delete account");
};

/** One-time move of the old `media/_social/profiles` records to `accounts/`. */
export const migrateProfilesToAccounts = async () => {
  let entries = [];
  try {
    entries = await listDir(`${SOCIAL_DIR}/profiles`);
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.kind !== "file" || !entry.name.endsWith(".md")) continue;
    const source = await readText(`${SOCIAL_DIR}/profiles/${entry.name}`);
    if (source === null) continue;
    const record = parseMarkdown(source);
    if (record.type !== "social-profile" || !record.id) continue;
    await saveProfile({ ...fmToProfile(record), body: String(record.body || "") });
    await deleteContent(`${SOCIAL_DIR}/profiles/${entry.name.replace(/\.md$/, "")}`, "Move account record");
  }
};

/**
 * A new post with its status timestamps adjusted for a transition; pure, the
 * caller saves.
 * @param {Post} post @param {string} nextStatus @returns {Post}
 */
export const setPostStatus = (post, nextStatus) => {
  if (!post || post.status === nextStatus) return post;
  const now = new Date();
  /** @type {{ status: string, updatedAt: string, postedAt?: string | null, scheduledAt?: string | null }} */
  const patch = { status: nextStatus, updatedAt: now.toISOString() };
  if (nextStatus === "posted" && !post.postedAt) patch.postedAt = now.toISOString();
  if (nextStatus === "scheduled" && !post.scheduledAt) {
    const tz = localTz();
    const [year, month, day] = (utcISOToZoned(now.toISOString(), tz).date || "").split("-").map(Number);
    const tomorrow = new Date(Date.UTC(year, month - 1, day));
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    const pad = (/** @type {number} */ value) => String(value).padStart(2, "0");
    const date = `${tomorrow.getUTCFullYear()}-${pad(tomorrow.getUTCMonth() + 1)}-${pad(tomorrow.getUTCDate())}`;
    patch.scheduledAt = zonedTimeToUtcISO(date, "09:00", tz);
  }
  return { ...post, ...patch };
};

/** @param {Partial<Post>} [init] @returns {Post} */
export const newPost = (init = {}) => /** @type {Post} */ (/** @type {unknown} */ ({
  id: newId("post"),
  type: "social-post",
  title: init.title || "Untitled post",
  status: init.status || "draft",
  format: init.format === "carousel" ? "carousel" : "single",
  carouselSlug: init.carouselSlug || null,
  scheduledAt: init.scheduledAt || null,
  postedAt: init.postedAt || null,
  profileIds: init.profileIds || [],
  assets: init.assets || [],
  coverUri: init.coverUri || null,
  postedUrls: isPlainObject(init.postedUrls) ? init.postedUrls : {},
  captions: init.captions && typeof init.captions === "object" ? init.captions : {},
  perSlideCaptions: Boolean(init.perSlideCaptions),
  slideCaptions: Array.isArray(init.slideCaptions) ? init.slideCaptions : [],
  tags: init.tags || [],
  series: init.series || null,
  hook: init.hook || null,
  templateId: init.templateId || null,
  experimentId: init.experimentId || null,
  variant: init.variant || null,
  objective: init.objective || null,
  metrics: [],
  placement: init.placement === "reel" || init.placement === "story" ? init.placement : "feed",
  publications: isPlainObject(init.publications) ? init.publications : {},
  remoteMedia: init.remoteMedia || null,
  about: init.about ?? [],
  body: init.body || "",
}));

/**
 * Caption for a platform: its override if set, else the base caption.
 * @param {Post | null | undefined} post @param {string} platform
 */
export const captionForPlatform = (post, platform) =>
  (post?.captions && post.captions[platform]) || post?.body || "";

/**
 * @param {Post | null | undefined} post @param {number} index
 */
export const slideCaption = (post, index) =>
  post?.perSlideCaptions && Array.isArray(post.slideCaptions) ? (post.slideCaptions[index] || "") : "";

export const VERDICTS = [
  { id: "keep", label: "Keep", icon: "check", variant: "success", hint: "It works. Make it part of the playbook." },
  { id: "kill", label: "Kill", icon: "x", variant: "danger", hint: "It didn't move the numbers. Stop doing it." },
  { id: "scale", label: "Scale", icon: "trending-up", variant: "info", hint: "It works big. Double down next week." },
];

/** @param {string} verdict */
export const verdictMeta = (verdict) => VERDICTS.find((entry) => entry.id === verdict) || null;

export const DEFAULT_EXPERIMENT_WEEKS = 3;

/** @param {unknown} value */
const durationOf = (value) => {
  const weeks = Math.floor(Number(value));
  return Number.isFinite(weeks) && weeks > 0 ? weeks : DEFAULT_EXPERIMENT_WEEKS;
};

/** @param {Record<string, unknown>} record */
const fmToExperiment = (record) => {
  const decision = /** @type {{ verdict?: string, notes?: string, at?: string } | undefined} */ (record.decision);
  return /** @type {SocialExperiment} */ ({
    id: record.id,
    type: record.type,
    title: record.title || "Untitled experiment",
    hypothesis: record.hypothesis || "",
    variable: record.variable || "",
    variants: Array.isArray(record.variants) ? record.variants : [],
    durationWeeks: durationOf(record.durationWeeks),
    status: record.status === "concluded" ? "concluded" : "running",
    conclusion: record.conclusion || "",
    decision: decision && ["keep", "kill", "scale"].includes(decision.verdict || "")
      ? { verdict: /** @type {"keep" | "kill" | "scale"} */ (decision.verdict), notes: decision.notes || "", at: decision.at || null }
      : null,
    createdAt: record.createdAt || null,
    updatedAt: record.updatedAt || null,
  });
};

/** @returns {SocialExperiment[]} */
export const listExperiments = () => {
  const out = [...cache.entries()]
    .filter(([slug]) => slug.startsWith(`${EXPERIMENTS_DIR}/`))
    .map(([, record]) => fmToExperiment(record));
  out.sort((a, b) => (b.updatedAt || "") < (a.updatedAt || "") ? -1 : 1);
  return out;
};

/** @param {string} id @returns {Promise<SocialExperiment | null>} */
export const getExperiment = async (id) => {
  const record = await readContent(`${EXPERIMENTS_DIR}/${id}`);
  if (!record) return null;
  return { ...fmToExperiment(record), body: String(record.body || "") };
};

/** @param {SocialExperiment} experiment @returns {Promise<SocialExperiment>} */
export const saveExperiment = async (experiment) => {
  if (!experiment?.id) throw new Error("Experiment id required");
  const now = new Date().toISOString();
  const record = {
    type: "social-experiment",
    id: experiment.id,
    title: experiment.title || "Untitled experiment",
    hypothesis: experiment.hypothesis || "",
    variable: experiment.variable || "",
    variants: Array.isArray(experiment.variants) ? experiment.variants : [],
    durationWeeks: durationOf(experiment.durationWeeks),
    status: experiment.status === "concluded" ? "concluded" : "running",
    conclusion: experiment.conclusion || "",
    decision: experiment.decision && ["keep", "kill", "scale"].includes(experiment.decision.verdict)
      ? { verdict: experiment.decision.verdict, notes: experiment.decision.notes || "", at: experiment.decision.at || now }
      : null,
    createdAt: experiment.createdAt || now,
    updatedAt: now,
    body: experiment.body || "",
  };
  await writeContent(`${EXPERIMENTS_DIR}/${experiment.id}`, record, `Save experiment ${record.title}`);
  return fmToExperiment(record);
};

/** @param {string} id @returns {Promise<void>} */
export const deleteExperiment = async (id) => {
  await deleteContent(`${EXPERIMENTS_DIR}/${id}`, "Delete experiment");
};

/** @param {Partial<SocialExperiment>} [init] @returns {SocialExperiment} */
export const newExperiment = (init = {}) => /** @type {SocialExperiment} */ ({
  id: newId("exp"),
  type: "social-experiment",
  title: init.title || "New experiment",
  hypothesis: init.hypothesis || "",
  variable: init.variable || "",
  variants: init.variants || ["A", "B"],
  durationWeeks: durationOf(init.durationWeeks),
  status: "running",
  conclusion: "",
  decision: null,
  body: "",
});

/**
 * @param {string} carouselSlug
 */
export const findPostByCarousel = (carouselSlug) =>
  listPosts().find((post) => post.carouselSlug === carouselSlug) || null;

/** @param {Partial<SocialProfile>} [init] @returns {SocialProfile} */
export const newProfile = (init = {}) => /** @type {SocialProfile} */ ({
  id: newId("prof"),
  type: "social-profile",
  platform: init.platform || "custom",
  handle: init.handle || "",
  displayName: init.displayName || init.handle || "",
  avatar: init.avatar || null,
  defaultHashtags: init.defaultHashtags || [],
  instagramAccountId: init.instagramAccountId || null,
  connectedAt: init.connectedAt || null,
  insightsPulledAt: init.insightsPulledAt || null,
  createdAt: init.createdAt || null,
  updatedAt: init.updatedAt || null,
  body: init.body || "",
});
