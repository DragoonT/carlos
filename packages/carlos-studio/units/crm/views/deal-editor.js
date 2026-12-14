import { html } from "@lightstart/light/html";
import { defineComponent } from "@lightstart/light";
import T from "@lightstart/light/types";
import { dialogs } from "../../../host/index.js";
import { open } from "../../../uri.js";
import crm from "../controllers/crm.js";
import { pickPerson, savePerson } from "../seams.js";
import { DEAL_FORMAT_LABELS, DEAL_FORMATS, DEAL_STAGE_LABELS, DEAL_STAGES } from "../lib/deals.js";

/** @import { Prop } from "../../../types.ts" */
/** @import { Deal } from "../types.ts" */
/** @import { FormField } from "@lightstart/components/types.ts" */

const SAVE_DELAY_MS = 400;

const CURRENCIES = ["BRL", "USD", "EUR"];

const PROPOSAL_STATUSES = [
  { value: "", label: "Not started" },
  { value: "draft", label: "Draft" },
  { value: "sent", label: "Sent" },
  { value: "replied", label: "Replied" },
  { value: "declined", label: "Declined" },
];

/**
 * One deal as a form: who it is with, the stage, what it pays, the format, the
 * next step and its date, the brief and notes. Its contact is a person from
 * People: the picker chooses one, and a new or edited contact is saved back
 * into Deals' own source. Each edit saves through `crm.saveDeal`.
 */
export default defineComponent({
  tag: "crm-deal-editor",
  style: true,
  props: {
    id: "",
    deal: /** @type {Prop<Deal | null>} */ (T.object({ attribute: false, defaultValue: null })),
    missing: false,
    busy: false,
    _current: /** @type {Prop<Deal | null>} */ (T.object({ reactive: false, defaultValue: null })),
    _dirty: T.boolean({ reactive: false, defaultValue: false }),
    _timer: T.number({ reactive: false, defaultValue: 0 }),
  },

  connected() {
    this.$own(() => void this.flush());
    return this._load();
  },

  /** @param {{ changedProps: Map<string, unknown> }} args */
  willUpdate({ changedProps }) {
    if (changedProps.has("id") && this.id !== this.deal?.id) return this._load();
  },

  async _load() {
    await this.flush();
    const deal = this.id ? await crm.getDeal(this.id) : null;
    this._current = deal;
    this.deal = deal;
    this.missing = !deal;
  },

  /** @returns {FormField[]} */
  _fields() {
    return [
      { name: "title", label: "Title", type: "text", required: true, placeholder: "2 reels a month, 3 months" },
      { name: "brand", label: "Brand", type: "text" },
      { name: "stage", label: "Stage", type: "select", options: DEAL_STAGES.map((stage) => ({ value: stage, label: DEAL_STAGE_LABELS[stage] })) },
      { name: "value", label: "Value", type: "number", min: 0, step: 50 },
      { name: "currency", label: "Currency", type: "select", options: CURRENCIES },
      { name: "barter", label: "Barter", type: "checkbox", checkboxLabel: "Paid in kind, not in money" },
      { name: "format", label: "Format", type: "select", options: DEAL_FORMATS.map((format) => ({ value: format, label: DEAL_FORMAT_LABELS[format] })) },
      { name: "nextText", label: "Next step", type: "text", placeholder: "Counter with 10%" },
      { name: "nextDate", label: "Next step on", type: "date" },
      { name: "brief", label: "Brief", type: "textarea", rows: 5, placeholder: "What they want, what you promised" },
      { name: "proposalStatus", label: "Proposal", type: "select", options: PROPOSAL_STATUSES },
      { name: "body", label: "Notes", type: "textarea", rows: 5, placeholder: "What they asked for, what you agreed" },
    ];
  },

  /** @returns {Record<string, unknown>} */
  _data() {
    const deal = this._current;
    if (!deal) return {};
    return { ...deal, nextDate: deal.next.date, nextText: deal.next.text };
  },

  /** @param {string} name @param {unknown} value */
  edit(name, value) {
    if (!this._current) return;
    let next = /** @type {Deal} */ (this._current);
    if (name === "nextDate") next = { ...next, next: { ...next.next, date: String(value ?? "") } };
    else if (name === "nextText") next = { ...next, next: { ...next.next, text: String(value ?? "") } };
    else next = /** @type {Deal} */ ({ ...next, [name]: value });
    this._current = next;
    this._dirty = true;
    clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this.flush(), SAVE_DELAY_MS);
  },

  /** @param {string} name @param {string} value */
  editContact(name, value) {
    if (!this._current) return;
    this._current = { ...this._current, contact: { ...this._current.contact, [name]: value } };
    this._dirty = true;
    clearTimeout(this._timer);
    this._timer = window.setTimeout(() => this.flush(), SAVE_DELAY_MS);
  },

  async flush() {
    clearTimeout(this._timer);
    const current = this._current;
    if (!current || !this._dirty) return current;
    this._dirty = false;
    return crm.saveDeal(current);
  },

  async _pick() {
    const picked = await pickPerson().catch(() => []);
    const person = picked[0];
    if (!person) {
      dialogs.message("Nobody was picked. People may not be available here.", { kind: "info" });
      return;
    }
    if (!this._current) return;
    this._current = {
      ...this._current,
      contact: { id: person.id, name: person.name, email: person.emails[0] ?? this._current.contact.email },
      brand: this._current.brand || person.name,
    };
    this._dirty = true;
    await this.flush();
    this.deal = this._current;
  },

  async _saveToPeople() {
    const contact = this._current?.contact;
    if (!contact || !contact.name.trim()) {
      dialogs.message("Give the contact a name first.", { kind: "warning" });
      return;
    }
    try {
      await savePerson({ ...(contact.id ? { id: contact.id } : {}), name: contact.name, tels: [], emails: contact.email ? [contact.email] : [] });
      dialogs.message(`${contact.name} is saved in People.`, { kind: "info" });
    } catch (error) {
      dialogs.message(error instanceof Error ? error.message : String(error), { kind: "error" });
    }
  },

  async _delete() {
    const deal = this._current;
    if (!deal) return;
    if (!(await dialogs.confirm(`Delete "${deal.title}"?`, { confirmLabel: "Delete" }))) return;
    clearTimeout(this._timer);
    this._dirty = false;
    this._current = null;
    this.deal = null;
    await crm.deleteDeal(deal.id);
    await open("crm://deals");
  },

  /** @param {Deal} deal */
  _renderContact(deal) {
    return html`
      <lc-card icon="user" heading="Contact" data-contact>
        <div class="crm-contact-fields">
          <lc-input label="Name" .value=${deal.contact.name} data-contact-name
            @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this.editContact("name", e.detail.value)}></lc-input>
          <lc-input type="email" label="Email" .value=${deal.contact.email} data-contact-email
            @input=${(/** @type {CustomEvent<{ value: string }>} */ e) => this.editContact("email", e.detail.value)}></lc-input>
        </div>
        <div class="crm-contact-actions">
          <lc-button size="sm" icon="users" data-pick-contact @click=${() => this._pick()}>Choose from People</lc-button>
          <lc-button size="sm" ghost icon="user-plus" data-save-contact @click=${() => this._saveToPeople()}>Save to People</lc-button>
        </div>
        <p class="crm-muted">Pick the brand's contact from People. Saving writes the card into Deals' own People source.</p>
      </lc-card>
    `;
  },

  render() {
    const deal = this.deal;
    if (!deal)
      return html`
        <div class="crm-editor-page">
          ${this.missing ? html`<lc-empty-state icon="briefcase" title="This deal is gone" description="It was deleted or never saved.">
            <lc-button size="sm" @click=${() => open("crm://deals")}>Back to deals</lc-button>
          </lc-empty-state>` : ""}
        </div>
      `;
    return html`
      <div class="crm-editor-page">
        <div class="crm-editor-actions">
          <lc-button size="sm" ghost icon="arrow-left" @click=${() => open("crm://deals")}>Deals</lc-button>
          <span class="crm-editor-spacer"></span>
          <lc-button size="sm" ghost icon="trash-2" data-delete ?disabled=${this.busy} @click=${() => this._delete()}>Delete</lc-button>
        </div>
        <div class="crm-editor-grid">
          <lc-card class="crm-editor-card">
            <lc-form layout="stacked" .fields=${this._fields()} .data=${this._data()}
              @field-change=${(/** @type {CustomEvent<{ name: string, value: unknown }>} */ e) => this.edit(e.detail.name, e.detail.value)}></lc-form>
          </lc-card>
          <div class="crm-editor-side">
            ${this._renderContact(this._current ?? deal)}
          </div>
        </div>
      </div>
    `;
  },
});
