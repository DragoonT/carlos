/**
 * Deals' demo workspace, kept in its `file` model when carlOS's files are not
 * available. When carlOS grants `files:documents`, `seams.js` writes the
 * person's `Documents/Deals` folder instead; otherwise it keeps its markdown
 * records in the model under this origin and seeds a small demo.
 */
import { serializeMarkdown } from "@carlos/studio/lib/markdown.js";

/** @param {number} days @returns {string} */
const day = (days) => {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};

/**
 * Write the demo records under `root` when the workspace is empty: two deals
 * at different stages and a media kit the person can send.
 * @param {{ write: (path: string, content: string) => Promise<void>, list: (dir: string) => Promise<unknown[]> }} backend
 * @param {string} root
 * @returns {Promise<void>}
 */
export const seedDemo = async (backend, root) => {
  const existing = await backend.list(`${root}/deals`);
  if (existing.length > 0) return;
  const now = new Date().toISOString();
  /** @param {string} path @param {Record<string, unknown>} record */
  const write = (path, record) => backend.write(`${root}/${path}.md`, serializeMarkdown(record));

  await write("deals/visit-rio", {
    type: "deal",
    id: "deal_rio",
    title: "Two reels for Visit Rio",
    brand: "Visit Rio",
    contact: { id: "", name: "", email: "" },
    stage: "lead",
    value: 2400,
    currency: "BRL",
    barter: false,
    format: "reel",
    next: { date: day(5), text: "Send the media kit" },
    brief: "Two reels: the beaches locals go to, and a sunrise run.",
    accountId: "",
    proposalStatus: "draft",
    closedAt: null,
    paidAt: null,
    createdAt: day(-6),
    updatedAt: now,
    body: "They asked for a proposal by the end of the week.",
  });

  await write("deals/surf-school", {
    type: "deal",
    id: "deal_surf",
    title: "A carousel for Surf School",
    brand: "Surf School",
    contact: { id: "person_tom", name: "Tom", email: "tom@surf.school" },
    stage: "negotiating",
    value: 1200,
    currency: "BRL",
    barter: false,
    format: "carousel",
    next: { date: day(0), text: "Counter with 10%" },
    brief: "Five slides: the beginner's first wave.",
    accountId: "",
    proposalStatus: "sent",
    closedAt: null,
    paidAt: null,
    createdAt: day(-12),
    updatedAt: now,
    body: "Barter for a two-night stay was turned down; they will pay.",
  });

  await write("branding/media-kit", {
    type: "media-kit",
    id: "media-kit",
    title: "Media kit",
    name: "Maya Makes",
    handle: "maya.makes",
    tagline: "Weekend trips around Rio, made at home",
    description: "I make short videos about the beaches, trails and cheap eats around Rio, mostly on weekends.",
    rates: [
      { id: "rate-1", label: "Reel", price: 1800 },
      { id: "rate-2", label: "Carousel", price: 1200 },
      { id: "rate-3", label: "Story set", price: 600 },
    ],
    currency: "BRL",
    highlights: ["Rio", "beaches", "trails"],
    numbers: { followers: 1974, reach: 46200, engagement: 0.041, best: 21400 },
    collaborations: "auto",
    updatedAt: now,
    body: "",
  });
};
