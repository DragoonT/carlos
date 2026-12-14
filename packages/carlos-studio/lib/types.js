/**
 * The shared shapes Studio's pure modules read, kept here so no module needs
 * a host package's type declarations.
 *
 * @typedef {import("@lightstart/form/types.ts").VariableSpec} VariableSpec
 * @typedef {import("@lightstart/form/types.ts").VariableFieldOptions} VariableFieldOptions
 */

/**
 * A content record as a content store reads and writes it: the universal
 * shape for file-backed resources. Most fields are optional because different
 * content types use different subsets.
 *
 * @typedef {object} ContentRecord
 * @property {string} [type]
 * @property {string} [body]
 * @property {string} [name]
 * @property {string} [title]
 * @property {string} [slug]
 * @property {Record<string, unknown>} [metadata]
 * @property {unknown} [key]
 */

/**
 * A variable a workspace template prompts for before it runs.
 *
 * @typedef {VariableSpec & {
 *   id: string,
 *   itemSchema?: TemplateVariable[],
 *   dataImporter?: string,
 * }} TemplateVariable
 */

export {};
