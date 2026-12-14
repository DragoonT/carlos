/**
 * Pure render functions for the inspector's template-mode panels: the
 * Template panel (the kind's variables to copy, the sample preview and its
 * list lengths, the pages the sample fills), the Page panel (a carousel
 * page's repeat and condition), the Data panel (a layer's condition and
 * binds) and the Repeat panel of a group. Every field list goes through
 * `<lc-form>`; every change is one document call.
 *
 * Shape of `ctx` (the `PanelCtx` the inspector builds once per render):
 *  {
 *    template, clip, selectedClip, timeline, project,
 *  }
 */
import { html } from "@lightstart/light/html";
import studioDoc from "../../controllers/studio-doc.js";
import studio from "../../controllers/studio.js";
import { renderVariableForm, varKey } from "../../lib/variable-form.js";
import { CLIP_TYPES } from "../../clips/index.js";
import { declaredVariables, isDeclaredPath } from "../../templates/doc/kind.js";
import { conditionPaths, parseExpr, placeholdersIn } from "../../templates/doc/markup.js";

/** @import { DocTemplateInfo, Layer, PanelCtx, TemplateBind, TemplateRepeat, VariableSpec } from "../../types.ts" */

const EXTRA_BIND_TARGETS = ["opacity", "box.x", "box.y", "rotation"];
const COUNTER_CHIPS = ["$n", "$page", "$pages", "$rest", "$total"];

/** @param {VariableSpec} v */
const labelOf = (v) => v.label || varKey(v);

/** @param {DocTemplateInfo} template */
const listVariables = (template) => template.variables.filter((v) => v.type === "list");

/**
 * A condition as one line of text, terms joined by `&`.
 * @param {unknown} condition
 */
const conditionText = (condition) => (Array.isArray(condition) ? condition.join(" & ") : typeof condition === "string" ? condition : "");

/**
 * A line of text as a condition: null when empty, one term, or every `&` term.
 * @param {unknown} text
 * @returns {string | string[] | null}
 */
const conditionOf = (text) => {
  const terms = String(text ?? "").split("&").map((t) => t.trim()).filter(Boolean);
  return !terms.length ? null : terms.length === 1 ? terms[0] : terms;
};

/** @param {string} text */
const copy = (text) => navigator.clipboard?.writeText(text).catch(() => {});

/** @param {string} path */
const chip = (path) => html`<lc-tag size="xs" clickable title="Copy {${path}}" @click=${() => copy(`{${path}}`)}>{${path}}</lc-tag>`;

/** @param {DocTemplateInfo} template */
const variableChips = (template) => html`
  <div class="insp-template-chips">
    ${template.variables.filter((v) => v.type !== "list").map((v) => chip(varKey(v)))}
    ${COUNTER_CHIPS.map(chip)}
  </div>
  ${listVariables(template).map((list) => html`
    <div class="insp-template-list">
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">In a repeat over ${varKey(list)}</span>
      <div class="insp-template-chips">${(list.itemSchema ?? []).map((field) => chip(varKey(field)))}</div>
    </div>
  `)}
`;

/**
 * The paths a layer reads that its kind does not declare.
 * @param {Layer} layer
 * @param {PanelCtx} ctx
 */
const undeclaredPaths = (layer, { template, timeline }) => {
  const kind = template ? studio.templateKind(template.kind) : null;
  if (!kind) return [];
  const vars = declaredVariables(kind);
  const parent = layer.parentId ? timeline?.layers.find((l) => l.id === layer.parentId) : null;
  const repeat = /** @type {TemplateRepeat | undefined} */ ((parent ?? layer).repeat);
  const row = repeat?.over ? { as: repeat.as || "item", list: vars.get(repeat.over.split(".")[0]) ?? null } : null;
  const binds = Object.values(/** @type {Record<string, TemplateBind>} */ (layer.bind ?? {}))
    .flatMap((b) => parseExpr(typeof b === "string" ? b : b.path ?? "")?.path.split("||").map((p) => p.trim()) ?? []);
  const texts = layer.type === "text" ? [...placeholdersIn(layer.text), ...(layer.spans ?? []).flatMap((s) => placeholdersIn(s.text))] : [];
  return [...new Set([...conditionPaths(layer.showIf), ...binds, ...texts])].filter((path) => !isDeclaredPath(vars, path, row));
};

/** @param {string[]} paths */
const undeclaredNote = (paths) => paths.length
  ? html`<div class="insp-template-warn">Not in this template's data: ${paths.join(", ")}</div>`
  : "";

/** @param {PanelCtx} ctx */
export const templatePanelBody = ({ template }) => {
  if (!template) return "";
  const doc = studioDoc;
  const lists = listVariables(template);
  const output = template.outputs.find((o) => o.name === template.output);
  return html`
    <div class="insp-template">
      <div class="text-xs text-muted">${template.kindName} template · ${output?.label ?? template.output}</div>
      <lc-switch size="sm" label="Preview with sample data" ?checked=${doc.templatePreviewOn}
        @change=${(/** @type {CustomEvent<{ checked: boolean }>} */ e) => doc.setTemplatePreview(e.detail.checked)}></lc-switch>
      ${!doc.templatePageShown && doc.templatePreviewOn ? html`<div class="insp-template-warn">This page does not show for the sample.</div>` : ""}
      ${lists.length ? renderVariableForm(
        lists.map((v) => ({ key: varKey(v), label: `${labelOf(v)} in the sample`, type: "number", min: 0, max: 60 })),
        doc.templateLengths,
        (key, value) => doc.setTemplateLength(key, Number(value)),
      ) : ""}
      <span class="text-[10px] uppercase tracking-wider text-muted font-semibold">Data, click to copy</span>
      ${variableChips(template)}
      <studio-template-fill-strip .templateId=${template.id} .output=${template.output}
        .lengths=${doc.templateLengths} .savedAt=${doc.savedAt}></studio-template-fill-strip>
    </div>
  `;
};

/** @param {PanelCtx} ctx */
export const pagePanelBody = ({ template, timeline }) => {
  if (!template || !timeline) return "";
  const doc = studioDoc;
  const page = /** @type {{ repeat?: { over?: string, per?: number, balance?: boolean }, showIf?: unknown }} */ (/** @type {unknown} */ (timeline));
  const values = { over: page.repeat?.over ?? "", per: page.repeat?.per ?? 1, balance: page.repeat?.balance !== false, showIf: conditionText(page.showIf) };
  const spec = [
    { key: "over", label: "Repeat this page over", type: "select", options: [{ label: "No repeat", value: "" }, ...listVariables(template).map((v) => ({ label: labelOf(v), value: varKey(v) }))] },
    ...(values.over ? [
      { key: "per", label: "Items per page", type: "number", min: 1, max: 30 },
      { key: "balance", label: "Balance the pages", type: "boolean" },
    ] : []),
    { key: "showIf", label: "Show this page when", type: "text", placeholder: "$multi", help: "Terms joined by &, such as items & !photo." },
  ];
  return renderVariableForm(spec, values, (key, value) => {
    if (key === "showIf") return doc.patchPageTemplate({ showIf: conditionOf(value) });
    const next = { ...values, [key]: value };
    doc.patchPageTemplate({ repeat: next.over ? { over: next.over, per: Math.max(1, Math.floor(Number(next.per) || 1)), balance: !!next.balance } : null });
  });
};

/**
 * The props a layer of this type may take a bind for.
 * @param {Layer} layer
 */
const bindTargets = (layer) => {
  const fields = /** @type {Array<{ key: string, label?: string }>} */ (/** @type {any} */ (CLIP_TYPES)[layer.type]?.fields ?? []);
  const keys = [...fields.map((f) => f.key), ...EXTRA_BIND_TARGETS].filter((key, i, all) => all.indexOf(key) === i && key !== "start" && key !== "duration");
  return keys.map((key) => ({ label: fields.find((f) => f.key === key)?.label ?? key, value: key }));
};

/** @param {PanelCtx} ctx */
export const dataPanelBody = (ctx) => {
  const { clip } = ctx;
  if (!ctx.template || !clip) return "";
  const doc = studioDoc;
  const binds = /** @type {Record<string, TemplateBind>} */ (clip.bind ?? {});
  const rows = Object.entries(binds).map(([prop, b]) => ({ prop, from: typeof b === "string" ? b : b.path ?? "" }));
  const spec = [
    { key: "showIf", label: "Show when", type: "text", placeholder: "photo", help: "Terms joined by &: a path, !path, path=value." },
    {
      key: "bind", label: "Take props from the data", type: "list",
      itemSchema: [
        { key: "prop", label: "Prop", type: "select", options: bindTargets(clip) },
        { key: "from", label: "From", type: "text", placeholder: "item.color||accent" },
      ],
    },
  ];
  return html`
    ${renderVariableForm(spec, { showIf: conditionText(clip.showIf), bind: rows }, (key, value) => {
      if (key === "showIf") return doc.updateClip(clip.id, { showIf: conditionOf(value) ?? undefined });
      const next = Object.fromEntries((/** @type {Array<{ prop?: string, from?: string }>} */ (value) ?? [])
        .filter((row) => row.prop && row.from)
        .map((row) => {
          const before = binds[/** @type {string} */ (row.prop)];
          return [row.prop, before && typeof before === "object" ? { ...before, path: row.from } : row.from];
        }));
      doc.updateClip(clip.id, { bind: Object.keys(next).length ? next : undefined });
    }, { addLabel: "Add a bind" })}
    ${undeclaredNote(undeclaredPaths(clip, ctx))}
  `;
};

/** @param {Layer} group @param {PanelCtx} ctx */
export const repeatPanelBody = (group, ctx) => {
  if (!ctx.template) return "";
  const doc = studioDoc;
  const repeat = /** @type {TemplateRepeat | undefined} */ (group.repeat);
  const step = repeat?.place?.step ?? {};
  const values = {
    over: repeat?.over ?? "", as: repeat?.as ?? "", max: repeat?.max ?? "", columns: repeat?.place?.columns ?? "",
    stepX: step.x ?? 0, stepY: step.y ?? 0, showIf: conditionText(group.showIf), keep: !!group.keep,
  };
  const spec = [
    { key: "over", label: "Repeat over", type: "select", options: [{ label: "No repeat", value: "" }, ...listVariables(ctx.template).map((v) => ({ label: labelOf(v), value: varKey(v) }))] },
    ...(values.over ? [
      { key: "as", label: "Item name", type: "text", placeholder: "item" },
      { key: "max", label: "At most", type: "number", min: 0, help: "The rest count as {$rest}." },
      { key: "columns", label: "Columns", type: "number", min: 0 },
      { key: "stepX", label: "Step across", type: "number", step: 0.005 },
      { key: "stepY", label: "Step down", type: "number", step: 0.005 },
    ] : []),
    { key: "showIf", label: "Show when", type: "text", placeholder: "items" },
    { key: "keep", label: "Keep as a group in the post", type: "boolean" },
  ];
  return html`
    ${renderVariableForm(spec, values, async (key, value) => {
      if (key === "showIf") return doc.updateClip(group.id, { showIf: conditionOf(value) ?? undefined });
      if (key === "keep") return doc.updateClip(group.id, { keep: value ? true : undefined });
      const next = { ...values, [key]: value };
      const whole = (/** @type {unknown} */ v) => (v === "" || v == null ? undefined : Math.max(0, Math.floor(Number(v) || 0)));
      /** @type {TemplateRepeat | undefined} */
      const nextRepeat = next.over ? {
        over: String(next.over),
        ...(next.as ? { as: String(next.as) } : {}),
        ...(whole(next.max) !== undefined ? { max: whole(next.max) } : {}),
        place: { step: { x: Number(next.stepX) || 0, y: Number(next.stepY) || 0 }, ...(whole(next.columns) ? { columns: whole(next.columns) } : {}) },
      } : undefined;
      await doc.updateClip(group.id, { repeat: nextRepeat });
      if (nextRepeat && !repeat) await doc.fitRepeatStep(group.id);
    })}
    ${repeat ? html`<lc-button size="xs" ghost icon="ruler" @click=${() => doc.fitRepeatStep(group.id)}>Fit the step to the row</lc-button>` : ""}
    ${undeclaredNote(undeclaredPaths(group, ctx))}
  `;
};

/** @param {PanelCtx} ctx */
export const instancePanelBody = ({ project }) => {
  if (!project?.templateId) return "";
  const doc = studioDoc;
  const kind = project.templateKind ? studio.templateKind(project.templateKind) : null;
  if (!kind) return html`<div class="insp-template-warn">Made from ${project.templateId}, a ${project.templateKind} template this app does not have.</div>`;
  return html`
    <div class="insp-template">
      <div class="text-xs text-muted">Made from the ${kind.name} template <strong>${project.templateId}</strong>.</div>
      <lc-button size="sm" border icon="layout-template" data-change-template @click=${() => doc.openModal("template-swap")}>Change template or inputs…</lc-button>
      <div class="flex gap-1">
        <lc-button size="xs" ghost icon="refresh-cw" @click=${() => doc.refillFromTemplate()}>Refill</lc-button>
        <lc-button size="xs" ghost icon="pencil" @click=${() => doc.editProjectTemplate()}>Edit the template</lc-button>
      </div>
    </div>
  `;
};
