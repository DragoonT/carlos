/**
 * Variable-driven forms: templates, snippets, proposals and design swaps all
 * describe their inputs as a `VariableSpec[]` and get a form for it.
 *
 * The spec-to-field translation is `@lightstart/form`. What is here is this
 * package's half: the media control those specs reach for, and the one-call
 * render the five fill modals use.
 *
 * Pure: no DOM lookups, no host. State and commits flow through the `values`
 * object and the `onChange(key, value)` callback.
 */
import { html } from "@lightstart/light/html";
import { variableDefaults, variableFields } from "@lightstart/form";
import "./media-field.js";

/** @import { VariableSpec } from "../types.ts" */

export { varDefault, varKey } from "@lightstart/form";
export { variableFields as toFormFields } from "@lightstart/form";

/**
 * A starting `values` map read from a spec's defaults, for a fresh fill modal.
 * @param {VariableSpec[]} spec
 */
export const initialValues = (spec) => variableDefaults(spec);

/**
 * Render an entire spec as a stacked form.
 *
 * @param {VariableSpec[]} spec
 * @param {Record<string, unknown>} values
 * @param {(key: string, value: any) => void} onChange
 * @param {import("@lightstart/form/types.ts").VariableFieldOptions} [opts]
 */
export const renderVariableForm = (spec, values, onChange, opts = {}) => html`
  <lc-form
    layout="stacked"
    .fields=${variableFields(spec, opts)}
    .data=${values || {}}
    @field-change=${(/** @type {CustomEvent} */ e) => onChange(e.detail.name, e.detail.value)}
  ></lc-form>
`;
