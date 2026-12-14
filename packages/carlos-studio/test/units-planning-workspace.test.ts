// node-only
/**
 * @file Lists the real old workspace's planning records from a temp copy: the
 * strategy docs under `strategy/` and the ideas under `ideas/` when it has
 * them. The original under `light-apps/meetup-rio/planning` is only read.
 */
import { cp, mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile, unlink } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import type { FileEntry, FilesBackend } from "../host/index.js";
import { parseHookLibrary } from "../units/planning/lib/hooks.js";
import { listIdeas, refreshIndex as refreshIdeas } from "../units/planning/lib/ideas.js";
import { getStrategyDoc, listStrategyDocs, refreshIndex as refreshStrategy } from "../units/planning/lib/strategy.js";

const SOURCE = "/home/alanleal/Projects/light-apps/meetup-rio/planning";
const ROOT = "planning";

class DiskBackend implements FilesBackend {
  private readonly base: string;
  constructor(base: string) {
    this.base = base;
  }
  private at(path: string): string {
    return join(this.base, path);
  }
  async read(path: string): Promise<string | null> {
    try {
      return await readFile(this.at(path), "utf8");
    } catch {
      return null;
    }
  }
  async readBlob(path: string): Promise<Blob | null> {
    try {
      return new Blob([await readFile(this.at(path))]);
    } catch {
      return null;
    }
  }
  async write(path: string, content: string | Blob): Promise<void> {
    const body = typeof content === "string" ? content : Buffer.from(await content.arrayBuffer());
    await writeFile(this.at(path), body);
  }
  async delete(path: string): Promise<void> {
    await unlink(this.at(path));
  }
  async list(dir: string): Promise<FileEntry[]> {
    try {
      const entries = await readdir(this.at(dir), { withFileTypes: true });
      const out: FileEntry[] = [];
      for (const entry of entries) {
        const path = `${dir}/${entry.name}`;
        const info = await stat(join(this.at(dir), entry.name));
        out.push({ path, name: entry.name, kind: entry.isDirectory() ? "dir" : "file", size: info.size, modified: info.mtimeMs });
      }
      return out.sort((a, b) => a.name.localeCompare(b.name));
    } catch {
      return [];
    }
  }
  async exists(path: string): Promise<boolean> {
    try {
      await stat(this.at(path));
      return true;
    } catch {
      return false;
    }
  }
}

const main = async (): Promise<void> => {
  const temp = await mkdtemp(join(tmpdir(), "studio-planning-"));
  try {
    await cp(join(SOURCE, "strategy"), join(temp, ROOT, "strategy"), { recursive: true });
    if (existsSync(join(SOURCE, "ideas"))) await cp(join(SOURCE, "ideas"), join(temp, ROOT, "ideas"), { recursive: true });
    const backend = new DiskBackend(temp);
    configureFiles(backend);
    adminConfig.value = { title: "Planning workspace", folders: [ROOT], tools: { studio: { root: ROOT } } };

    await refreshStrategy();
    const docs = listStrategyDocs();
    eq("the copied workspace has its strategy docs", docs.length, 7);
    ok("the hooks library is one of them", docs.some((doc) => doc.slug === "strategy/hooks-library"));
    eq("with its title", docs.find((doc) => doc.slug === "strategy/hooks-library")?.title ?? "", "Hooks Library");
    const hooks = await getStrategyDoc("strategy/hooks-library");
    ok("the hooks library reads", hooks !== null);
    ok("and parses the lines that worked", parseHookLibrary(hooks?.body ?? "").length > 0);
    eq("a strategy doc keeps its template", docs.find((doc) => doc.slug === "strategy/audience-persona")?.template ?? "", "audience-persona");
    ok("and its body", (docs.find((doc) => doc.slug === "strategy/audience-persona")?.body ?? "").includes("## Snapshot"));

    await refreshIdeas();
    const ideas = listIdeas();
    eq("the real workspace has no ideas yet", ideas.length, 0);

    const seeded = `---\nid: idea_seed\ntype: idea\ntitle: Sunrise run\nstage: captured\nhook: The first light at Ipanema\ntopic: Beaches\nformat: reel\nshotList: []\ncreatedAt: null\nupdatedAt: null\n---\n\n`;
    await mkdir(join(temp, ROOT, "ideas"), { recursive: true });
    await backend.write("planning/ideas/sunrise-run.md", seeded);
    await refreshIdeas();
    const read = listIdeas();
    eq("and an idea written in the same layout reads back", read[0]?.title ?? "", "Sunrise run");
    eq("with its hook", read[0]?.hook ?? "", "The first light at Ipanema");
    done();
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
};

await main();
