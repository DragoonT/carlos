/**
 * @file Carlos's face: the assistant's surface in the home's ground and ink, rising from the bar.
 * It shows the state of the turn the controller holds, and its Send, Change, Cancel, Undo, Keep,
 * Start again, Run it again and Go on from here are the controller's methods. While a turn works
 * the face gives way to the strip and the edge (carlos-strip, carlos-edge); it comes back for
 * confirm, done, stopped and error, where its lines can be corrected in place. The microphone is
 * this view's own (attach/carlos-voice.js), since the controller touches no page.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import carlos from "../controllers/carlos.js";
import carry from "../controllers/carry.js";
import apps from "../controllers/apps.js";
import { confirmFrom, confirmHeadline, recipientOf } from "../lib/carlos-confirm.js";
import { HEARD_LINE, PENDING_LINE, pendingLineId, stepLineId } from "../lib/carlos-correct.js";
import { endedSteps, label, notDoneText, say, sourceWhere, stepText, toolWord } from "../lib/carlos-work.js";
import { createVoice } from "../attach/carlos-voice.js";

/** @import { ToolSource } from "@carlos/ai" */
/** @import { TemplateValue } from "@lightstart/light/html" */
/** @typedef {{ id: number, tool: string, input: unknown, text: string, isError: boolean, status: string, undo?: { tool: string, input: unknown }, source?: ToolSource }} EndedStep */

/** @param {string} id @returns {string} */
const appName = (id) => apps.shell.value.find((entry) => entry.id === id)?.name ?? apps.byId(id)?.name ?? id;

/** @param {ToolSource | undefined} source @returns {boolean} */
const isOffered = (source) => source !== undefined && source.kind !== "built-in";

/** @param {unknown} value @returns {Record<string, unknown>} */
const recordOf = (value) => (typeof value === "object" && value !== null && !Array.isArray(value) ? /** @type {Record<string, unknown>} */ (value) : {});

/** @param {unknown} value @returns {string} */
const displayValue = (value) => (typeof value === "string" ? value : JSON.stringify(value));

class CarlosFace extends View {
  /** @type {string} */
  _draft = "";
  /** @type {string} */
  _editKey = "";
  /** @type {string} */
  _editDraft = "";

  connected() {
    this.id = "carlos";
    const voice = createVoice();
    carlos.attachVoice(voice);
    this.$own(() => carlos.attachVoice(null));
    return null;
  }

  render() {
    const phase = carlos.phase.value;
    const typed = carlos.typed.value;
    const telling = carlos.telling.value;
    const strip = phase === "working" && !telling;
    const carrying = carry.carry.value.phase !== "idle";
    const open = (phase !== "idle" || typed) && !strip && !carrying;
    const eyebrow = label("carlos.eyebrow", "Carlos");
    const where = carlos.where.value;
    const whereText = telling && where.length > 0 ? say("carlos.pausedIn", "paused in {where}", { where }) : where;
    const editable = phase === "done" || phase === "stopped" || phase === "confirm";
    return html`
      <carlos-edge></carlos-edge>
      ${strip ? html`<carlos-strip></carlos-strip>` : null}
      <div class="face${open ? " open" : ""}${telling ? " half" : ""}" ?inert=${!open} aria-hidden=${open ? "false" : "true"} @click=${(/** @type {MouseEvent} */ event) => this._outside(event)}>
        <div class="face-in">
          <div class="eyebrow">${eyebrow}${where.length > 0 ? " · " + whereText : ""}</div>
          <div class="face-hi">${this._headline(phase, typed)}</div>
          ${phase === "listening" ? this._level() : null}
          <dl class="face-lines">${this._rows(phase, editable)}</dl>
          ${typed ? this._field() : null}
          ${this._source(phase)}
          ${carlos.error.value.length > 0 && phase !== "error" ? html`<div class="face-note">${carlos.error.value}</div>` : null}
          ${this._notes(phase)}
        </div>
        ${this._actions(phase, typed)}
      </div>
    `;
  }

  /** @param {string} phase @param {boolean} typed @returns {string} */
  _headline(phase, typed) {
    switch (phase) {
      case "listening":
        return label("carlos.listening", "Listening");
      case "cancelled":
        return label("carlos.cancelled", "Cancelled");
      case "stopped":
        return label("carlos.stopped", "Stopped");
      case "error":
        return carlos.error.value.length > 0 ? carlos.error.value : label("carlos.error", "Something went wrong");
      case "confirm": {
        const pending = carlos.pending.value;
        return pending === null ? label("carlos.confirm", "Confirm") : confirmHeadline(pending.tool, pending.input, pending.source);
      }
      case "done":
        return carlos.answer.value.length > 0 ? carlos.answer.value : label("carlos.done", "Done");
      case "working":
      case "heard":
        return label("carlos.working", "Working");
      default:
        return typed ? label("carlos.typeTitle", "Ask Carlos") : label("carlos.eyebrow", "Carlos");
    }
  }

  _level() {
    const heights = [10, 20, 30, 44, 32, 20, 38, 48, 36, 22, 30, 42, 26, 14, 34, 46, 28, 16, 24, 36, 22, 12];
    return html`<div class="face-level" aria-hidden="true">${heights.map((height, index) => html`<i style=${`height:${height}px;animation-delay:${String((index % 7) * 90)}ms`}></i>`)}</div>`;
  }

  /** @param {string} phase */
  _source(phase) {
    if (phase !== "done" || carlos.answeredBy.value.length === 0) return null;
    return html`<div class="face-source"><span class="eyebrow">${label("carlos.answeredBy", "Answered by")}</span> ${carlos.answeredBy.value}</div>`;
  }

  /** @param {string} phase */
  _notes(phase) {
    const notes = [];
    const kept = carlos.couldNot.value;
    if (kept.length > 0 && (phase === "done" || phase === "stopped")) {
      const names = [...new Set(kept.map((step) => toolWord(step.tool)))].join(", ");
      notes.push(html`<div class="face-note">${say("carlos.keptSteps", "Kept: {names}", { names })}</div>`);
    }
    if (phase === "stopped") {
      notes.push(html`<div class="face-note">${label("carlos.notDone", "Not done")}: ${this._notDone()}</div>`);
      notes.push(html`<div class="face-note">${label("carlos.stoppedNote", "The app stays where Carlos left it.")}</div>`);
    }
    return notes;
  }

  _notDone() {
    const steps = carlos.steps.value;
    const pending = steps.filter((step) => step.status === "running" || step.status === "stopped");
    if (pending.length > 0) return notDoneText(steps);
    const records = endedSteps(carlos.records.value, steps);
    const unfinished = records.filter((step) => step.status === "running" || step.status === "stopped");
    if (unfinished.length > 0) return notDoneText(steps);
    return steps.length > 0 ? label("carlos.notDoneNothing", "nothing else") : label("carlos.nothingDone", "nothing was done");
  }

  /** @param {string} phase @param {boolean} editable */
  _rows(phase, editable) {
    const rows = [];
    const heard = carlos.heard.value;
    const yours = carlos.yours.value;
    const editing = carlos.editing.value;
    if (heard.length > 0 && phase !== "listening") rows.push(this._heardRow(heard, editable, yours.includes(HEARD_LINE)));
    if (phase === "listening") {
      if (carlos.telling.value) {
        if (heard.length > 0) rows.push(this._line(label("carlos.task", "The task"), "“" + heard + "”"));
        rows.push(this._line(label("carlos.adding", "Adding"), label("carlos.listening", "Listening"), true));
      } else {
        rows.push(this._line(label("carlos.letGo", "Let go"), label("carlos.toSend", "to send")));
        rows.push(this._line(label("carlos.slideAway", "Slide away"), label("carlos.toCancel", "to cancel")));
      }
    }
    for (const mark of carlos.marked.value)
      rows.push(this._line(toolWord(mark.tool), html`${mark.text}<span class="you">${label("carlos.you", "you")}</span>`));
    if (phase === "done" || phase === "stopped" || phase === "confirm" || phase === "cancelled" || phase === "error") {
      const list = endedSteps(carlos.records.value, carlos.steps.value);
      list.forEach((step, index) => rows.push(this._stepRow(step, index, editable, editing)));
    } else {
      for (const step of carlos.steps.value) rows.push(this._line(toolWord(step.tool), stepText(step.status, step.text), step.status === "running" || step.status === "declined" || step.status === "refused" || step.status === "stopped"));
    }
    const pending = carlos.pending.value;
    if (pending !== null && phase === "confirm") rows.push(...this._confirmRows(pending.tool, pending.input, pending.source, editable, yours));
    if (phase === "cancelled") rows.push(this._line(label("carlos.nothing", "Nothing"), label("carlos.nothingSent", "was sent")));
    return rows;
  }

  /**
   * @param {string} key
   * @param {TemplateValue} value
   * @param {boolean} [pending]
   * @returns {import("@lightstart/light/html").TemplateResult}
   */
  _line(key, value, pending = false) {
    return html`<dt class="eyebrow">${key}</dt><dd class=${pending ? "pending" : ""}>${value}</dd>`;
  }

  /**
   * @param {string} key
   * @param {TemplateValue} content
   * @param {boolean} editable
   * @param {string} raw
   * @returns {import("@lightstart/light/html").TemplateResult}
   */
  _lineInput(key, content, editable, raw) {
    if (!editable) return html`<dd>${content}</dd>`;
    return html`<dd><button type="button" class="face-line-btn" @click=${() => this._beginEdit(key, raw)}>${content}</button></dd>`;
  }

  /** @param {string} value @param {boolean} editable @param {boolean} marked */
  _heardRow(value, editable, marked) {
    const key = HEARD_LINE;
    const title = label("carlos.youSaid", "You said");
    const content = html`“${value}”${marked ? html`<span class="you">${label("carlos.you", "you")}</span>` : null}`;
    if (carlos.editing.value === key) return html`<dt class="eyebrow">${title}</dt><dd class="edit">${this._editField(key, value, title)}</dd>`;
    return html`<dt class="eyebrow">${title}</dt>${this._lineInput(key, content, editable, value)}`;
  }

  /** @param {EndedStep} step @param {number} index @param {boolean} editable @param {string} editing */
  _stepRow(step, index, editable, editing) {
    const key = stepLineId(index);
    const title = toolWord(step.tool);
    const where = sourceWhere(step.source, step.source?.kind === "app" ? appName(step.source.id) : "");
    const content = html`${stepText(step.status, step.text)}${where.length > 0 ? html`<span class="where"> · ${where}</span>` : null}`;
    if (editing === key) return html`<dt class="eyebrow">${title}</dt><dd class="edit">${this._editField(key, step.text, title)}</dd>`;
    return html`<dt class="eyebrow">${title}</dt>${this._lineInput(key, content, editable, step.text)}`;
  }

  /**
   * @param {string} title
   * @param {TemplateValue} content
   * @param {string} key
   * @param {boolean} editable
   * @param {string} raw
   * @param {boolean} marked
   */
  _fieldRow(title, content, key, editable, raw, marked) {
    if (carlos.editing.value === key) return html`<dt class="eyebrow">${title}</dt><dd class="edit">${this._editField(key, raw, title)}</dd>`;
    const withMark = html`${content}${marked ? html`<span class="you">${label("carlos.you", "you")}</span>` : null}`;
    return html`<dt class="eyebrow">${title}</dt>${this._lineInput(key, withMark, editable, raw)}`;
  }

  /** @param {string} key @param {string} raw @param {string} aria */
  _editField(key, raw, aria) {
    if (this._editKey !== key) {
      this._editKey = key;
      this._editDraft = raw;
    }
    return html`<input class="face-edit" type="text" value=${this._editDraft} aria-label=${aria} autocomplete="off" @input=${(/** @type {Event} */ event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement) this._editDraft = field.value;
    }} @keydown=${(/** @type {KeyboardEvent} */ event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        void carlos.submitEdit(key, this._editDraft);
      } else if (event.key === "Escape") {
        event.preventDefault();
        carlos.cancelEdit();
      }
    }} />`;
  }

  /** @param {string} key @param {string} raw */
  _beginEdit(key, raw) {
    this._editKey = key;
    this._editDraft = raw;
    carlos.editLine(key);
    queueMicrotask(() => {
      const field = this.querySelector(".face-edit");
      if (field instanceof HTMLInputElement) field.focus();
    });
  }

  /** @param {string} tool @param {unknown} input @param {ToolSource | undefined} source @param {boolean} editable @param {string[]} yours */
  _confirmRows(tool, input, source, editable, yours) {
    const fields = recordOf(input);
    if (isOffered(source) && source !== undefined) {
      const rows = [this._line("", confirmFrom(source, source.kind === "app" && source.trusted ? appName(source.id) : ""))];
      for (const [key, value] of Object.entries(fields)) {
        const id = pendingLineId(key);
        rows.push(this._fieldRow(key, displayValue(value), id, editable, displayValue(value), yours.includes(id)));
      }
      return rows;
    }
    if (tool === "send_message") {
      const toId = pendingLineId("__to");
      const textId = pendingLineId("text");
      const toRaw = String(fields["name"] ?? fields["number"] ?? fields["to"] ?? "");
      return [
        this._fieldRow(label("carlos.to", "To"), recipientOf(fields), toId, editable, toRaw, yours.includes(toId)),
        this._fieldRow(label("carlos.message", "Message"), String(fields["text"] ?? ""), textId, editable, String(fields["text"] ?? ""), yours.includes(textId)),
      ];
    }
    const inputKey = pendingLineId("input");
    const rawInput = JSON.stringify(fields);
    return [
      this._line(label("carlos.toolLabel", "Tool"), toolWord(tool)),
      this._fieldRow(label("carlos.input", "Input"), rawInput, inputKey, editable, rawInput, yours.includes(inputKey)),
    ];
  }

  _field() {
    return html`<input class="face-input" type="text" value=${this._draft} placeholder=${label("carlos.typePlaceholder", "Type a request")} aria-label=${label("carlos.typePlaceholder", "Type a request")} autocomplete="off" @input=${(/** @type {Event} */ event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement) this._draft = field.value;
    }} @keydown=${(/** @type {KeyboardEvent} */ event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        this._submit();
      }
    }} />`;
  }

  /** @param {string} phase @param {boolean} typed */
  _actions(phase, typed) {
    const editing = carlos.editing.value;
    if (editing.length > 0) {
      const heard = editing === HEARD_LINE;
      const pending = editing.startsWith(PENDING_LINE);
      const commitWord = heard ? label("carlos.runAgain", "Run it again") : pending ? label("carlos.save", "Save") : label("carlos.goOn", "Go on from here");
      return html`<div class="face-acts">
        <button type="button" class="face-act" @click=${() => carlos.cancelEdit()}>${label("carlos.cancel", "Cancel")}</button>
        <button type="button" class="face-act commit" @click=${() => void carlos.submitEdit(editing, this._editDraft)}>${commitWord}</button>
      </div>`;
    }
    if (typed) return html`<div class="face-acts"><button type="button" class="face-act commit" @click=${() => this._submit()}>${label("carlos.send", "Send")}</button></div>`;
    if (phase === "confirm") {
      const pending = carlos.pending.value;
      const commit = pending !== null && isOffered(pending.source) ? label("carlos.allow", "Allow") : label("carlos.send", "Send");
      return html`<div class="face-acts">
        <button type="button" class="face-act" @click=${() => carlos.change()}>${label("carlos.change", "Change")}</button>
        <button type="button" class="face-act commit" @click=${() => carlos.confirm(true)}>${commit}</button>
      </div>`;
    }
    if (phase === "working" || phase === "heard")
      return html`<div class="face-acts"><button type="button" class="face-act" @click=${() => carlos.cancel()}>${label("carlos.cancel", "Cancel")}</button></div>`;
    if (phase === "stopped")
      return html`<div class="face-acts"><button type="button" class="face-act" @click=${() => void carlos.startAgain()}>${label("carlos.startAgain", "Start again")}</button></div>`;
    if (phase === "done") {
      const list = endedSteps(carlos.records.value, carlos.steps.value);
      if (list.length > 1) {
        return html`<div class="face-acts">
          <button type="button" class="face-act" @click=${() => void carlos.undoAll()}>${label("carlos.undoAll", "Undo all")}</button>
          <button type="button" class="face-act commit" @click=${() => carlos.dismiss()}>${label("carlos.keep", "Keep")}</button>
        </div>`;
      }
      if (carlos.undo.value !== null)
        return html`<div class="face-acts"><button type="button" class="face-act" @click=${() => void carlos.undoLast()}>${label("carlos.undo", "Undo")}</button></div>`;
    }
    return null;
  }

  _submit() {
    const text = this._draft.trim();
    if (text.length === 0) return;
    this._draft = "";
    void carlos.ask(text);
  }

  /** @param {MouseEvent} event */
  _outside(event) {
    if (event.target !== event.currentTarget) return;
    const phase = carlos.phase.value;
    if (phase === "done" || phase === "stopped" || phase === "cancelled" || phase === "error" || (phase === "idle" && carlos.typed.value)) carlos.dismiss();
  }
}

View.register("carlos-face", CarlosFace);
