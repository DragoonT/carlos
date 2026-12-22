// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { configureModel } from "@lightstart/light/model";
import { createStore, storeRequest } from "@lightstart/light/model/store";
import { createAdapter, hasAdapter, registerStorageAdapter } from "@lightstart/light/model/adapter";
import { MemoryAdapter } from "@lightstart/app/memory.ts";
import fileModel from "../host/file.js";
import { MemoryFilesBackend } from "../host/memory.js";
import { ModelFilesBackend, foldersOf } from "../host/model-files.js";

if (!hasAdapter("memory")) registerStorageAdapter("memory", MemoryAdapter);

const modelBackend = async (): Promise<ModelFilesBackend> => {
  const models = { file: fileModel.schema };
  const db = createAdapter("memory", { name: "files-test", models, isDefaultAdapter: true });
  await db.init();
  const store = createStore({ models, databases: { memory: db }, defaultAdapter: "memory" });
  configureModel({ request: storeRequest(store) });
  return new ModelFilesBackend();
};

const cases: Array<[string, (backend: any) => Promise<void>]> = [
  ["stores and reads strings and Blobs", async (backend) => {
    await backend.write("a/one.txt", "hello");
    eq("reads a string", await backend.read("a/one.txt"), "hello");
    const blob = new Blob(["bytes"], { type: "text/plain" });
    await backend.write("a/two.bin", blob);
    eq("reads a Blob's text", await backend.read("a/two.bin"), "bytes");
    const back = await backend.readBlob("a/two.bin");
    ok("reads a Blob", back instanceof Blob);
    eq("keeps its bytes", await back.text(), "bytes");
    eq("reads a missing file as null", await backend.read("a/none.txt"), null);
    eq("reads a missing Blob as null", await backend.readBlob("a/none.txt"), null);
    await backend.write("a/empty.txt", "");
    eq("keeps an empty string", await backend.read("a/empty.txt"), "");
  }],
  ["replaces an existing row", async (backend) => {
    await backend.write("a/one.txt", "first");
    await backend.write("a/one.txt", "second");
    eq("the new content replaces the old", await backend.read("a/one.txt"), "second");
    eq("and there is one listing entry", (await backend.list("a")).length, 1);
  }],
  ["lists files and folders with kinds and sizes, sorted", async (backend) => {
    await backend.write("root/dir/b.txt", "bee");
    await backend.write("root/dir/a.txt", "ay");
    await backend.write("root/dir/sub/c.txt", "sea");
    const entries = await backend.list("root/dir");
    eq("names and kinds are sorted", entries.map((entry: any) => `${entry.name}:${entry.kind}`).join(","), "a.txt:file,b.txt:file,sub:dir");
    eq("paths join the folder", entries[0].path, "root/dir/a.txt");
    eq("sizes are the content lengths", entries.map((entry: any) => entry.size).join(","), "2,3,0");
    eq("folder sizes are zero", entries[2].size, 0);
    const root = await backend.list("root");
    eq("folders show above their files", root.map((entry: any) => `${entry.name}:${entry.kind}`).join(","), "dir:dir");
  }],
  ["exists and deletes files and folder prefixes", async (backend) => {
    await backend.write("root/dir/a.txt", "a");
    await backend.write("root/dir/sub/c.txt", "c");
    await backend.write("root/other.txt", "o");
    ok("a file exists", await backend.exists("root/dir/a.txt"));
    ok("a folder exists", await backend.exists("root/dir"));
    ok("a nested folder exists", await backend.exists("root/dir/sub"));
    ok("a missing path does not exist", !(await backend.exists("root/none")));
    await backend.delete("root/dir");
    ok("the folder's file is gone", !(await backend.exists("root/dir/a.txt")));
    ok("the nested file is gone", !(await backend.exists("root/dir/sub/c.txt")));
    ok("the folder is gone", !(await backend.exists("root/dir")));
    ok("the sibling stays", await backend.exists("root/other.txt"));
    await backend.delete("root/other.txt");
    ok("a single file deletes", !(await backend.exists("root/other.txt")));
  }],
];

const main = async (): Promise<void> => {
  eq("foldersOf lists every ancestor folder", JSON.stringify(foldersOf("a/b/c.txt")), JSON.stringify(["a", "a/b"]));
  eq("foldersOf has none for a top-level file", JSON.stringify(foldersOf("c.txt")), "[]");

  for (const [, run] of cases) {
    await run(new MemoryFilesBackend());
    await run(await modelBackend());
  }

  await modelBackend();
  let prepared = 0;
  const files = new ModelFilesBackend({ prepare: async (own) => { prepared += 1; await own.write("a/first.txt", "there"); } });
  const [listed, read] = await Promise.all([files.list("a"), files.read("a/first.txt")]);
  eq("the first reads wait for what the folder starts with", `${listed.length} ${read}`, "1 there");
  eq("which is written once", prepared, 1);
  const refused = new ModelFilesBackend({ prepare: async () => { throw new Error("no"); } });
  eq("a folder that could not be prepared still reads", await refused.read("a/first.txt"), "there");
  done();
};

main();
