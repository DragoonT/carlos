/**
 * Generic AI import/export plumbing for typed documents. Any view can offer
 * "Export for AI" (a context block) and "Import from AI" (a questionnaire
 * prompt whose answer is a fenced JSON object). The parsing is defensive:
 * fenced block first, then the first balanced object anywhere in the paste.
 * Pair with <studio-ai-import-modal> for the UI.
 */

/**
 * @param {string} text
 * @returns {any | null}
 */
export const extractJson = (text) => {
  const src = String(text || "");
  const candidates = [];
  const fence = src.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) candidates.push(fence[1]);
  const start = src.indexOf("{");
  if (start >= 0) {
    let depth = 0;
    for (let i = start; i < src.length; i++)
      if (src[i] === "{") depth++;
      else if (src[i] === "}" && --depth === 0) {
        candidates.push(src.slice(start, i + 1));
        break;
      }

  }
  for (const c of candidates)
    try { return JSON.parse(c.trim()); } catch {}
  return null;
};

/**
 * Build a copy-paste prompt that makes any AI answer with a fenced JSON
 * object matching the given schema example.
 *
 * @param {{ role: string, interview: string, schemaExample: string, rules?: string[] }} opts
 */
export const buildImportPrompt = ({ role, interview, schemaExample, rules = [] }) => `You are ${role}.

${interview} If I have already given you this information in this conversation, skip the interview.

When you have enough, reply with ONLY a fenced json code block, no other text, exactly matching this shape:

\`\`\`json
${schemaExample}
\`\`\`
${rules.length ? `\nRules: ${rules.join(" ")}` : ""}`;

export const str = (/** @type {unknown} */ v) => (typeof v === "string" ? v.trim() : "");
export const strList = (/** @type {unknown} */ v) => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);
