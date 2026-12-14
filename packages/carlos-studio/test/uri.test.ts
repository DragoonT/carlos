// node-only
import { done, eq, ok } from "@lightstart/test/assert.ts";
import { fileUriToPath, pathOfUri, pathToFileUri, uriOfPath } from "../uri.js";

const rows: Array<[string, string]> = [
  ["studio://today", "/studio"],
  ["studio://projects", "/studio/projects"],
  ["studio://templates", "/studio/templates"],
  ["templates://browse", "/studio/templates"],
  ["studio://brand", "/studio/brand"],
  ["studio://positioning", "/studio/positioning"],
  ["studio://project/demo", "/studio/project/demo"],
  ["settings://project", "/studio/settings"],
  ["social://", "/social"],
  ["social://posts", "/social"],
  ["social://accounts", "/social/accounts"],
  ["social://calendar", "/social/calendar"],
  ["social://comments", "/social/comments"],
  ["social://messages", "/social/messages"],
  ["social://experiments", "/social/experiments"],
  ["social://post/p1", "/social/post/p1"],
  ["social://account/a1", "/social/account/a1"],
  ["social://experiment/e1", "/social/experiment/e1"],
];

const main = (): void => {
  for (const [uri, path] of rows) eq(`${uri} names ${path}`, pathOfUri(uri) ?? "", path);

  eq("a project address round-trips", uriOfPath("/studio/project/demo") ?? "", "studio://project/demo");
  eq("a post address round-trips", uriOfPath("/social/post/p1") ?? "", "social://post/p1");
  eq("an account address round-trips", uriOfPath("/social/account/a1") ?? "", "social://account/a1");
  eq("an experiment address round-trips", uriOfPath("/social/experiment/e1") ?? "", "social://experiment/e1");
  eq("the templates address is canonical", uriOfPath("/studio/templates") ?? "", "studio://templates");
  eq("the social root is canonical", uriOfPath("/social") ?? "", "social://");
  eq("today is canonical", uriOfPath("/studio") ?? "", "studio://today");
  eq("settings names its address", uriOfPath("/studio/settings") ?? "", "settings://project");

  for (const scheme of ["crm://deal/1", "planning://ideas", "series://x", "delivery://y", "insights://z", "todo://t", "library://asset/h"]) {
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
