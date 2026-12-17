// node-only
import { done, eq } from "@lightstart/test/assert.ts";
import { fetchLibraryBlob, libraryMediaUrl } from "../render/library-media.js";

const main = async (): Promise<void> => {
  eq("a library source is served at /.carlos/media/<hash>", libraryMediaUrl("/library/5bcb23c11287f953537ffbbd"), "/.carlos/media/5bcb23c11287f953537ffbbd");
  eq("a project asset is not one", libraryMediaUrl("assets/clip.mp4"), null);
  eq("nor a page's own address", libraryMediaUrl("/library/../secret"), null);
  const asked: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string) => {
    asked.push(url);
    return new Response(new Blob(["video"]), { status: 200 });
  }) as typeof fetch;
  try {
    const blob = await fetchLibraryBlob("/library/abc123");
    eq("its bytes come from the app origin", asked.join(","), "/.carlos/media/abc123");
    eq("as a Blob", await blob?.text(), "video");
    eq("and nothing is fetched for another source", String(await fetchLibraryBlob("assets/x.png")), "null");
    eq("the fetch was asked once", asked.length, 1);
  } finally {
    globalThis.fetch = realFetch;
  }
  done();
};

await main();
