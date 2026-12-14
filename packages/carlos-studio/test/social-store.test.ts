// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles, history } from "../host/index.js";
import { registerAdapter } from "@lightstart/light/controller";
import { memoryStorage } from "@lightstart/light/controller/storage";
import social from "../social/controllers/social.js";
import { parseMarkdown } from "../lib/markdown.js";
import { MemoryFilesBackend } from "../host/memory.js";

const main = async (): Promise<void> => {
  registerAdapter("local", memoryStorage);
  const backend = new MemoryFilesBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Social test", folders: ["social"], tools: { studio: { root: "social" } } };
  history.clear();

  const draft = social.newPost({ title: "Beach Reel", body: "hook line\nmore" });
  await social.savePost(draft);
  const source = backend.entries.get("social/posts/beach-reel.md");
  ok("a post lands as a markdown file under the root", typeof source === "string");
  const record = parseMarkdown(String(source));
  eq("the frontmatter type is social-post", String(record.type), "social-post");
  eq("the title is written", String(record.title), "Beach Reel");
  eq("the body is the markdown body", String(record.body), "hook line\nmore");
  eq("the status starts as draft", String(record.status), "draft");

  const loaded = await social.getPost(draft.id);
  eq("the post reads back", loaded?.title ?? "", "Beach Reel");
  await social.savePost({ ...loaded, title: "Beach Reel", body: "a new caption" });
  const edited = parseMarkdown(String(backend.entries.get("social/posts/beach-reel.md")));
  eq("an edit rewrites the body", String(edited.body), "a new caption");

  await history.undo();
  await social.refresh();
  const restored = await social.getPost(draft.id);
  eq("undo restores the earlier body", restored?.body ?? "", "hook line\nmore");

  const scheduled = social.setPostStatus(draft, "scheduled");
  await social.savePost(scheduled);
  const scheduledRecord = parseMarkdown(String(backend.entries.get("social/posts/beach-reel.md")));
  eq("a scheduled post keeps the status", String(scheduledRecord.status), "scheduled");
  ok("and carries a scheduled time", typeof scheduledRecord.scheduledAt === "string" && String(scheduledRecord.scheduledAt).length > 0);

  const account = social.newProfile({ platform: "instagram", handle: "rio.tour", displayName: "Rio Tour" });
  await social.saveProfile(account);
  const accountSource = backend.entries.get("social/accounts/rio-tour.md");
  ok("an account lands as a markdown file", typeof accountSource === "string");
  const accountRecord = parseMarkdown(String(accountSource));
  eq("the account type is social-profile", String(accountRecord.type), "social-profile");
  const loadedAccount = await social.getProfile(account.id);
  eq("the account round-trips its handle", loadedAccount?.handle ?? "", "rio.tour");
  eq("and its display name", loadedAccount?.displayName ?? "", "Rio Tour");
  done();
};

await main();
