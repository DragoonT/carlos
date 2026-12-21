/**
 * @file `light carlos:check [folder] [--sleep] [--sizes]`: check one app folder against carlOS's
 * app rules, one OK or problem line each, writing nothing.
 */
import { join } from "node:path";
import { defineCommand } from "@lightstart/cli";
import { loadApiData } from "../../../lib/api-data.js";
import { checkApp } from "../../../lib/check.js";

export default defineCommand({
  description: "Check one app folder against carlOS's app rules",
  usage: "light carlos:check [folder] [--sleep] [--sizes]",
  args: {
    folder: { positional: true, default: ".", description: "The app folder (default: the current folder)" },
    sleep: { flag: true, description: "Open the bundle in headless Chromium and check it comes back after sleep" },
    sizes: { flag: true, description: "Open the bundle at phone and desktop sizes and fail on sideways scroll" },
  },
  run(ctx, { folder, sleep, sizes }) {
    const data = loadApiData(ctx.projectDir);
    return checkApp(folder, {
      wantsSleep: sleep,
      wantsSizes: sizes,
      scriptsDir: join(ctx.projectDir, "apps"),
      data,
      stdout: process.stdout,
      stderr: process.stderr,
    });
  },
});
