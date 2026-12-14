/**
 * Making a carousel template into projects: the carousel itself plus one
 * Image project per designed card, so its slides point at projects the person
 * can open and edit in Image. The carousel is written by
 * `format/carousel.js`, its cards as plain `kind: "image"` projects.
 */

import BUILTINS from "../data/builtin-templates.js";
import KINDS from "../data/template-kinds.js";
import { docFromModule } from "./doc/library.js";
import { kindData } from "./doc/kind.js";
import { fillTemplate, MAX_REF_DEPTH } from "./doc/fill.js";
import { defaultCrop, pagesOf, projectOf } from "../format/carousel.js";
import { FORMAT } from "../format/validate-core.js";
import { slugifyName } from "./lib.js";

/** @import { FilesBackend } from "../host/types.ts" */
/** @import { TemplateDoc, TemplatePage, TemplateResolved, Timeline } from "../types.ts" */

/** @typedef {{ fs: FilesBackend, root?: string, media?: string, carouselRoot?: string, templateId: string, inputs?: Record<string, unknown>, name?: string, slug?: string }} MakeProjectsArgs */

/** @param {unknown} value @returns {Record<string, unknown>} */
const isRecord = (value) => (value !== null && typeof value === "object" && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {FilesBackend} fs @param {string} path @param {string} text */
const writeText = async (fs, path, text) => {
  await fs.write(path, text);
};

/** @param {FilesBackend} fs @param {string} path */
const exists = async (fs, path) => fs.exists(path).catch(() => false);

/** @param {Timeline} page */
const titleOfPage = (page) => {
  for (const layer of page.layers || []) {
    const text = typeof layer.text === "string" ? layer.text : "";
    const line = text.split("\n").map((part) => part.trim()).find(Boolean);
    if (line) return line.replace(/\s+/g, " ").slice(0, 80);
  }
  return "";
};

/** @param {TemplatePage} page @returns {"1:1" | "4:5"} */
const shapeOfPage = (page) => {
  const meta = isRecord(/** @type {unknown} */ (page.meta));
  const width = Number(meta["width"]) || 0;
  const height = Number(meta["height"]) || 0;
  return width > 0 && Math.abs(width - height) < 1 ? "1:1" : "4:5";
};

/** @param {FilesBackend} fs @param {string} base */
const freeSlug = async (fs, base) => {
  if (!(await exists(fs, base))) return base;
  for (let index = 2; index < 1000; index += 1) {
    const candidate = `${base}-${String(index)}`;
    if (!(await exists(fs, candidate))) return candidate;
  }
  return `${base}-${Date.now()}`;
};

/** @param {string} id @returns {TemplateResolved | null} */
const resolveBuiltin = (id) => {
  const module = BUILTINS.find((entry) => entry.manifest.id === id);
  if (!module) return null;
  const kind = KINDS.find((entry) => entry.id === module.manifest.kind) ?? null;
  return { doc: docFromModule(module), kind, data: (inputs) => (kind ? kindData(kind, inputs) : inputs ?? {}) };
};

/**
 * The template filled with the projects its pages reference resolved too.
 * @param {TemplateDoc} doc
 * @param {Record<string, unknown>} data
 * @param {import("../types.ts").TemplateKind} kind
 * @returns {import("../types.ts").TemplateFillResult}
 */
const fillWithRefs = (doc, data, kind) => {
  /** @type {Map<string, TemplateResolved | null>} */
  const found = new Map();
  let filled = fillTemplate(doc, data, { kind, outputs: ["feed"], resolve: (id) => found.get(id) ?? null });
  for (let round = 0; round < MAX_REF_DEPTH; round += 1) {
    const load = filled.missing.filter((id) => !found.has(id));
    if (!load.length) break;
    for (const id of load) found.set(id, resolveBuiltin(id));
    filled = fillTemplate(doc, data, { kind, outputs: ["feed"], resolve: (id) => found.get(id) ?? null });
  }
  return filled;
};

/**
 * A carousel template filled into a carousel and its designed cards. The
 * carousel lives in `<root>/Carousels/<slug>`, each card in its own Image
 * project under `<root>/<media>/<slug>/card-<n>`.
 * @param {MakeProjectsArgs} args
 */
export const makeProjectsFromTemplate = async ({ fs, root = "Pictures", media = "Projects", carouselRoot, templateId, inputs = {}, name, slug }) => {
  const resolved = resolveBuiltin(templateId);
  if (!resolved) throw new Error(`unknown template "${templateId}"`);
  const { doc, kind } = resolved;
  if (!kind) throw new Error(`the template "${templateId}" has no kind`);
  if (kind.creates !== "carousel") throw new Error(`"${templateId}" makes ${kind.creates ?? "slides"}, not a carousel`);

  const baseData = kindData(kind, inputs);
  const prepared = kind.prepare ? { ...baseData, ...(await kind.prepare(baseData, {})) } : baseData;
  const filled = fillWithRefs(doc, prepared, kind);
  const output = filled.outputs.feed;
  if (!output?.pages?.length) throw new Error(filled.warnings.join("; ") || `"${templateId}" filled no carousel pages`);

  const title = String(name || doc.manifest.name || templateId).trim() || "Carousel";
  const cardsRoot = `${root}/${media}`;
  const carouselsRoot = carouselRoot || `${root}/Carousels`;
  const baseSlug = slug ? String(slug) : slugifyName(title);
  const chosen = await freeSlug(fs, `${carouselsRoot}/${baseSlug}`);
  const carouselSlug = chosen.slice(carouselsRoot.length + 1);
  const now = new Date().toISOString();

  /** @type {Array<{ slug: string, name: string, path: string }>} */
  const cards = [];
  const pages = output.pages;
  for (const [index, page] of pages.entries()) {
    const cardSlug = `${carouselSlug}/card-${String(index + 1)}`;
    const cardPath = `${cardsRoot}/${cardSlug}`;
    const cardName = titleOfPage(page) || `${title} ${String(index + 1)}`;
    const project = {
      version: FORMAT,
      slug: cardSlug,
      name: cardName,
      kind: "image",
      templateId,
      templateKind: kind.id,
      templateOutput: "feed",
      templateInputs: inputs,
      createdAt: now,
      updatedAt: now,
    };
    await writeText(fs, `${cardPath}/project.json`, `${JSON.stringify(project, null, 2)}\n`);
    await writeText(fs, `${cardPath}/timeline.json`, `${JSON.stringify(page, null, 2)}\n`);
    cards.push({ slug: cardSlug, name: cardName, path: cardPath });
  }

  const shape = shapeOfPage(pages[0]);
  const projectFields = isRecord(prepared["project"]);
  const slides = cards.map((card, index) => ({
    id: `slide-${String(index + 1)}`,
    source: { project: `${cardsRoot}/${card.slug}`, name: card.name, kind: /** @type {"image"} */ ("image") },
    crop: defaultCrop(),
    alt: card.name,
    ...(index === 0 ? { cover: true } : {}),
  }));
  const carousel = {
    slug: carouselSlug,
    name: title,
    shape,
    caption: typeof projectFields["caption"] === "string" ? projectFields["caption"] : "",
    slides,
    created: Date.now(),
    updated: Date.now(),
    project: { ...projectFields, version: FORMAT },
  };
  await writeText(fs, `${carouselsRoot}/${carouselSlug}/project.json`, `${JSON.stringify(projectOf(carousel), null, 2)}\n`);
  await writeText(fs, `${carouselsRoot}/${carouselSlug}/pages.json`, `${JSON.stringify(pagesOf(carousel), null, 2)}\n`);

  return {
    carousel: { slug: carouselSlug, name: title, path: `${carouselsRoot}/${carouselSlug}`, uri: `studio://project/${carouselSlug}` },
    cards,
    paths: {
      carousel: `${carouselsRoot}/${carouselSlug}`,
      cards: cards.map((card) => card.path),
    },
    carouselObject: carousel,
  };
};
