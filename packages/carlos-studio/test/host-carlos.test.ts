// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { base64Of, bytesOf, carlosFiles, granted, servedLevel } from "../host/carlos.js";

/** @param {Uint8Array} bytes @returns {string} */
const encode = (bytes) => base64Of(bytes);

/** @param {Record<string, Uint8Array>} files @param {{ served?: number, grants?: string[] }} [options] */
const fakeCarlos = (files, { served = 6, grants = ["files:documents"] } = {}) => /** @type {any} */ ({
  can: (name) => grants.includes(name),
  ready: Promise.resolve({ served }),
  async request(method, args = []) {
    if (method === "files.read") {
      const [options] = /** @type {[{ path: string, as?: string }]} */ (args);
      const bytes = files[options.path];
      if (bytes === undefined) throw new Error("missing");
      if (options.as === "bytes") return { data: encode(bytes) };
      return { text: new TextDecoder().decode(bytes) };
    }
    if (method === "files.write") {
      const [options] = /** @type {[{ path: string, text?: string, data?: string }]} */ (args);
      files[options.path] = options.data !== undefined ? bytesOf(options.data) : new TextEncoder().encode(options.text ?? "");
      return {};
    }
    if (method === "files.remove") {
      delete files[/** @type {string} */ (args[0])];
      return {};
    }
    if (method === "files.list") {
      const dir = /** @type {string} */ (args[0]);
      const prefix = `${dir.replace(/\/+$/, "")}/`;
      /** @type {Map<string, boolean>} */
      const entries = new Map();
      for (const path of Object.keys(files)) {
        if (!path.startsWith(prefix)) continue;
        const rest = path.slice(prefix.length);
        const slash = rest.indexOf("/");
        entries.set(slash < 0 ? rest : rest.slice(0, slash), slash >= 0);
      }
      return { entries: [...entries].map(([name, folder]) => ({ name, kind: folder ? "folder" : "file", size: 0, modified: 0 })) };
    }
    if (method === "files.stat") {
      const [options] = /** @type {[{ path: string }]} */ (args);
      return files[options.path] === undefined ? null : { size: files[options.path].length };
    }
    throw new Error(`unexpected ${method}`);
  },
});

const main = async () => {
  const files = /** @type {Record<string, Uint8Array>} */ ({
    "Documents/Posts/posts/one.md": new TextEncoder().encode("---\ntype: social-post\n---\n\nA post."),
    "Documents/Posts/posts/two.md": new TextEncoder().encode("---\ntype: social-post\n---\n\nAnother."),
    "Documents/Posts/posts/sub/three.md": new TextEncoder().encode("nested"),
    "Documents/Posts/media/pic.png": new Uint8Array([137, 80, 78, 71]),
  });
  const carlos = fakeCarlos(files);
  const backend = carlosFiles(carlos);

  eq("servedLevel reads the API level", await servedLevel(carlos), 6);
  ok("granted reads a permission", granted(carlos, "files:documents"));
  ok("granted refuses another", !granted(carlos, "files:videos"));

  eq("read returns text", await backend.read("Documents/Posts/posts/one.md"), "---\ntype: social-post\n---\n\nA post.");
  eq("read misses answer null", await backend.read("Documents/Posts/posts/none.md"), null);

  const blob = await backend.readBlob("Documents/Posts/media/pic.png");
  ok("readBlob returns bytes", blob !== null);
  eq("readBlob keeps the bytes", JSON.stringify([...new Uint8Array(await /** @type {Blob} */ (blob).arrayBuffer())]), JSON.stringify([137, 80, 78, 71]));
  eq("readBlob names the mime", /** @type {Blob} */ (blob).type, "image/png");
  eq("readBlob misses answer null", await backend.readBlob("Documents/Posts/media/none.png"), null);

  await backend.write("Documents/Posts/accounts/maya.md", "account text");
  eq("write stores text", new TextDecoder().decode(files["Documents/Posts/accounts/maya.md"]), "account text");

  await backend.write("Documents/Posts/media/new.png", new Blob([new Uint8Array([1, 2, 3])], { type: "image/png" }));
  eq("write stores a Blob as base64", encode(files["Documents/Posts/media/new.png"]), encode(new Uint8Array([1, 2, 3])));

  const listing = await backend.list("Documents/Posts/posts");
  eq("list maps the entries", listing.map((entry) => `${entry.name}:${entry.kind}`).join(","), "one.md:file,two.md:file,sub:dir");
  eq("list builds the paths", listing[0].path, "Documents/Posts/posts/one.md");

  eq("exists asks files.stat", await backend.exists("Documents/Posts/posts/one.md"), true);
  eq("exists answers false for a miss", await backend.exists("Documents/Posts/posts/none.md"), false);

  await backend.delete("Documents/Posts/posts/one.md");
  eq("delete removes the file", files["Documents/Posts/posts/one.md"], undefined);

  done();
};

await main();
