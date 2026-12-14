/**
 * The `media` variable's control: a library URI picked with
 * `<library-uri-field>`, which knows the workspace and what a media reference
 * looks like. Registered under `media-uri`, so a spec declaring `media` draws
 * it wherever a form draws that field.
 *
 * Side-effect module: importing it once is the registration.
 */
import { registerFormFieldRenderer } from "@lightstart/components/form/field-renderers.js";

registerFormFieldRenderer("media-uri", (field, value, onChange, html) => html`
  <library-uri-field
    name=${field.name}
    .value=${value ?? ""}
    accept=${field.accept || ""}
    placeholder=${field.placeholder || ""}
    @change=${(/** @type {CustomEvent<{ value?: unknown }>} */ e) => onChange(e.detail?.value)}
  ></library-uri-field>
`);
