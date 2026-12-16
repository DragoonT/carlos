/**
 * @file What Carlos asks before an action that cannot be undone, in the words the face shows and the
 * voice says: who a message goes to, as the phone found them, the question ("Text Ana Souza?"), and
 * for a tool an app or site offers, its own title and who offers it ("From Phone", "From
 * example.com, not carlOS").
 */
import { t } from "@lightstart/i18n";

/** @import { ToolSource } from "@carlos/ai" */

/**
 * Who a message goes to: the contact's name, else the number, else what the person said.
 * @param {unknown} input
 * @returns {string}
 */
export const recipientOf = (input) => {
  const fields = typeof input === "object" && input !== null && !Array.isArray(input) ? /** @type {Record<string, unknown>} */ (input) : {};
  return String(fields["name"] ?? fields["number"] ?? fields["to"] ?? "");
};

/** @param {ToolSource | undefined} source @returns {boolean} */
const offered = (source) => source !== undefined && source.kind !== "built-in";

/** @param {string} name @returns {string} */
const readable = (name) => name.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim() || name;

/** @param {string} origin @returns {string} */
const hostOf = (origin) => {
  try {
    return new URL(origin).host;
  } catch {
    return origin.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split("/")[0]?.replace(/^[^@]*@/, "") ?? "";
  }
};

/** @param {string} tool @param {ToolSource} source @returns {string} */
const toolQuestion = (tool, source) => {
  const title = source.title.trim().length > 0 ? source.title.trim() : readable(tool);
  const asked = title.replace(/[.!?]+$/, "").trim() || title;
  const value = t("carlos.askTool", { title: asked });
  return value === "carlos.askTool" ? asked + "?" : value;
};

/**
 * Who offers a tool: carlOS's own app by name, or a site or untrusted app by its origin's host, with
 * "not carlOS" so the person knows it is not the phone's own.
 * @param {ToolSource} source
 * @param {string} [appName]
 * @returns {string}
 */
export const confirmFrom = (source, appName = "") => {
  if (source.kind === "app" && source.trusted) {
    const name = appName.trim().length > 0 ? appName.trim() : source.id;
    const value = t("carlos.fromApp", { app: name });
    return value === "carlos.fromApp" ? "From " + name : value;
  }
  const host = hostOf(source.origin) || source.id;
  const value = t("carlos.fromOther", { host });
  return value === "carlos.fromOther" ? "From " + host + ", not carlOS" : value;
};

/**
 * The question for a pending action, the face's headline and what Carlos says.
 * @param {string} tool
 * @param {unknown} input
 * @param {ToolSource} [source]
 * @returns {string}
 */
export const confirmHeadline = (tool, input, source) => {
  if (offered(source) && source !== undefined) return toolQuestion(tool, source);
  if (tool === "send_message") {
    const value = t("carlos.textWho", { name: recipientOf(input) });
    return value === "carlos.textWho" ? "Text " + recipientOf(input) + "?" : value;
  }
  const value = t("carlos.confirm");
  return value === "carlos.confirm" ? "Confirm" : value;
};

/**
 * The line the voice says for a confirmation: the headline, and for an offered tool who offers it.
 * @param {string} tool
 * @param {unknown} input
 * @param {ToolSource} [source]
 * @param {string} [appName]
 * @returns {string}
 */
export const confirmSpeech = (tool, input, source, appName = "") => {
  const headline = confirmHeadline(tool, input, source);
  if (!offered(source) || source === undefined) return headline;
  const from = confirmFrom(source, appName);
  const value = t("carlos.confirmSpeech", { headline, from });
  return value === "carlos.confirmSpeech" ? headline + " " + from : value;
};
