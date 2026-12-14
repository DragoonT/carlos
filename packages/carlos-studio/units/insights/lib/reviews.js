/**
 * The weekly review notes, markdown records under `reviews/` at the
 * workspace root. A note keeps the old frontmatter (`type: review`, `week`)
 * and its body, so an existing workspace opens unchanged.
 */
import { listDir, readText } from "../../../social/lib/storage.js";
import { parseMarkdown } from "../../../lib/markdown.js";
import { noteWeek, readSections } from "./review-note.js";
import { REVIEWS_DIR } from "./paths.js";

/** @import { ReviewEntry } from "../types.ts" */

/**
 * Every review note, newest slug first, with the week each belongs to and its
 * three written sections.
 * @param {(day: string) => string} startOf the start of the week holding a day
 * @param {number} [limit]
 * @returns {Promise<ReviewEntry[]>}
 */
export const loadReviews = async (startOf, limit = 12) => {
  const files = (await listDir(REVIEWS_DIR))
    .filter((entry) => entry.kind === "file" && entry.name.endsWith(".md"))
    .sort((a, b) => (a.name < b.name ? 1 : -1))
    .slice(0, limit);
  /** @type {ReviewEntry[]} */
  const out = [];
  for (const file of files) {
    const path = `${REVIEWS_DIR}/${file.name.replace(/\.md$/, "")}`;
    const source = await readText(`${path}.md`);
    if (source === null) continue;
    const record = parseMarkdown(source);
    if (record.type !== "review") continue;
    out.push({
      path,
      title: typeof record.title === "string" ? record.title : file.name.replace(/\.md$/, ""),
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : null,
      week: noteWeek({ week: record.week, path }, startOf),
      sections: readSections(String(record.body || "")),
    });
  }
  return out;
};
