/**
 * @file `light carlos:deps release [version] [--manifest <url-or-path>] [folder]` and
 * `light carlos:deps local [--carlos <dir>] [--light <dir>] [folder]`: rewrite an app's `@carlos/*`
 * and `@lightstart/*` dependencies to a carlOS release's tarball URLs or to local `link:` paths.
 */
import { resolve } from "node:path";
import { defineCommand } from "@lightstart/cli";
import {
  applyLocalFolder,
  applyReleaseFolder,
  defaultManifestUrl,
  DepsError,
  findCarlosCheckout,
  loadManifest,
} from "../../../lib/deps.js";

const VERSION = /^v?\d+\.\d+\.\d+$/;

/** What applyReleaseFolder and applyLocalFolder answer. */
interface DepsResult {
  changes: { field: string; name: string; from: string; to: string }[];
  workspaceChanges: string[];
}

const printChanges = (result: DepsResult): void => {
  for (const change of result.changes) {
    process.stdout.write(`  ${change.field} ${change.name}: ${change.from} -> ${change.to}\n`);
  }
  if (result.changes.length === 0) process.stdout.write("  package.json: no dependency changes\n");
  for (const change of result.workspaceChanges) process.stdout.write(`  ${change}\n`);
  process.stdout.write("run pnpm install\n");
};

export default defineCommand({
  description: "Point an app's @carlos/* and @lightstart/* dependencies at a release or local checkouts",
  usage:
    "light carlos:deps release [version] [--manifest <url-or-path>] [folder]\n" +
    "       light carlos:deps local [--carlos <dir>] [--light <dir>] [folder]",
  args: {
    mode: { positional: true, required: true, choices: ["release", "local"], description: "release or local" },
    first: { positional: true, description: "release: VERSION (or the folder); local: the folder" },
    folder: { positional: true, description: "The app folder (default: the current folder)" },
    manifest: { description: "release: a release.json URL or local path (default: the release's on GitHub)" },
    carlos: { description: "local: the carlOS checkout (default: the nearest parent with LIGHT and packages/carlos-host)" },
    light: { description: "local: the Light checkout (default: LIGHT_DIR or <carlOS>/../light)" },
  },
  async run(ctx, args) {
    try {
      if (args.mode === "release") {
        let version: string | undefined;
        let folderArg = ".";
        if (args.first !== undefined && VERSION.test(args.first)) {
          version = args.first.replace(/^v/, "");
          folderArg = args.folder ?? ".";
        } else if (args.first !== undefined) {
          if (args.folder !== undefined) throw new DepsError(`unexpected argument: ${args.folder}`);
          folderArg = args.first;
        }
        const folder = resolve(ctx.cwd, folderArg);
        const manifest = await loadManifest(args.manifest ?? defaultManifestUrl(version), { cwd: ctx.cwd });
        const result = applyReleaseFolder({ folder, manifest });
        printChanges(result);
        return 0;
      }
      if (args.folder !== undefined) throw new DepsError(`unexpected argument: ${args.folder}`);
      const folder = resolve(ctx.cwd, args.first ?? ".");
      const carlosDir = args.carlos !== undefined ? resolve(ctx.cwd, args.carlos) : findCarlosCheckout(folder);
      if (carlosDir === null) {
        throw new DepsError(
          `--carlos is required outside a carlOS checkout (no LIGHT and packages/carlos-host above ${folder})`,
        );
      }
      const lightDir =
        args.light !== undefined
          ? resolve(ctx.cwd, args.light)
          : ctx.env.LIGHT_DIR !== undefined && ctx.env.LIGHT_DIR !== ""
            ? resolve(ctx.cwd, ctx.env.LIGHT_DIR)
            : resolve(carlosDir, "..", "light");
      const result = applyLocalFolder({ folder, carlosDir, lightDir });
      printChanges(result);
      return 0;
    } catch (error) {
      if (error instanceof DepsError) {
        process.stderr.write(`light carlos:deps: ${error.message}\n`);
        return 1;
      }
      throw error;
    }
  },
});
