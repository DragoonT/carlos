/**
 * @file `light build` extended by carlOS: an app's build goes straight into the folder its record
 * names, with `files.json`; a look's asset paths become relative and its preview is drawn; a Light
 * app built under a base gets the script that turns a tab's `?__route=` back into a path; the
 * shell's page builds the apps it carries before the page is read. A folder whose app.json is not a
 * built kind is left to Light's own build.
 */
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { defineExtension } from "@lightstart/cli";
import type { BuildContext } from "@lightstart/build";
import { publishCarried } from "../../lib/carried.js";
import { readApp } from "../../lib/config.js";
import { filesJson } from "../../lib/files.js";
import { injectRoute, relativeHtml } from "../../lib/paths.js";
import { makePreview } from "../../lib/preview.js";

/** The ONNX Runtime files the creator apps' WASM loads, the SIMD threaded build and its JSEP/WebGPU variant. */
export const RUNTIME_FILES = Object.freeze([
  "ort-wasm-simd-threaded.wasm",
  "ort-wasm-simd-threaded.mjs",
  "ort-wasm-simd-threaded.jsep.wasm",
  "ort-wasm-simd-threaded.jsep.mjs",
]);

/**
 * The page's own origin serves ONNX Runtime's WASM to every app, at the version pinned in its
 * `package.json`, so it is read from the installed package here rather than committed twice.
 * @param {BuildContext} ctx
 */
const copyRuntime = (ctx: BuildContext): void => {
  // Only the shell's page ships the runtime; an app that depends on onnxruntime-web (Image) must not
  // carry 33 MB of it in its own bundle, which a bundle's 5 MB a file would refuse anyway.
  let name = "";
  try {
    name = String(JSON.parse(readFileSync(join(ctx.root, "package.json"), "utf8")).name ?? "");
  } catch {
    return;
  }
  if (name !== "carlos-os") return;
  const require = createRequire(join(ctx.root, "package.json"));
  let main: string;
  try {
    main = require.resolve("onnxruntime-web");
  } catch {
    return;
  }
  const packageRoot = dirname(dirname(main));
  const version = String(JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")).version);
  const prefix = `assets/runtime/onnxruntime/${version}/`;
  for (const name of RUNTIME_FILES) {
    const source = join(packageRoot, "dist", name);
    if (!existsSync(source)) throw new Error(`onnxruntime-web ${version} has no dist/${name}`);
    ctx.outputs.set(prefix + name, readFileSync(source));
  }
};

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
      api.steps.add({ name: "runtime", run: copyRuntime });
      return;
    }

    // The backend serves a bundle from files.json and answers index.html to a path; no static host does.
    api.options.hosting = false;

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
