import { listProjects, listRenders, projectRenderUri, projectUri } from "../timeline/ops.js";

/** @import { MediaItem, RenderEntry } from "../types.ts" */

/** @param {RenderEntry} r */
const renderOutputName = (r) => {
  if (r.hasMp4) return { name: "output.mp4", ext: "mp4", mimeType: "video/mp4", kind: "video" };
  if (r.hasOutputPng) return { name: "output.png", ext: "png", mimeType: "image/png", kind: "image" };
  if (r.hasOutputJpg) return { name: "output.jpg", ext: "jpg", mimeType: "image/jpeg", kind: "image" };
  if (r.hasOutputWebp) return { name: "output.webp", ext: "webp", mimeType: "image/webp", kind: "image" };
  if (r.hasPng) return { name: "poster.png", ext: "png", mimeType: "image/png", kind: "image" };
  return null;
};

/** @param {string} id */
const renderTimestamp = (id) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2})-(\d{2})-(\d{2})/.exec(id);
  if (!m) return id;
  return `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}Z`;
};

/**
 * Every project's finished renders as picker rows, and a disabled row for each
 * project that has none yet, which opens the project.
 * @param {{ fs: any, open?: (uri: string) => void }} args
 * @returns {Promise<MediaItem[]>}
 */
export const listRenderRows = async ({ fs, open = () => {} }) => {
  const projects = await listProjects({ fs });
  /** @type {MediaItem[]} */
  const entries = [];
  for (const p of projects) {
    const renders = await listRenders({ slug: p.slug, fs });
    const valid = [];
    for (const r of renders) {
      const out = renderOutputName(r);
      if (!out) continue;
      const ts = renderTimestamp(r.id);
      valid.push({
        source: "render",
        uri: projectRenderUri(p.slug, r.id, out.name),
        name: `${p.name || p.slug} · ${out.ext.toUpperCase()}`,
        title: `${p.name || p.slug} · ${out.ext.toUpperCase()}`,
        kind: out.kind,
        ext: out.ext,
        size: r.size || 0,
        mimeType: out.mimeType,
        projectSlug: p.slug,
        projectName: p.name || p.slug,
        renderId: r.id,
        width: r.width,
        height: r.height,
        createdAt: ts,
        sortKey: ts,
      });
    }
    if (!valid.length)
      entries.push({
        source: "project",
        projectSlug: p.slug,
        projectName: p.name || p.slug,
        title: p.name || p.slug,
        kind: p.kind === "image" ? "image" : "video",
        disabled: true,
        hint: "Open the project to render it",
        mark: { icon: "clapperboard", label: "Needs render" },
        open: () => open(projectUri(p.slug)),
        sortKey: ` ${p.updatedAt || ""}`,
      });
    else
      entries.push(...valid);
  }

  entries.sort((a, b) => {
    if (a.disabled !== b.disabled) return a.disabled ? 1 : -1;
    return (b.sortKey || "") < (a.sortKey || "") ? -1 : 1;
  });

  return entries;
};
