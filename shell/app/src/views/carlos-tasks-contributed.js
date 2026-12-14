/** @file Tasks' contributed section: one group per app, with its mark, its name and its open tasks. */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing, svg } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import { contributedWhen } from "../lib/tasks.js";

/** @import { Contributed } from "../models/contributed.js" */

/** @typedef {{ app: string, name: string, color: string, tasks: Contributed[] }} AppGroup */

/** @typedef {{ type: "toggle" | "open", id: string }} ContributedEvent */

const checkIcon = () => svg`<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7"></path></svg>`;

class TasksContributed extends View.props({
  groups: /** @type {import("@lightstart/light/types").TypeDefinition<AppGroup[]>} */ (T.array({ defaultValue: [] })),
}) {
  /** @param {Contributed} task */
  _box(task) {
    return html`
      <button slot="leading" type="button" class="tasks-box" aria-label=${t("tasks.duties.boxMark")} @click=${(/** @type {Event} */ event) => {
        event.stopPropagation();
        this.$emit("carlos-tasks-contributed", { type: "toggle", id: task.id });
      }}>${task.done ? checkIcon() : nothing}</button>
    `;
  }

  /** @param {Contributed} task */
  _row(task) {
    const when = contributedWhen(task.due);
    const hint = task.note !== null && task.note.length > 0 ? task.note : when;
    return html`
      <lc-list-row class=${task.done ? "done" : ""} label=${task.title} hint=${hint} @select=${() => this.$emit("carlos-tasks-contributed", { type: "open", id: task.id })}>
        ${this._box(task)}
        ${when.length > 0 && hint === when ? nothing : html`<span slot="trailing" class="tasks-tm">${when}</span>`}
      </lc-list-row>
    `;
  }

  /** @param {AppGroup} group */
  _group(group) {
    const mark = group.name.trim().slice(0, 1).toUpperCase();
    return html`
      <div class="tasks-contributed">
        <div class="tasks-contributed-head">
          <span class="tasks-appmark" style=${"background:" + (group.color.length > 0 ? group.color : "#475569")}>${mark}</span>
          <span class="tasks-contributed-name">${t("tasks.contributed.from", { app: group.name })}</span>
        </div>
        ${group.tasks.map((task) => this._row(task))}
      </div>
    `;
  }

  render() {
    if (this.groups.length === 0) return nothing;
    return html`${this.groups.map((group) => this._group(group))}`;
  }
}

View.register("carlos-tasks-contributed", TasksContributed);
