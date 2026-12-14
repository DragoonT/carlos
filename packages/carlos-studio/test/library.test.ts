// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { configureHost } from "../host/index.js";
import { MemoryLibrary } from "../host/memory.js";
import { fetchPostStats, importerAvailable, importToLibrary, libraryHashFromUri, mediaItems, readTranscript, removeFromLibrary } from "../library.js";
import { MemoryBackend } from "./fixtures/memory-backend.ts";

const main = async (): Promise<void> => {
  const backend = new MemoryBackend();
  const library = new MemoryLibrary(backend, "social");
  configureHost({ files: backend, root: "social", config: { title: "Studio test", folders: ["social"] }, library });

  const file = new File(["hello studio"], "cover.png", { type: "image/png" });
  const uri = await importToLibrary(file);
  const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  const hash = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("").slice(0, 24);
  eq("an import lands under its 24-character content hash", uri, `file:///media/_library/${hash}.png`);
  ok("the file is written", backend.entries.has(`social/media/_library/${hash}.png`));
  eq("the hash comes back from the address", libraryHashFromUri(uri) ?? "", hash);
  eq("an address outside the library has no hash", String(libraryHashFromUri("file:///media/renders/a.png")), "null");

  const again = await importToLibrary(file);
  eq("the same bytes land at the same address", again, uri);
  eq("and write one binary", [...backend.entries.keys()].filter((key) => key.startsWith("social/media/_library/") && key.endsWith(".png")).length, 1);

  const items = await mediaItems();
  eq("the library lists one item", String(items.length), "1");
  eq("its address is the import's", items[0].uri ?? "", uri);
  eq("its hash is the import's", items[0].hash ?? "", hash);
  eq("its kind comes from the extension", items[0].kind ?? "", "image");
  eq("its size is the file's", String(items[0].size), String(file.size));

  backend.entries.set(`social/media/_library/${hash}.transcript.json`, JSON.stringify({ text: "hello", segments: [] }));
  const transcript = await readTranscript(hash);
  eq("a transcript sidecar reads back", transcript === null ? "" : String(transcript.text), "hello");
  eq("a missing transcript reads null", String(await readTranscript("missing")), "null");

  eq("an importer is never available", String(importerAvailable("yt-dlp")), "false");
  eq("post stats have no source", String(await fetchPostStats("https://example.com")), "null");

  const removed = await removeFromLibrary(hash);
  eq("removing deletes the binary, its sidecar and its transcript", String(removed), "3");
  eq("the library is empty", String((await mediaItems()).length), "0");
  done();
};

await main();
