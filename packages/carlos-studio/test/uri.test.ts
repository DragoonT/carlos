// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { fileUriToPath, pathOfUri, pathToFileUri, uriOfPath } from "../uri.js";

const rows: Array<[string, string]> = [
  ["studio://today", "/"],
  ["studio://projects", "/"],
  ["studio://templates", "/templates"],
  ["templates://browse", "/templates"],
  ["studio://project/demo", "/project/demo"],
];

const main = (): void => {
  for (const [uri, path] of rows) eq(`${uri} names ${path}`, pathOfUri(uri) ?? "", path);

  eq("a project address round-trips", uriOfPath("/project/demo") ?? "", "studio://project/demo");
  eq("the templates address is canonical", uriOfPath("/templates") ?? "", "studio://templates");
  eq("the project list is canonical", uriOfPath("/") ?? "", "studio://today");

  for (const scheme of ["crm://deal/1", "planning://ideas", "series://x", "delivery://y", "insights://z", "todo://t", "library://asset/h", "social://post/p1", "studio://brand", "settings://project"]) {
    eq(`${scheme} is not routed`, String(pathOfUri(scheme)), "null");
    ok(`${scheme} has no path name`, uriOfPath(`/${scheme}`) === null);
  }
  eq("an unknown route has no address", String(uriOfPath("/other")), "null");

  eq("a media address lives under the root", fileUriToPath("file:///media/_library/a.png", "social"), "social/media/_library/a.png");
  eq("a project path names a media address", pathToFileUri("social/media/project/one/timeline.json", "social"), "file:///media/project/one/timeline.json");
  eq("the root itself is an empty address", pathToFileUri("social", "social"), "file:///");
  eq("a round trip keeps the address", pathToFileUri(fileUriToPath("file:///media/renders/a.mp4", "social"), "social"), "file:///media/renders/a.mp4");
  eq("a non-file address has no path", fileUriToPath("https://example.com/a.png", "social"), "");
  eq("a foreign path has no address", pathToFileUri("elsewhere/a.png", "social"), "");
  eq("an empty root converts nothing", fileUriToPath("file:///media/a.png", ""), "");
  done();
};

main();
