/**
 * @file `light carlos:catalogue`: regenerate the carlOS catalogue from every apps/<id>/app.json,
 * run from the carlOS repository's root.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { defineCommand } from "@lightstart/cli";
import { loadApiData } from "../../../lib/api-data.js";
import { CatalogueError, writeCatalogue } from "../../../lib/catalogue.js";

const isCarlosRoot = (projectDir: string): boolean => {
  const manifest = join(projectDir, "package.json");
  if (!existsSync(manifest) || !existsSync(join(projectDir, "apps"))) return false;
  try {
    const raw = JSON.parse(readFileSync(manifest, "utf8"));
    return raw !== null && typeof raw === "object" && raw.name === "carlos";
  } catch {
    return false;
  }
};

export default defineCommand({
  description: "Regenerate the carlOS app catalogue, table and files.json",
  usage: "light carlos:catalogue",
  run(ctx) {
    if (!isCarlosRoot(ctx.projectDir)) {
      process.stderr.write("light carlos:catalogue: this command is for the carlOS catalogue; run it from the carlOS repository's root\n");
      return 1;
    }
    try {
      const data = loadApiData(ctx.projectDir);
      const count = writeCatalogue(ctx.projectDir, data);
      process.stdout.write(`${count} app(s) in the catalogue\n`);
      return 0;
    } catch (error) {
      if (error instanceof CatalogueError) {
        process.stderr.write(error.message + "\n");
        return 1;
      }
      throw error;
    }
  },
});
