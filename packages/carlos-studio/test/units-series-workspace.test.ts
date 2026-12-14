// node-only
/**
 * @file Lists the real old workspace's `series/` folder from a temp copy. The
 * original under `light-apps/meetup-rio/planning` is only read.
 */
import assert from "node:assert/strict";
import { cp, mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { adminConfig, configureFiles } from "../host/index.js";
import type { FileEntry, FilesBackend } from "../host/index.js";
import { getSeries, listSeries, refreshIndex } from "../units/series/lib/store.js";

const SOURCE = "/home/alanleal/Projects/light-apps/meetup-rio/planning/series";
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
    const { writeFile } = await import("node:fs/promises");
    const body = typeof content === "string" ? content : Buffer.from(await content.arrayBuffer());
    await writeFile(this.at(path), body);
  }
  async delete(path: string): Promise<void> {
    const { unlink } = await import("node:fs/promises");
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
  const temp = await mkdtemp(join(tmpdir(), "studio-series-"));
  try {
    await cp(SOURCE, join(temp, ROOT, "series"), { recursive: true });
    const backend = new DiskBackend(temp);
    configureFiles(backend);
    adminConfig.value = { title: "Series workspace", folders: [ROOT], tools: { studio: { root: ROOT } } };

    await refreshIndex();
    const series = listSeries();
    assert.equal(series.length, 1, "the copied workspace has one series");
    const first = series[0];
    eq("lists its title", first.title, "Weekend agenda");
    eq("keeps the old type", first.type, "series");
    eq("keeps its account", first.accountId ?? "", "prof_meetuprio");
    eq("keeps its template", first.templateId ?? "", "agenda/classic");
    eq("keeps its source", first.sourceId, "agenda-day");
    eq("keeps its cadence", first.cadence.every, "week");
    ok("keeps every edition", first.editions.length === 6);
    eq("keeps its id", first.id, "ser_muiuaweg1ofw");
    const read = await getSeries(first.id);
    eq("reads it by id", read?.slug ?? "", "series/weekend-agenda");
    done();
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
};

await main();
