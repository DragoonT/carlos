// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import { connectStudio } from "../seams.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";

const main = async (): Promise<void> => {
  const backend = new MemoryBackend();
  configureFiles(backend);
  adminConfig.value = { title: "Studio test", folders: ["social"], tools: { studio: { root: "social" } } };
  eq("the root wires", String(await connectStudio()), "null");

  const { default: studio } = await import("../controllers/studio.js");
  const made = await studio.createProject({ name: "My Reel", kind: "video" });
  eq("a project takes a slug from its name", made.slug, "my-reel");
  ok("its project file lands under the root", await backend.exists("social/media/my-reel/project.json"));
  ok("its timeline file lands under the root", await backend.exists("social/media/my-reel/timeline.json"));

  const listed = await studio.listProjects();
  eq("the project is listed", listed.map((project) => project.slug).join(","), "my-reel");
  eq("with its name", listed[0]?.name ?? "", "My Reel");

  await studio.renameProject("my-reel", "Renamed Reel");
  const record = JSON.parse((await backend.read("social/media/my-reel/project.json")) ?? "null");
  eq("a rename writes the project file", record?.name ?? "", "Renamed Reel");
  const afterRename = await studio.listProjects();
  eq("and the listing follows", afterRename[0]?.name ?? "", "Renamed Reel");

  await studio.dispose();
  done();
};

await main();
