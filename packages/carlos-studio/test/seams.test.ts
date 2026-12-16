// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureHost } from "../host/index.js";
import { MemoryLibrary } from "../host/memory.js";
import { toasts } from "@lightstart/components/feedback/toasts.js";
import { assetRefMatcher } from "../assets/usage.js";
import { currentBrandKit } from "../render/seams.js";
import { MEDIA_ROOT } from "../lib/paths.js";
import { listUserSnippets } from "../snippets/user-snippets.js";
import { recordScreen } from "../snippets/capture.js";
import { adaptDocTemplate } from "../templates/adapter.js";
import { scaffoldFromImage } from "../templates/lib.js";
import { connectStudio, studioFs } from "../seams.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";

const main = async (): Promise<void> => {
  const backend = new MemoryBackend();
  const library = new MemoryLibrary(backend, "social");
  configureHost({ files: backend, root: "social", config: { title: "Studio test", folders: ["social"] }, library });
  backend.entries.set("social/branding/brand-kit.md", JSON.stringify({ identity: { handle: "studio", name: "Studio", bio: "", mission: "" } }));
  backend.entries.set("social/media/_snippets/one.md", JSON.stringify({ type: "user-snippet", id: "usnip_one", name: "One", category: "user", icon: "bookmark", description: "", source: null, partials: [], createdAt: null, updatedAt: null }));

  eq("a valid root wires every seam", String(await connectStudio()), "null");
  eq("the paths seam names the media root", MEDIA_ROOT, "file:///media/");

  const matches = assetRefMatcher("abc123");
  ok("the asset seam reads a library hash", matches("file:///media/_library/abc123.png"));
  ok("and rejects another hash", !matches("file:///media/_library/other.png"));

  const brand = await currentBrandKit();
  eq("the render seam reads the brand kit", brand?.identity.handle ?? "", "studio");

  eq("the snippets seam lists a saved record", listUserSnippets().map((record) => record.id).join(","), "usnip_one");

  const before = toasts.items.value.length;
  recordScreen.action();
  eq("the capture seam opens the recorder flow", toasts.items.value.length, before + 1);

  const made = await adaptDocTemplate(
    { id: "tpl", name: "Template", builtin: false, edited: false, extensionId: "studio", description: "" },
    { creates: "image", description: "", icon: "image", variables: [], outputs: {} },
  ).execute({});
  eq("the template studio seam answers a project list", JSON.stringify(made), JSON.stringify({ open: undefined }));

  backend.entries.set("social/media/old/project.json", "{}");
  backend.entries.set("social/media/old/timeline.json", "{}");
  backend.entries.set("social/media/old/assets/nested/deep.png", new Blob(["image"], { type: "image/png" }));
  await studioFs("social").deleteFolder("file:///media/old/");
  ok("deleting a project removes its nested files", ![...backend.entries.keys()].some((key) => key.startsWith("social/media/old/")));

  const previous = /** @type {{ createImageBitmap?: (blob: Blob) => Promise<{ width: number, height: number, close(): void }> }} */ (globalThis).createImageBitmap;
  /** @type {{ createImageBitmap?: (blob: Blob) => Promise<{ width: number, height: number, close(): void }> }} */ (globalThis).createImageBitmap = async () => ({ width: 10, height: 10, close: () => {} });
  const project = await scaffoldFromImage({ fs: studioFs("social"), blob: new Blob(["image"], { type: "image/png" }), name: "pic.png" });
  eq("the template library seam writes a project", `${project.slug}:${String(project.width)}x${String(project.height)}`, "pic:10x10");
  ok("and imports the image into the library", [...backend.entries.keys()].some((key) => key.startsWith("social/media/_library/") && key.endsWith(".png")));
  if (previous === undefined) delete /** @type {{ createImageBitmap?: unknown }} */ (globalThis).createImageBitmap;
  else /** @type {{ createImageBitmap?: unknown }} */ (globalThis).createImageBitmap = previous;

  adminConfig.value = { title: "Studio test", folders: ["social"], tools: { studio: { root: "outside" } } };
  const outside = await connectStudio();
  ok("a root outside the folders is reported", (outside ?? "").includes("not one of the admin's folders"));

  adminConfig.value = { title: "Studio test", folders: ["social"], tools: {} };
  const missing = await connectStudio();
  ok("a missing root is reported", (missing ?? "").includes("root is not set"));

  // carlOS's files.list throws for a folder that is not there, as on a phone whose Videos has a
  // project but no snippets folder (Video opened on "Studio is unavailable: no such folder").
  const strict = new MemoryBackend();
  const strictList = strict.list.bind(strict);
  strict.list = async (dir: string) => {
    if (![...strict.entries.keys()].some((path) => path.startsWith(`${dir}/`))) throw new Error("no such folder");
    return await strictList(dir);
  };
  strict.entries.set("fresh/media/one/project.json", "{}");
  configureHost({ files: strict, root: "fresh", config: { title: "Studio test", folders: ["fresh"] }, library: new MemoryLibrary(strict, "fresh") });
  eq("a root with no snippets folder still wires Studio", String(await connectStudio()), "null");
  eq("and lists no snippets", listUserSnippets().length, 0);
  done();
};

await main();
