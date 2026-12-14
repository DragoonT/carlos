import type { FileEntry, FilesBackend } from "../../host/types.ts";

export class MemoryBackend implements FilesBackend {
  readonly entries = new Map<string, string | Blob>();

  async read(path: string): Promise<string | null> {
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? value : await value.text();
  }

  async readBlob(path: string): Promise<Blob | null> {
    const value = this.entries.get(path);
    if (value === undefined) return null;
    return typeof value === "string" ? new Blob([value]) : value;
  }

  async write(path: string, content: string | Blob): Promise<void> {
    this.entries.set(path, content);
  }

  async delete(path: string): Promise<void> {
    this.entries.delete(path);
  }

  async list(dir: string): Promise<FileEntry[]> {
    const prefix = `${dir}/`;
    const names = new Set<string>();
    for (const path of this.entries.keys()) {
      if (!path.startsWith(prefix)) continue;
      const rest = path.slice(prefix.length);
      const slash = rest.indexOf("/");
      names.add(slash < 0 ? rest : rest.slice(0, slash));
    }
    return [...names].sort().map((name) => {
      const path = `${dir}/${name}`;
      const value = this.entries.get(path);
      return { path, name, kind: value === undefined ? "dir" : "file", size: typeof value === "string" ? value.length : value?.size ?? 0, modified: 0 };
    });
  }

  async exists(path: string): Promise<boolean> {
    return this.entries.has(path);
  }
}
