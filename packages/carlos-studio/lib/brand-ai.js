/**
 * Brand kit AI formats, built on the generic ai-port layer. Exports: an AI
 * context block (markdown) and raw JSON. Imports: fenced/loose JSON from the
 * questionnaire prompt, plus direct JSON pastes.
 */

import { extractJson, buildImportPrompt, str, strList } from "./ai-port.js";

/** @import { BrandKit, BrandVoice } from "../types.ts" */

const list = (/** @type {unknown[] | undefined} */ arr) => (arr || []).filter(Boolean).join(", ");

/** @param {Partial<BrandKit> | null | undefined} kit */
export const exportBrandText = (kit) => {
  const id = kit?.identity || {};
  const voice = kit?.voice || /** @type {BrandVoice} */ ({});
  const colors = (kit?.colors || []).map((c) => `${c.name || "Color"}: ${c.value}`).join(", ");
  const fonts = (kit?.fonts || []).map((f) => `${f.role || "font"}: ${f.family}${f.weights?.length ? ` (${f.weights.join("/")})` : ""}`).join(", ");
  return `# Brand context

Use this brand information for everything you write or design for me.

- Handle: ${id.handle || "(not set)"}
- Name: ${id.name || "(not set)"}
- Bio: ${id.bio || "(not set)"}
- Mission: ${id.mission || "(not set)"}

Voice and tone: ${list(voice.tone) || "(not set)"}
Always: ${list(voice.do) || "(not set)"}
Never: ${list(voice.dont) || "(not set)"}

Colors: ${colors || "(not set)"}
Fonts: ${fonts || "(not set)"}

Match this voice exactly. Keep copy in my voice, not generic influencer speak.`;
};

/** @param {Partial<BrandKit> | null | undefined} kit */
export const exportBrandJson = (kit) => JSON.stringify({
  identity: kit?.identity || {},
  voice: kit?.voice || {},
  colors: kit?.colors || [],
  fonts: kit?.fonts || [],
}, null, 2);

const SCHEMA_EXAMPLE = `{
  "identity": { "handle": "@myhandle", "name": "My Brand", "bio": "One line about the account", "mission": "Why it exists" },
  "voice": { "tone": ["warm", "direct"], "do": ["short sentences"], "dont": ["corporate speak"] },
  "colors": [{ "name": "Ocean", "value": "#0e7490" }],
  "fonts": [{ "role": "heading", "family": "Archivo", "weights": [600, 800] }]
}`;

export const brandImportPrompt = () => buildImportPrompt({
  role: "a brand strategist helping a travel content creator define their brand",
  interview: "Interview me with a few short questions, one at a time: who the account is for, what feeling it delivers, how I naturally talk, and what visual mood fits.",
  schemaExample: SCHEMA_EXAMPLE,
  rules: [
    '"tone" is 3 to 5 lowercase words.',
    '"do" and "dont" are short imperative phrases.',
    '"colors" is 3 to 5 entries with real hex values that work on dark and light backgrounds.',
    '"fonts" is 1 to 3 Google Fonts with roles "heading", "body", or "accent".',
  ],
});

/** @param {unknown} raw */
const normalizeBrand = (raw) => {
  if (!raw || typeof raw !== "object") return null;
  const r = /** @type {Record<string, unknown>} */ (raw);
  /** @type {Partial<BrandKit>} */
  const kit = {};
  const id = /** @type {Record<string, unknown>} */ (r.identity || {});
  const identity = { handle: str(id.handle), name: str(id.name), bio: str(id.bio), mission: str(id.mission) };
  if (Object.values(identity).some(Boolean)) kit.identity = identity;

  const voiceRaw = /** @type {Record<string, unknown> | undefined} */ (r.voice);
  const voice = { tone: strList(voiceRaw?.tone), do: strList(voiceRaw?.do), dont: strList(voiceRaw?.dont) };
  if (voice.tone.length || voice.do.length || voice.dont.length) kit.voice = voice;

  const colors = (Array.isArray(r.colors) ? r.colors : [])
    .map((c) => {
      const cc = /** @type {Record<string, unknown> | undefined} */ (c);
      return { name: str(cc?.name) || "Color", value: str(cc?.value) };
    })
    .filter((c) => /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c.value));
  if (colors.length) kit.colors = colors;

  const fonts = (Array.isArray(r.fonts) ? r.fonts : [])
    .map((f) => {
      const ff = /** @type {Record<string, unknown> | undefined} */ (f);
      return {
        role: ["heading", "body", "accent"].includes(str(ff?.role)) ? str(ff?.role) : "heading",
        family: str(ff?.family),
        weights: (Array.isArray(ff?.weights) ? ff.weights : []).map(Number).filter((w) => w >= 100 && w <= 900),
      };
    })
    .filter((f) => f.family);
  if (fonts.length) kit.fonts = fonts;

  return Object.keys(kit).length ? kit : null;
};

/** @param {Partial<BrandKit>} kit */
const summarize = (kit) => {
  const out = [];
  if (kit.identity) out.push(`Identity: ${[kit.identity.handle, kit.identity.name].filter(Boolean).join(" / ") || "bio + mission"}`);
  if (kit.voice) out.push(`Voice: ${kit.voice.tone.join(", ") || `${kit.voice.do.length + kit.voice.dont.length} rules`}`);
  if (kit.colors) out.push(`Colors: ${kit.colors.map((c) => `${c.name} ${c.value}`).join(", ")}`);
  if (kit.fonts) out.push(`Fonts: ${kit.fonts.map((f) => `${f.family} (${f.role})`).join(", ")}`);
  return out;
};

export const BRAND_IMPORT_FORMATS = [
  {
    id: "json",
    label: "JSON",
    parse: (/** @type {string} */ text) => {
      const raw = extractJson(text);
      if (!raw) return { error: "No JSON object found. Paste the AI's full answer including the json code block." };
      const kit = normalizeBrand(raw);
      if (!kit) return { error: "The JSON parsed but contained no usable brand fields." };
      return { value: kit, preview: summarize(kit) };
    },
  },
];
