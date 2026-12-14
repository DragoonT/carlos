// node-only
import { done, eq, eqn, ok } from "@lightstart/test/assert.ts";
import { signal } from "@lightstart/light/signals";
import { adminConfig, canRedo, canUndo, files } from "../host/index.js";
import { runningExtensions } from "@lightstart/app";
import {
  contentChanged,
  contentIndexChanged,
  extensionsChanged,
  invalidateLibraryThumbnail,
  libraryAssets,
  libraryThumbnailInvalidated,
  onChange,
  resourceReverted,
  setLibraryAssets,
  undoChanged,
  workspaceOpened,
} from "../host/signals.js";

{
  const source = signal(1);
  const seen: number[] = [];
  const stop = onChange(source, (value) => seen.push(value));
  eqn("onChange: does not call immediately", seen.length, 0);
  source.value = 2;
  eqn("onChange: calls on a change", seen.length, 1);
  eqn("onChange: carries the new value", seen[0], 2);
  source.value = 2;
  eqn("onChange: a same value is not a change", seen.length, 1);
  stop();
  source.value = 3;
  eqn("onChange: the returned function stops it", seen.length, 1);
}

{
  let calls = 0;
  let payload: { path?: string | null, uri?: string, deleted?: boolean } | null = null;
  const stop = contentChanged.on((value) => {
    calls++;
    payload = value;
  });
  files.changed.value = files.changed.peek() + 1;
  eqn("contentChanged: follows files.changed", calls, 1);
  eq("contentChanged: carries the old shape, an empty occurrence", JSON.stringify(payload), "{}");
  stop();
}

{
  const entry = { path: "social/post.md", slug: "post", frontmatter: { type: "post" } };
  contentIndexChanged.value = [entry];
  const seen: (typeof contentIndexChanged extends { value: infer V } ? V : never)[] = [];
  const previous = contentIndexChanged.peek();
  const stop = onChange(contentIndexChanged, (value) => seen.push(value));
  eqn("contentIndexChanged: does not call immediately", seen.length, 0);
  files.changed.value = files.changed.peek() + 1;
  eqn("contentIndexChanged: follows files.changed", seen.length, 1);
  eqn("contentIndexChanged: keeps the entries", seen[0].length, 1);
  eq("contentIndexChanged: the same entry", seen[0][0].slug, "post");
  ok("contentIndexChanged: publishes a new array", seen[0] !== previous);
  contentIndexChanged.value = [];
  eqn("contentIndexChanged: a direct write is a change", seen.length, 2);
  stop();
}

{
  const start = undoChanged.peek();
  const seen: number[] = [];
  const stop = onChange(undoChanged, (value) => seen.push(value));
  eqn("undoChanged: does not call immediately", seen.length, 0);
  canUndo.value = !canUndo.value;
  eqn("undoChanged: follows canUndo", seen.length, 1);
  eqn("undoChanged: moves forward with canUndo", undoChanged.peek(), start + 1);
  canRedo.value = !canRedo.value;
  eqn("undoChanged: follows canRedo", seen.length, 2);
  eqn("undoChanged: moves forward with canRedo", undoChanged.peek(), start + 2);
  stop();
}

{
  const seen: Array<{ newMode?: string | null }> = [];
  const stop = workspaceOpened.on((value) => seen.push(value));
  adminConfig.value = { title: "Admin", folders: ["social"], tools: {} };
  eqn("workspaceOpened: fires when adminConfig loads", seen.length, 1);
  eq("workspaceOpened: has the old payload shape", String(seen[0]?.newMode), "null");
  adminConfig.value = { title: "Admin again", folders: ["social"], tools: {} };
  eqn("workspaceOpened: fires once", seen.length, 1);
  stop();
}

{
  const seen: (readonly string[])[] = [];
  const stop = onChange(extensionsChanged, (value) => seen.push(value));
  eqn("extensionsChanged: does not call immediately", seen.length, 0);
  runningExtensions.value = ["studio"];
  eqn("extensionsChanged: follows runningExtensions", seen.length, 1);
  eq("extensionsChanged: carries the names", seen[0].join(","), "studio");
  runningExtensions.value = ["studio", "social"];
  eqn("extensionsChanged: follows a later start", seen.length, 2);
  eq("extensionsChanged: carries the new names", seen[1].join(","), "studio,social");
  stop();
}

{
  const asset = { source: "library", uri: "file:///media/_library/a.png", kind: "image" };
  setLibraryAssets([asset]);
  eqn("libraryAssets: the setter publishes", libraryAssets.peek().length, 1);
  eq("libraryAssets: the row it published", String(libraryAssets.peek()[0]?.uri), "file:///media/_library/a.png");
  const seen: string[] = [];
  const stop = libraryThumbnailInvalidated.on((value) => seen.push(value.uri));
  invalidateLibraryThumbnail("file:///media/_library/a.png");
  eq("libraryThumbnailInvalidated: the helper emits the uri", seen.join(","), "file:///media/_library/a.png");
  stop();
}

{
  const seen: string[] = [];
  const stop = resourceReverted.on((value) => seen.push(value.uri));
  resourceReverted.emit({ uri: "studio://project/demo" });
  eq("resourceReverted: is the timeline event, re-exported", seen.join(","), "studio://project/demo");
  stop();
}

done();
