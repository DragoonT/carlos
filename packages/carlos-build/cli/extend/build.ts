/**
 * @file `light build` extended by carlOS: an app's build goes straight into the folder its record
 * names, with `files.json`; a look's asset paths become relative and its preview is drawn; a Light
 * app built under a base gets the script that turns a tab's `?__route=` back into a path; the
 * shell's page builds the apps it carries before the page is read. A folder whose app.json is not a
 * built kind is left to Light's own build.
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineExtension } from "@lightstart/cli";
import type {} from "@lightstart/build";
import { publishCarried } from "../../lib/carried.js";
import { readApp } from "../../lib/config.js";
import { filesJson } from "../../lib/files.js";
import { injectRoute, relativeHtml } from "../../lib/paths.js";
import { makePreview } from "../../lib/preview.js";

export default defineExtension("build", {
  args: {
    apps: { default: "", description: "Build the page's carried apps from this folder, resolved against the root (the shell's page: ../../apps)" },
  },
  setup(_ctx, args, api) {
    const root = api.options.root;
    const app = readApp(root);
    if (app === null) {
      if (args.apps !== "" && !existsSync(resolve(root, "app.json"))) {
        const sourceDir = resolve(root, args.apps);
        api.steps.before("page", {
          name: "carried",
          async run() {
            await publishCarried({ root, sourceDir });
          },
        });
      }
      return;
    }

    if (resolve(api.options.outDir) === resolve(root, ".deployed") && app.entry !== "") {
      api.options.outDir = resolve(root, app.entry);
      api.options.flat = true;
    }

    if (app.kind === "lockscreen" || app.kind === "home") {
      api.steps.add({
        name: "relative",
        run(ctx) {
          const html = ctx.outputs.get("index.html");
          if (typeof html === "string") ctx.outputs.set("index.html", relativeHtml(html));
        },
      });
      api.steps.add({
        name: "preview",
        async run(ctx) {
          await makePreview({ root, preview: app.preview, query: app.previewQuery, outputs: ctx.outputs });
        },
      });
    }

    if (app.kind === "light") {
      api.steps.add({
        name: "route",
        run(ctx) {
          if (ctx.base === "" || ctx.base === "/") return;
          const html = ctx.outputs.get("index.html");
          if (typeof html === "string") ctx.outputs.set("index.html", injectRoute(html, ctx.base));
        },
      });
    }

    api.steps.add({
      name: "files",
      run(ctx) {
        ctx.outputs.set("files.json", filesJson(app.version, ctx.outputs).json);
      },
    });
  },
});
