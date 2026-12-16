/**
 * @file The tools pane: the tools the frame in front offers, a form drawn from a tool's schema, and
 * the answer it gave, with the site's raw answer behind a toggle. From the right edge on a phone,
 * docked at the right on an expanded desktop. It reads the tools controller's signals and calls
 * its methods; the clipboard write is this view's own.
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import apps from "../controllers/apps.js";
import system from "../controllers/system.js";
import tools from "../controllers/tools.js";
import windows from "../controllers/windows.js";
import carlos from "../controllers/carlos.js";
import { answerLines, failureWords, rawText } from "../lib/tool-answer.js";
import { formFields, labelOf } from "../lib/schema-form.js";
import { siteNameOf } from "../lib/tools-front.js";

/** @import { WebMcpTool } from "../../../backend/contract.ts" */
/** @import { Field } from "../lib/schema-form.js" */

/** @param {WebMcpTool} tool @returns {string} */
const titleOf = (tool) => {
  const title = tool.title.trim();
  return title.length > 0 && title !== tool.name ? title : labelOf(tool.name) || tool.name;
};

/**
 * The owner's name: its own, else its host, else its id.
 * @param {{ id: string, origin: string, name: string } | null} owner
 * @returns {string}
 */
const ownerNameOf = (owner) => {
  if (owner === null) return "";
  if (owner.name.length > 0) return owner.name;
  if (owner.origin.length > 0) return siteNameOf(owner.origin);
  return owner.id;
};

class ToolsPane extends View {
  /** @type {boolean} */
  _raw = false;
  /** @type {unknown} */
  _rawFor = null;
  /** @type {unknown} */
  _copiedFor = null;

  render() {
    const open = tools.paneOpen.value;
    const pull = Math.min(1, Math.max(0, tools.pull.value));
    if (!open && pull <= 0) return nothing;
    const dragging = !open && pull > 0;
    const docked = system.size.value === "expanded";
    const home = windows.front.value === null;
    const owner = tools.frontOwner.value;
    const ownerName = home ? t("tools.homeTitle") : ownerNameOf(owner);
    const selected = tools.selected.value;
    const answer = tools.answer.value;
    const body = answer !== null ? this._answer(answer, ownerName) : selected !== null ? this._form(selected, ownerName) : this._list(owner, ownerName, home);
    const foot = answer !== null ? this._answerFoot(answer) : selected !== null ? this._formFoot(selected, ownerName) : this._askFoot(ownerName, home);
    const translate = dragging ? "transform: translateX(" + String(Math.round((1 - pull) * 100)) + "%)" : "";
    return html`
      ${docked ? nothing : html`<div class="scrim" @click=${() => tools.closePane()}></div>`}
      <div class=${"tpane" + (docked ? " docked" : "") + (dragging ? " pulling" : "")} style=${translate} role="dialog" aria-modal=${!docked && open ? "true" : "false"} aria-label=${t("tools.title")}>
        <div class="pin">${body}</div>
        ${foot}
      </div>
    `;
  }

  /**
   * Ask Carlos at the list's foot: two requests made from the tools, and the field that opens his
   * typed request with this app or site as his context.
   * @param {string} ownerName
   * @param {boolean} home
   */
  _askFoot(ownerName, home) {
    const list = tools.paneTools.value;
    const suggestions = home
      ? [t("tools.suggest.brighter"), t("tools.suggest.status")]
      : list.slice(0, 2).map((tool) => titleOf(tool));
    const ask = (/** @type {string} */ text) => {
      tools.closePane();
      void carlos.ask(text);
    };
    return html`
      <div class="pask">
        ${suggestions.map((text) => html`<button type="button" class="sugg" @click=${() => ask(text)}>${text}</button>`)}
        <button type="button" class="askf" @click=${() => {
          tools.closePane();
          carlos.typeRequest();
        }}><lc-icon name="os-nav-mustache"></lc-icon><span>${home ? t("tools.ask") : t("tools.askAbout", { name: ownerName })}</span></button>
      </div>
    `;
  }

  /**
   * Whether the owner in front is one of carlOS's own apps.
   * @param {{ kind: "app" | "site", id: string }} owner
   * @returns {boolean}
   */
  _ownApp(owner) {
    return owner.kind === "app" && apps.shell.value.some((entry) => entry.id === owner.id);
  }

  /**
   * The caption under the owner's name.
   * @param {{ kind: "app" | "site", id: string }} owner
   * @param {number} count
   * @returns {string}
   */
  _caption(owner, count) {
    if (owner.kind === "site") return t("tools.caption.site", { n: count });
    if (this._ownApp(owner)) return t("tools.caption.app", { n: count });
    return t(owner.kind === "app" && apps.byId(owner.id) !== null ? "tools.caption.installed" : "tools.caption.other", { n: count });
  }

  /**
   * The list of the front frame's tools, carlOS's own at home, and what ran there.
   * @param {{ kind: "app" | "site", id: string, origin: string, name: string } | null} owner
   * @param {string} ownerName
   * @param {boolean} home
   */
  _list(owner, ownerName, home) {
    const list = tools.paneTools.value;
    return html`
      <div class="peye">${t("tools.title")}</div>
      <div class="ptitle">${ownerName.length > 0 ? ownerName : t("tools.title")}</div>
      ${home ? html`<div class="pcap">${t("tools.homeCaption")}</div>` : owner === null ? nothing : html`<div class="pcap">${this._caption(owner, list.length)}</div>`}
      ${list.length === 0
        ? html`<div class="empty">
            <div class="empty-hi">${owner !== null && owner.kind === "app" ? t("tools.noToolsApp") : t("tools.noToolsSite")}</div>
            <div class="pcap empty-cap">${t("tools.stillRead")}</div>
          </div>`
        : list.map((tool) => this._toolRow(tool))}
      ${this._ranSection(home ? null : owner)}
    `;
  }

  /** @param {number} at @returns {string} */
  _timeText(at) {
    const date = new Date(at);
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return hours + ":" + minutes;
  }

  /**
   * What ran on this owner, newest first, the last three.
   * @param {{ kind: "app" | "site", id: string, origin: string, name: string } | null} owner
   */
  _ranSection(owner) {
    const entries = tools.ranFor(owner).slice(0, 3);
    return html`
      <div class="ran">
        <div class="peye ran-eye">${t("tools.ran")}</div>
        ${entries.map(
          (entry) => html`<div class="ran-row">
            <span class="ran-time">${this._timeText(entry.at)}</span>
            <span class="ran-who">${entry.by === "carlos" ? t("tools.byCarlos") : t("tools.byYou")}</span>
            <span class="ran-tool">${entry.title.length > 0 ? entry.title : entry.tool}</span>
            <span class="ran-sum">${entry.summary}</span>
          </div>`,
        )}
      </div>
    `;
  }

  /** @param {WebMcpTool} tool */
  _toolRow(tool) {
    const description = tool.description.trim();
    const readOnly = tool.annotations.readOnly;
    const asks = !readOnly && tool.annotations.consequential;
    const what = readOnly ? t("tools.readsOnly") : asks ? t("tools.asks") : t("tools.changes");
    return html`
      <button type="button" class="tool" @click=${() => {
        this._raw = false;
        tools.select(tool);
      }}>
        <span class="grow">
          <span class="tn">${titleOf(tool)}</span>
          ${description.length === 0 ? nothing : html`<span class="td">“${description}”</span>`}
          <span class=${"tw" + (asks ? " asks" : "")}>${what}</span>
        </span>
        <lc-icon name="os-chevron" class="chev"></lc-icon>
      </button>
    `;
  }

  /** @param {string} ownerName */
  _back(ownerName) {
    return html`
      <button type="button" class="back" aria-label=${t("tools.back", { owner: ownerName.length > 0 ? ownerName : t("tools.title") })}
        @click=${() => {
          this._raw = false;
          this._rawFor = null;
          this._copiedFor = null;
          tools.back();
        }}>
        <lc-icon name="os-left"></lc-icon>
        <span>${ownerName}</span>
      </button>
    `;
  }

  /**
   * The form for a tool's input.
   * @param {WebMcpTool} tool
   * @param {string} ownerName
   */
  _form(tool, ownerName) {
    const form = formFields(tool.inputSchema);
    const values = tools.values.value;
    return html`
      ${this._back(ownerName)}
      <div class="ptitle item-title">${titleOf(tool)}</div>
      ${tool.description.trim().length === 0 ? nothing : html`<div class="quote">${tool.description.trim()}</div>`}
      ${"problem" in form
        ? html`<div class="form-problem">${t("tools.formProblem")}</div>`
        : form.fields.map((field) => this._field(field, values[field.name]))}
    `;
  }

  /**
   * One field of the form, named and marked required or optional.
   * @param {Field} field
   * @param {unknown} value
   */
  _field(field, value) {
    let control;
    if (field.kind === "switch") {
      control = html`<lc-switch ?checked=${Boolean(value)} aria-label=${field.label}
        @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ event) => tools.setValue(field.name, event.detail.checked)}></lc-switch>`;
    } else if (field.kind === "choice") {
      const options = (field.options ?? []).map((option) => ({ value: option, label: option }));
      control = html`<lc-select class="field-input" aria-label=${field.label} .options=${options}
        .value=${value === undefined || value === null ? "" : String(value)}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => tools.setValue(field.name, String(event.detail.value))}></lc-select>`;
    } else {
      const numeric = field.kind === "number" || field.kind === "integer";
      control = html`<lc-input class="field-input" type=${numeric ? "number" : "text"} aria-label=${field.label}
        .value=${value === undefined || value === null ? "" : String(value)}
        .min=${numeric ? field.min ?? null : null}
        .max=${numeric ? field.max ?? null : null}
        .step=${field.kind === "integer" ? 1 : null}
        @input=${(/** @type {CustomEvent<{ value: string }>} */ event) => tools.setValue(field.name, event.detail.value)}></lc-input>`;
    }
    return html`
      <div class="ff">
        <div class="fl"><span>${field.label}</span><span>${field.required ? t("tools.required") : t("tools.optional")}</span></div>
        ${control}
        ${field.description === undefined || field.description.length === 0 ? nothing : html`<div class="hint">${field.description}</div>`}
      </div>
    `;
  }

  /** @param {WebMcpTool} tool @param {string} ownerName */
  _formFoot(tool, ownerName) {
    const valid = "fields" in formFields(tool.inputSchema);
    return html`
      <div class="pfoot">
        <span class="pfnote">${t("tools.foot", { owner: ownerName })}</span>
        <button type="button" class="solid" ?disabled=${!valid || tools.busy.value} @click=${() => void tools.runSelected()}>${titleOf(tool)}</button>
      </div>
    `;
  }

  /**
   * The answer, or the failure's plain words.
   * @param {{ result: import("../../../backend/contract.ts").WebMcpResult, tool: WebMcpTool }} answer
   * @param {string} ownerName
   */
  _answer(answer, ownerName) {
    const { result, tool } = answer;
    if (result.status !== "completed") {
      const words = failureWords(/** @type {{ status: "error" | "timeout" | "gone", error?: unknown }} */ (result), ownerName);
      return html`
        ${this._back(ownerName)}
        <div class="ptitle item-title">${titleOf(tool)}</div>
        <div class="errbox">${t(words.key, words.values)}</div>
      `;
    }
    const lines = answerLines(result.output);
    const headline = lines.kind === "rows" ? "…" : titleOf(tool);
    return html`
      ${this._back(ownerName)}
      <div class="ptitle item-title">${headline}</div>
      <div class="result">${this._lines(lines)}</div>
      ${this._rawSection(result.output, result)}
    `;
  }

  /** @param {ReturnType<typeof answerLines>} lines */
  _lines(lines) {
    if (lines.kind === "rows") {
      return lines.rows.map((row) => html`<div class="rrow"><span class="k">${row.key}</span><span>${row.value}</span></div>`);
    }
    if (lines.kind === "table") {
      return html`
        <div class="table-wrap">
          <table class="answer-table">
            <thead><tr>${lines.columns.map((column) => html`<th>${column}</th>`)}</tr></thead>
            <tbody>
              ${lines.rows.map((row) => html`<tr>${row.map((cell) => html`<td>${cell}</td>`)}</tr>`)}
            </tbody>
          </table>
          ${lines.more > 0 ? html`<div class="hint">${t("tools.moreRows", { n: lines.more })}</div>` : nothing}
        </div>
      `;
    }
    return html`<p class="answer-text">${lines.text}</p>`;
  }

  /**
   * The site's raw answer, behind a toggle, with Copy.
   * @param {string} output
   * @param {unknown} result
   */
  _rawSection(output, result) {
    const raw = rawText(output);
    const open = this._raw && this._rawFor === result;
    const copied = this._copiedFor === result;
    return html`
      <button type="button" class="raw" aria-expanded=${open ? "true" : "false"} @click=${() => {
        this._raw = !open;
        this._rawFor = result;
      }}>
        <span>${t("tools.raw")}</span>
        <lc-icon name="os-chevron" class=${"raw-chev" + (open ? " open" : "")}></lc-icon>
      </button>
      ${open
        ? html`
            <pre class="rawtext">${raw}</pre>
            <div class="raw-acts">
              <button type="button" class="copy" @click=${() => {
                this._copiedFor = result;
                const clip = navigator.clipboard;
                if (clip !== undefined) void clip.writeText(raw).catch(() => undefined);
              }}>${copied ? t("tools.copied") : t("tools.copy")}</button>
            </div>
          `
        : nothing}
    `;
  }

  /** @param {{ result: import("../../../backend/contract.ts").WebMcpResult, tool: WebMcpTool }} answer */
  _answerFoot(answer) {
    if (answer.result.status === "completed") return nothing;
    return html`
      <div class="pfoot">
        <button type="button" class="solid" ?disabled=${tools.busy.value} @click=${() => void tools.runSelected()}>${t("tools.tryAgain")}</button>
      </div>
    `;
  }
}

View.register("carlos-tools-pane", ToolsPane);
