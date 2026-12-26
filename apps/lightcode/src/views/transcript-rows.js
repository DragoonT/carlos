/**
 * @file The transcript's rows as templates, shared by the session and by the pages that show a
 * subagent's steps. An open tool row is kept in the sessions controller.
 */
import { html, nothing } from "@lightstart/light/html";
import sessions from "../controllers/sessions.js";
import { verbIcon } from "../lib/icons.js";
import {
  agentName,
  diffLines,
  formatAgo,
  formatDuration,
  isQueued,
  parsePatch,
  parseTodos,
  patchStat,
  rowSummary,
  rowText,
  stringOf,
  subagentOf,
  toolInputText,
  toolResultFlags,
  toolResultText,
  toolStatus,
  verbOf,
} from "../lib/sessions.js";

/** @import { PatchHunk, Todo, TranscriptRow } from "../lib/sessions.js" */

/** Lines of a diff, each with its kind's tint. @param {Array<{ kind: string, text: string }>} lines */
export const diffRows = (lines) => html`<div class="lc-difflines">${lines.map((line) => html`<div class=${"lc-dl " + line.kind}>${line.text}</div>`)}</div>`;

/** @param {TranscriptRow} row */
const subagentChild = (row) => {
  if (row.kind === "message" || row.kind === "notice") {
    const text = rowText(row);
    return text.length > 0 ? html`<div class="lc-subchild"><span class="lc-subchildtext">${text}</span></div>` : nothing;
  }
  const summary = rowSummary(row);
  const status = toolStatus(row);
  return html`<div class="lc-subchild">
    <span class="lc-subchildverb">${verbOf(row)}</span>
    ${summary.length > 0 ? html`<span class="lc-subchildtext">${summary}</span>` : nothing}
    ${status === "error"
      ? html`<span class="lc-subchildstat">Failed</span>`
      : status === "running"
        ? html`<span class="lc-subchildstat">Running…</span>`
        : nothing}
  </div>`;
};

/** @param {TranscriptRow} row */
const subagent = (row) => {
  const info = subagentOf(row);
  const status = info.status.toLowerCase();
  const word = status === "running" || status === "working" ? "Running…" : status === "error" || status === "failed" ? "Failed" : "Done";
  const meta = [];
  if (info.model.length > 0) meta.push(info.model);
  if (info.calls > 0) meta.push(info.calls + " tool " + (info.calls === 1 ? "call" : "calls"));
  if (info.durationMs > 0) meta.push(formatDuration(info.durationMs));
  return html`<lc-card class="lc-subcard" padding="none">
    <div class="lc-subhead">
      <lc-icon name="user" size="15"></lc-icon>
      <span>Subagent · ${info.name}</span>
      <span class="lc-substat">${word}</span>
    </div>
    ${info.task.length > 0 ? html`<div class="lc-subtask">${info.task}</div>` : nothing}
    ${meta.length > 0 ? html`<div class="lc-submeta">${meta.join(" · ")}</div>` : nothing}
    ${info.children.length > 0
      ? html`<div class="lc-subchildren">${info.children.map((child) => subagentChild(child))}</div>`
      : nothing}
  </lc-card>`;
};

/** @param {TranscriptRow} row @param {string} result @param {{ isError: boolean, truncated: boolean }} flags @param {PatchHunk[]} patch @param {Todo[]} todos @param {string} input @param {"done" | "running" | "error"} status */
const toolBody = (row, result, flags, patch, todos, input, status) => {
  if (result.length > 0)
    return html`<pre class=${"lc-pre" + (flags.isError ? " error" : "")}>${result}${flags.truncated ? "\n…" : ""}</pre>`;
  if (patch.length > 0) {
    const lines = patch.flatMap((hunk) => diffLines(hunk));
    const summary = rowSummary(row);
    const stat = patchStat("", patch);
    return html`<div class="lc-diff">
      <div class="lc-diffpath">
        <lc-icon name="file-text" size="13"></lc-icon>
        <span>${summary}</span>
        ${stat.length > 0 ? html`<span class="lc-diffstat">${stat}</span>` : nothing}
      </div>
      ${diffRows(lines)}
    </div>`;
  }
  if (todos.length > 0)
    return html`<div class="lc-todo">
      ${todos.map(
        (todo) => html`<div class=${"lc-todoitem" + (todo.state === "done" ? " done" : "")}>
          <span class=${"lc-box" + (todo.state === "done" ? " done" : todo.state === "now" ? " now" : "")}>
            ${todo.state === "done" ? html`<lc-icon name="check" size="10"></lc-icon>` : nothing}
          </span>
          <span>${todo.text}</span>
        </div>`,
      )}
    </div>`;
  if (input.length > 0) return html`<pre class="lc-pre">${input}</pre>`;
  if (status === "running") return html`<pre class="lc-pre">Running…</pre>`;
  return nothing;
};

/** @param {TranscriptRow} row */
const toolRow = (row) => {
  const open = sessions.isRowOpen(row.id);
  const verb = verbOf(row);
  const icon = verbIcon(verb);
  const status = toolStatus(row);
  const todos = parseTodos(row["todos"] ?? (row.kind === "plan" ? row["steps"] : undefined));
  const patch = parsePatch(row["patch"]);
  const result = toolResultText(row);
  const flags = toolResultFlags(row);
  const input = toolInputText(row);
  const summarized = rowSummary(row);
  const summary = summarized.length > 0 ? summarized : todos.length > 0 ? String(todos.length) + " " + (todos.length === 1 ? "step" : "steps") : "";
  const hasBody = result.length > 0 || patch.length > 0 || todos.length > 0 || input.length > 0 || status === "running";
  return html`<div class=${"lc-tool" + (open ? " open" : "")}>
    <lc-button class="lc-thead" flat @click=${() => sessions.toggleRow(row.id)}>
      <span class="lc-ticon"><lc-icon name=${icon} size="15"></lc-icon></span>
      <span class="lc-tsum">
        <span class="lc-verb">${verb}</span>
        ${summary.length > 0 ? html` <span class="lc-tcode">${summary}</span>` : nothing}
      </span>
      <span class="lc-tstat">
        ${status === "running"
          ? html`<span>Running…</span>`
          : status === "error"
            ? html`<lc-icon name="x" size="13"></lc-icon><span>Failed</span>`
            : html`<lc-icon name="check" size="13"></lc-icon><span>Done</span>`}
      </span>
      <span class="lc-tchev"><lc-icon name=${open ? "chevron-down" : "chevron-right"} size="15"></lc-icon></span>
    </lc-button>
    ${open && hasBody ? html`<div class="lc-tres">${toolBody(row, result, flags, patch, todos, input, status)}</div>` : nothing}
  </div>`;
};

/** One transcript row, the agent's own messages under its name. @param {TranscriptRow} row @param {string} agent */
export const transcriptRow = (row, agent) => {
  if (row.kind === "message") {
    const user = stringOf(row["role"]) === "user";
    const text = rowText(row);
    const caption = user ? "You" : agentName(agent);
    const when = formatAgo(row.at);
    const queued = isQueued(row);
    if (user)
      return html`<div class=${"lc-u" + (queued ? " queued" : "")}>
        <div class="lc-ucap">${caption} · ${queued ? "queued" : when}</div>
        <div class="lc-ubody"><lc-markdown .content=${text} .remoteImages=${false}></lc-markdown></div>
      </div>`;
    const streaming = row["done"] === false;
    return html`<div class="lc-a">
      <div class="lc-acap">${caption} · ${when}</div>
      <div class="lc-abody"><lc-markdown .content=${text} .remoteImages=${false}></lc-markdown>${streaming ? html`<span class="lc-caret"></span>` : nothing}</div>
    </div>`;
  }
  if (row.kind === "notice") return html`<div class="lc-note">${rowText(row)}</div>`;
  if (row.kind === "subagent" || (row.kind === "tool" && row["subagent"] !== null && row["subagent"] !== undefined)) return subagent(row);
  if (row.kind === "plan" || row.kind === "tool") return toolRow(row);
  if (row.kind === "request") return html`<div class="lc-note">${rowSummary(row) || rowText(row)}</div>`;
  const text = rowText(row) || rowSummary(row);
  return text.length > 0 ? html`<div class="lc-note">${text}</div>` : nothing;
};
