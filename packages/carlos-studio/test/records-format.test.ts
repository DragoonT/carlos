// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { connectStudio } from "../seams.js";
import studio from "../controllers/studio.js";
import { loadProject, projectFile, serializeTimeline, writeProject, writeTimeline } from "../timeline/ops.js";
import { saveGroupAsSnippet, listUserSnippets } from "../snippets/user-snippets.js";
import { parseMarkdown, serializeMarkdown } from "../lib/markdown.js";
import { savePost, saveProfile, saveExperiment, getPost, listPosts } from "../social/lib/store.js";
import { MemoryFilesBackend } from "../host/memory.js";

const POST_KEYS = ["type", "id", "title", "status", "format", "carouselSlug", "scheduledAt", "postedAt", "profileIds", "assets", "coverUri", "postedUrls", "captions", "tags", "series", "hook", "templateId", "experimentId", "variant", "objective", "metrics", "createdAt", "updatedAt"].sort();
const PROFILE_KEYS = ["type", "id", "platform", "handle", "displayName", "avatar", "defaultHashtags", "followerSnapshots", "createdAt", "updatedAt"].sort();
const EXPERIMENT_KEYS = ["type", "id", "title", "hypothesis", "variable", "variants", "durationWeeks", "status", "conclusion", "decision", "createdAt", "updatedAt"].sort();

const keysOf = (record: Record<string, unknown>) => Object.keys(record).filter((key) => key !== "body").sort();

const main = async (): Promise<void> => {
  const backend = new MemoryFilesBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Studio records", folders: ["social"], tools: { studio: { root: "social" } } };
  eq("the root wires", String(await connectStudio()), "null");

  const project = { slug: "legacy", name: "Legacy", kind: "video", createdAt: "2026-01-01T00:00:00.000Z", updatedAt: "2026-01-02T00:00:00.000Z" };
  const timeline = { format: "studio/0.1", meta: { width: 1080, height: 1920, fps: 30, duration: 5000, background: "#101010" }, layers: [{ id: "photo", type: "image", start: 0, duration: 5000, src: "assets/photo.png" }] };
  backend.entries.set("social/media/legacy/project.json", `${JSON.stringify(project, null, 2)}`);
  backend.entries.set("social/media/legacy/timeline.json", serializeTimeline(timeline));
  const loaded = await loadProject("legacy", { fs: (await import("../seams.js")).studioFs("social") });
  eq("an old project opens unchanged", loaded.project?.name, "Legacy");
  eq("its timeline opens unchanged", JSON.stringify(loaded.timeline?.layers), JSON.stringify(timeline.layers));
  await writeProject({ slug: "copy", fs: (await import("../seams.js")).studioFs("social"), project });
  eq("project.json keeps the old bytes", backend.entries.get("social/media/copy/project.json"), backend.entries.get("social/media/legacy/project.json"));
  await writeTimeline({ slug: "copy", fs: (await import("../seams.js")).studioFs("social"), timeline });
  eq("timeline.json keeps the old bytes", backend.entries.get("social/media/copy/timeline.json"), backend.entries.get("social/media/legacy/timeline.json"));

  const brand = {
    id: "brand-kit", slug: "brand-kit", type: "brand-kit", title: "Brand Kit",
    identity: { handle: "studio", name: "Studio", bio: "", mission: "" },
    voice: { tone: [], do: [], dont: [] }, colors: [], fonts: [], logos: [], body: "Our brand.",
  };
  backend.entries.set("social/branding/brand-kit.md", serializeMarkdown(brand));
  const kit = await studio.getBrandKit();
  eq("an old brand kit reads", kit?.identity.handle, "studio");
  eq("and keeps its body", kit?.body, "Our brand.");
  await studio.mutateBrandKit("Rename", (record) => { record.identity.name = "Renamed"; });
  const brandText = backend.entries.get("social/branding/brand-kit.md") ?? "";
  ok("a brand kit is written as markdown frontmatter", brandText.startsWith("---\n"));
  const brandRecord = parseMarkdown(brandText);
  eq("with the old type", brandRecord.type, "brand-kit");
  eq("and the old body", brandRecord.body, "Our brand.");

  const saved = await saveGroupAsSnippet({
    timeline: { layers: [
      { id: "g", type: "group", name: "Pair" },
      { id: "a", type: "text", parentId: "g", start: 1000, duration: 1000, text: "A" },
    ] },
    groupId: "g", name: "Pair", slug: "legacy",
  });
  ok("the snippet is saved", saved !== null);
  const snippetText = backend.entries.get(`social/media/_snippets/${saved?.id}.md`) ?? "";
  ok("a snippet is written as markdown frontmatter", snippetText.startsWith("---\n"));
  const snippetRecord = parseMarkdown(snippetText);
  eq("with the old type", snippetRecord.type, "user-snippet");
  ok("and its partials", Array.isArray(snippetRecord.partials) && snippetRecord.partials.length === 1);
  eq("the registry lists it", listUserSnippets().some((record) => record.id === saved?.id), true);

  const post = await savePost({ id: "post_1", title: "Hello", body: "Line one", status: "draft", createdAt: "2026-01-01T00:00:00.000Z" });
  const postText = backend.entries.get(`social/${post.slug}.md`) ?? "";
  const postRecord = parseMarkdown(postText);
  eq("a post keeps the old keys", keysOf(postRecord).join(","), POST_KEYS.join(","));
  eq("and reads back", (await getPost("post_1"))?.title, "Hello");
  eq("the post lists", listPosts().some((item) => item.id === "post_1"), true);

  const profile = await saveProfile({ id: "prof_1", handle: "studio", platform: "instagram", createdAt: "2026-01-01T00:00:00.000Z" });
  const profileRecord = parseMarkdown(backend.entries.get(`social/${profile.slug}.md`) ?? "");
  eq("an account keeps the old keys", keysOf(profileRecord).join(","), PROFILE_KEYS.join(","));

  await saveExperiment({ id: "exp_1", title: "Trial", createdAt: "2026-01-01T00:00:00.000Z" });
  const experimentRecord = parseMarkdown(backend.entries.get("social/media/_social/experiments/exp_1.md") ?? "");
  eq("an experiment keeps the old keys", keysOf(experimentRecord).join(","), EXPERIMENT_KEYS.join(","));

  eq("the project file address is unchanged", projectFile("legacy", "timeline.json"), "file:///media/legacy/timeline.json");
  done();
};

await main();
