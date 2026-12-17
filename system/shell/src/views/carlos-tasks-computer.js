/**
 * @file Tasks' paired computer section: the computer's name, its sync line, and each lightcode
 * project as a group with its tasks (tick, title, due, mark, kind); a link opens the browser.
 */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing, svg } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";

/** @import { ComputerProject, ComputerTask } from "../lib/computer-tasks.js" */

/** @typedef {{ type: "toggle", id: string } | { type: "open", link: string }} ComputerEvent */

const checkIcon = () => svg`<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path d="M5 12.5l4.5 4.5L19 7"></path></svg>`;

class TasksComputer extends View.props({
  paired: T.boolean({ defaultValue: false }),
  host: T.string({ defaultValue: "" }),
  status: T.string({ defaultValue: "" }),
  groups: /** @type {import("@lightstart/light/types").TypeDefinition<ComputerProject[]>} */ (T.array({ defaultValue: [] })),
  online: T.boolean({ defaultValue: false }),
  error: T.string({ defaultValue: "" }),
}) {
  /** @param {ComputerTask} task */
  _box(task) {
    return html`
      <button slot="leading" type="button" class="tasks-box" aria-label=${task.done ? t("tasks.duties.boxDone") : t("tasks.duties.boxMark")}
        ?disabled=${!this.online} @click=${(/** @type {Event} */ event) => {
          event.stopPropagation();
          if (!this.online) return;
          this.$emit("carlos-tasks-computer", { type: "toggle", id: task.id });
        }}>${task.done ? checkIcon() : nothing}</button>
    `;
  }

  /** @param {ComputerTask} task */
  _row(task) {
    const link = task.link.length > 0;
    return html`
      <lc-list-row class=${task.done ? "done" : ""} ?static=${!link} label=${task.title}
        @select=${() => {
          if (link) this.$emit("carlos-tasks-computer", { type: "open", link: task.link });
        }}>
        ${this._box(task)}
        <span slot="trailing" class="tasks-tm tasks-computer-meta">
          ${task.due.length > 0 ? html`<span>${task.due}</span>` : nothing}
          ${task.mark.length > 0 ? html`<span class="tasks-computer-mark">${task.mark}</span>` : nothing}
          ${task.kind.length > 0 ? html`<span class="tasks-computer-kind">${task.kind}</span>` : nothing}
        </span>
      </lc-list-row>
    `;
  }

  /** @param {ComputerProject} group */
  _group(group) {
    return html`
      <div class="tasks-computer-project">
        <div class="tasks-computer-project-name">${group.name}</div>
        ${group.open.map((task) => this._row(task))}
        ${group.done.map((task) => this._row(task))}
      </div>
    `;
  }

  render() {
    if (!this.paired) return nothing;
    return html`
      <div class="tasks-computer">
        <div class="tasks-computer-head">
          <span class="tasks-computer-name">${this.host}</span>
          ${this.status.length > 0 ? html`<span class="tasks-computer-status">${this.status}</span>` : nothing}
        </div>
        ${this.error.length > 0 ? html`<div class="tasks-error tasks-computer-error">${this.error}</div>` : nothing}
        ${this.groups.map((group) => this._group(group))}
      </div>
    `;
  }
}

View.register("carlos-tasks-computer", TasksComputer);
