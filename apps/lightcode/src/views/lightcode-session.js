import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import drive from "../controllers/drive.js";
import sessions from "../controllers/sessions.js";
import { categoryIcon } from "../lib/icons.js";
import { transcriptRow } from "./transcript-rows.js";
import {
  APPROVAL_MODES,
  agentLine,
  agentName,
  approvalOptions,
  contextPercent,
  formatAge,
  formatClock,
  formatCost,
  headerStateLabel,
  isEnded,
  isWaiting,
  limitForAgent,
  limitParts,
  parsePlanSteps,
  parseQuestions,
  pendingSessionSummary,
  permissionChoices,
  pickLabels,
  projectOf,
  questionsReady,
  recordOf,
  requestLabel,
  safeDecode,
  sessionTitle,
  startAgentName,
  stringOf,
  transcriptAdvanced,
} from "../lib/sessions.js";

/** @import { Computer, LimitPart, OpenRequest, PendingStart, SessionSummary, Question } from "../lib/sessions.js" */

class LightcodeSession extends View.props({
  computer: T.string({ defaultValue: "" }),
  key: T.string({ defaultValue: "" }),
}) {
  /** @type {string} */
  _shown = "";
  /** @type {string} */
  _lastRowId = "";
  /** @type {import("@lightstart/light/signals").Signal<{ key: string, labels: string[][], texts: string[], planAsk: boolean, planMessage: string }>} */
  _draft = signal(
    /** @type {{ key: string, labels: string[][], texts: string[], planAsk: boolean, planMessage: string }} */ ({
      key: "",
      labels: [],
      texts: [],
      planAsk: false,
      planMessage: "",
    }),
  );

  firstUpdated() {
    this._sync();
    this._follow();
  }

  updated() {
    this._sync();
    this._follow();
    this._scroll();
    this._growComposer();
  }

  _growComposer() {
    const field = this.$(".lc-composer-input textarea");
    if (!(field instanceof HTMLTextAreaElement)) return;
    const host = this.$(".lc-composer-input");
    if (host instanceof HTMLElement && !field.hasAttribute("aria-label")) {
      const label = host.getAttribute("aria-label") ?? host.getAttribute("placeholder") ?? "";
      if (label.length > 0) field.setAttribute("aria-label", label);
    }
    const style = getComputedStyle(field);
    const max = parseFloat(style.maxHeight);
    const scroll = field.scrollTop;
    field.style.height = "auto";
    const border = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    const needed = field.scrollHeight;
    const height = Math.max(44, Math.min(needed + border, Number.isFinite(max) ? max : needed + border));
    field.style.height = height + "px";
    field.style.overflowY = needed + border > height ? "auto" : "hidden";
    const maxScroll = Math.max(0, field.scrollHeight - field.clientHeight);
    field.scrollTop = Math.max(0, Math.min(scroll, maxScroll));
    if (document.activeElement === field && field.selectionStart === field.value.length && needed + border > height)
      field.scrollTop = maxScroll;
  }

  disconnected() {
    if (this._shown.length > 0) {
      sessions.leaveSession();
      this._shown = "";
      this._lastRowId = "";
    }
    drive.follow(null, false);
    return null;
  }

  _follow() {
    const computer = sessions.findComputer(safeDecode(this.computer));
    drive.follow(sessions.findSession(safeDecode(this.computer), safeDecode(this.key)), computer !== null && computer.online);
  }

  _sync() {
    const computer = safeDecode(this.computer);
    const key = safeDecode(this.key);
    const id = computer + "\n" + key;
    if (this._shown !== id) {
      const carried = sessions.transcriptKey.value === id;
      const scroller = this.$(".lc-trwrap");
      const scrollTop = scroller instanceof HTMLElement ? scroller.scrollTop : 0;
      this._shown = id;
      if (!carried) this._lastRowId = "";
      sessions.showSession(computer, key);
      if (carried)
        requestAnimationFrame(() => {
          if (!this.isConnected) return;
          const next = this.$(".lc-trwrap");
          if (next instanceof HTMLElement) next.scrollTop = scrollTop;
        });
    }
  }

  _scroll() {
    const win = sessions.transcript.value;
    const last = win === null ? "" : win.lastRowId;
    if (last === this._lastRowId) return;
    this._lastRowId = last;
    requestAnimationFrame(() => {
      if (!this.isConnected) return;
      const scroller = this.$(".lc-trwrap");
      if (scroller instanceof HTMLElement) scroller.scrollTop = scroller.scrollHeight;
    });
  }

  /** @param {OpenRequest} request */
  _draftFor(request) {
    const draft = this._draft.value;
    if (draft.key === request.id) return draft;
    const questions = parseQuestions(request.questions);
    return {
      key: request.id,
      labels: questions.map(() => /** @type {string[]} */ ([])),
      texts: questions.map(() => ""),
      planAsk: false,
      planMessage: "",
    };
  }

  /** @param {OpenRequest} request @param {{ labels?: string[][], texts?: string[], planAsk?: boolean, planMessage?: string }} patch */
  _setDraft(request, patch) {
    const draft = this._draftFor(request);
    this._draft.value = { ...draft, ...patch, key: request.id };
  }

  /** @param {OpenRequest} request @param {number} index @param {Question} question @param {string} value */
  _pickLabel(request, index, question, value) {
    const draft = this._draftFor(request);
    const labels = draft.labels.map((entry) => [...entry]);
    labels[index] = pickLabels(question.multi, labels[index] ?? [], value);
    this._setDraft(request, { labels });
  }

  /** @param {OpenRequest} request @param {number} index @param {string} value */
  _setQuestionText(request, index, value) {
    const draft = this._draftFor(request);
    const texts = [...draft.texts];
    texts[index] = value;
    this._setDraft(request, { texts });
  }

  /** @param {OpenRequest} request @param {Question[]} questions */
  _sendQuestion(request, questions) {
    const draft = this._draftFor(request);
    if (!questionsReady(questions, draft.labels, draft.texts)) return;
    const answers = questions.map((question, index) => ({
      question: question.question,
      labels: draft.labels[index] ?? [],
      text: (draft.texts[index] ?? "").trim(),
    }));
    void sessions.answer(request, { answers });
  }

  /** @param {SessionSummary} session */
  _stats(session) {
    const percent = contextPercent(session);
    return html`<span class="lc-num">${formatCost(session.costUsd)}</span>
      ${session.contextUsed > 0 && session.contextSize > 0
        ? html`<span class="lc-ctx">Context <b class="lc-num">${percent}%</b><span class="lc-meter"><lc-progress-bar .value=${percent} max="100"></lc-progress-bar></span></span>`
        : nothing}`;
  }

  /** @param {LimitPart[]} parts */
  _limitParts(parts) {
    return parts.map(
      (part, index) =>
        html`${index > 0 ? html`<span class="lc-limitsep"> · </span>` : nothing}<span class=${"lc-limit" + (part.tone.length > 0 ? " " + part.tone : "")}>${part.text}</span>`,
    );
  }

  /** @param {SessionSummary} session @param {Computer | null} computer @returns {LimitPart[]} */
  _sessionLimits(session, computer) {
    const limit = computer === null ? null : limitForAgent(computer.limits ?? [], session.agent);
    return limit === null ? [] : limitParts(limit);
  }

  /** The agent and what its settings are at, which opens the session's sheet when it has one. @param {SessionSummary} session @param {string} more @param {string} size */
  _agentLine(session, more, size) {
    const offers = drive.offers.value;
    if (offers === null) return html`<span class="lc-ag">${agentLine(session)}${more}</span>`;
    const values = offers.settings.map((offer) => offer.value).filter((value) => value.length > 0);
    return html`<lc-button class="lc-agbtn" flat size=${size} aria-haspopup="dialog" @click=${() => drive.openSheet()}>
      <span class="lc-ag">${[agentName(session.agent), ...values].join(" · ")}</span><lc-icon name="chevron-down" size="13"></lc-icon>
    </lc-button>`;
  }

  /** @param {SessionSummary} session @param {boolean} compact @param {boolean} offline */
  _approval(session, compact, offline) {
    if (isEnded(session)) return nothing;
    const id = session.computer + "\n" + session.key;
    const known = session.approval.length > 0;
    const busy = sessions.approvalBusy.value;
    const error = sessions.approvalErrorKey.value === id ? sessions.approvalError.value : "";
    const confirming = sessions.confirmApprovalKey.value === id;
    return html`<div class="lc-approval">
      <span class="lc-approvallabel">Approval</span>
      <lc-select
        class="lc-approval-select"
        aria-label="Approval mode"
        size=${compact ? "lg" : "md"}
        .options=${known ? approvalOptions() : [{ value: "", label: "Mode unknown" }]}
        .value=${known ? session.approval : ""}
        ?disabled=${!known || offline || busy}
        @change=${(/** @type {CustomEvent<{ value: string }>} */ event) => {
          const detail = recordOf(event.detail);
          const value = detail !== null ? stringOf(detail["value"]) : "";
          if (APPROVAL_MODES.includes(value)) sessions.requestApproval(session.computer, session.key, value);
        }}
      ></lc-select>
      ${!known
        ? html`<span class="lc-approvalnote">Restart this session to change its mode from here</span>`
        : nothing}
      ${error.length > 0 ? html`<span class="lc-approvalerror" role="alert">${error}</span>` : nothing}
      ${confirming
        ? html`<div class="lc-approvalconfirm" role="group" aria-label="Allow all confirmation">
            <span>Everything this session does runs without asking you.</span>
            <div class="lc-approvalactions">
              <lc-button
                primary
                size=${compact ? "lg" : "md"}
                ?disabled=${offline || busy}
                @click=${() => void sessions.confirmApproval()}
              >Allow all</lc-button>
              <lc-button
                size=${compact ? "lg" : "md"}
                ?disabled=${busy}
                @click=${() => sessions.cancelApproval()}
              >Cancel</lc-button>
            </div>
          </div>`
        : nothing}
    </div>`;
  }

  /** @param {SessionSummary} session */
  _saveButton(session) {
    const folder = session.folder.trim();
    if (folder.length === 0) return nothing;
    const saved = sessions.isFolderSaved(session.computer, folder);
    return html`<lc-button
      class="lc-savefolder"
      flat
      ?disabled=${saved}
      @click=${() => sessions.saveFolder(session.computer, folder)}
    >${saved ? "Folder saved" : "Save this folder"}</lc-button>`;
  }

  /** @param {SessionSummary} session @param {Computer | null} computer @param {boolean} offline @param {boolean} [pending] */
  _phoneHeader(session, computer, offline, pending = false) {
    const request = pending ? null : sessions.requestFor(session);
    const waiting = !pending && isWaiting(session, request);
    const stateLabel = pending ? "Starting" : headerStateLabel(session, request, offline);
    const where = computer === null ? session.computer : computer.name;
    const limits = this._sessionLimits(session, computer);
    return html`<header class="lc-shead">
      <div class="lc-shtop">
        <div class="lc-shmain">
          <div class="lc-shrow">
            <span class="lc-folder"><lc-icon name="folder" size="13"></lc-icon><span>${projectOf(session)}</span></span>
            <span class="lc-state">${waiting && !offline ? html`<span class="lc-wdot"></span>` : nothing}${stateLabel}</span>
          </div>
          <div class="lc-shtitle">${sessionTitle(session)}</div>
        </div>
      </div>
      <div class="lc-shmeta">
        ${this._agentLine(session, where.length > 0 ? " · " + where : "", "lg")}
        <span class="lc-shstats">${this._stats(session)}</span>
      </div>
      ${pending || drive.asking.value || drive.offers.value !== null ? nothing : this._approval(session, true, offline)}
      ${this._saveButton(session) !== nothing ? html`<div class="lc-shacts">${this._saveButton(session)}</div>` : nothing}
      ${limits.length > 0 ? html`<div class="lc-shlimits">${this._limitParts(limits)}</div>` : nothing}
    </header>`;
  }

  /** @param {SessionSummary} session @param {Computer | null} computer @param {boolean} offline @param {boolean} [pending] */
  _deskHeader(session, computer, offline, pending = false) {
    const request = pending ? null : sessions.requestFor(session);
    const waiting = !pending && isWaiting(session, request);
    const stateLabel = pending ? "Starting" : headerStateLabel(session, request, offline);
    const where = computer === null ? session.computer : computer.name;
    const age = formatAge(session.updatedMs || session.endedMs || session.startedMs);
    const limits = this._sessionLimits(session, computer);
    return html`<header class="lc-dhead">
      <div class="lc-dhmain">
        <div class="lc-dhtop">
          <span class="lc-folder"><lc-icon name="folder" size="13"></lc-icon><span>${projectOf(session)}</span></span>
          <span class="lc-dhtitle">${sessionTitle(session)}</span>
        </div>
        <div class="lc-dhmeta">
          ${this._agentLine(session, "", "md")}
          ${where.length > 0 ? html`<span>on ${where}</span>` : nothing}
          <span>${age}</span>
        </div>
        ${limits.length > 0 ? html`<div class="lc-dhlimits">${this._limitParts(limits)}</div>` : nothing}
        ${pending || drive.asking.value || drive.offers.value !== null ? nothing : this._approval(session, false, offline)}
      </div>
      <div class="lc-dhside">
        <span class="lc-state">${waiting && !offline ? html`<span class="lc-wdot"></span>` : nothing}${stateLabel}</span>
        <span class="lc-dhstats">${this._stats(session)}</span>
        ${this._saveButton(session)}
      </div>
    </header>`;
  }

  /** @param {SessionSummary} session @param {Computer | null} computer @param {OpenRequest | null} request @param {boolean} offline @param {boolean} ended @param {boolean} compact */
  _composer(session, computer, request, offline, ended, compact) {
    if (ended) {
      const at = formatClock(session.endedMs) || formatClock(session.updatedMs);
      const starting = sessions.starting.value;
      const pending = sessions.pendingFor(session.computer, session.key) !== null;
      const text = sessions.composerText.value;
      const error = sessions.startError.value;
      const disabled = offline || starting || pending;
      const placeholder = "Write a message to continue this session…";
      return html`<div class="lc-composerwrap lc-continuewrap">
        <div class=${"lc-reason" + (error.length > 0 ? " error" : "")}>
          ${error.length > 0 ? error : "This session ended at " + at + ". Write a message to continue it."}
        </div>
        <div class="lc-composer">
          <lc-textarea
            class="lc-composer-input"
            rows="1"
            resize="none"
            placeholder=${placeholder}
            aria-label=${placeholder}
            .value=${text}
            ?disabled=${offline || starting}
            @input=${(event) => {
              const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
              sessions.setComposerText(detail !== null ? stringOf(detail["value"]) : "");
              this._growComposer();
            }}
          ></lc-textarea>
          <lc-button
            primary
            class="lc-send lc-continue"
            size=${compact ? "lg" : "md"}
            icon="send"
            ?disabled=${disabled}
            @click=${() => void sessions.continueSession()}
          >${starting || pending ? "Starting…" : "Continue this session"}</lc-button>
        </div>
      </div>`;
    }
    const error = sessions.sendError.value;
    const notice = sessions.sendNotice.value;
    let reason = error.length > 0 ? error : notice;
    if (reason.length === 0 && offline) {
      const name = computer === null ? session.computer : computer.name;
      const seen = computer === null ? "" : formatClock(computer.lastSeenMs);
      reason = name + " is out of reach." + (seen.length > 0 ? " Last seen " + seen + "." : "");
    } else if (reason.length === 0 && request !== null)
      reason = "Waiting for you: answer " + agentName(session.agent) + "’s " + requestLabel(request) + ".";
    const sending = sessions.sending.value;
    const text = sessions.composerText.value;
    const empty = text.trim().length === 0;
    const stop = empty && !offline && drive.canStop(session);
    const placeholder = "Message " + agentName(session.agent) + "…";
    return html`<div class="lc-composerwrap">
      ${this._suggestions()}
      ${reason.length > 0 ? html`<div class=${"lc-reason" + (error.length > 0 ? " error" : "")} role="status">${reason}</div>` : nothing}
      <div class="lc-composer">
        <lc-textarea
          class="lc-composer-input"
          rows="1"
          resize="none"
          placeholder=${placeholder}
          aria-label=${placeholder}
          .value=${text}
          ?disabled=${offline || sending}
          @keydown=${(/** @type {KeyboardEvent} */ event) => this._composerKey(event, session, compact)}
          @input=${(event) => {
            const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
            drive.typed(detail !== null ? stringOf(detail["value"]) : "");
            this._growComposer();
          }}
        ></lc-textarea>
        ${stop
          ? html`<lc-button primary class="lc-send lc-stop" size=${compact ? "lg" : "md"} icon="x" @click=${() => void drive.stop()}>Stop</lc-button>`
          : html`<lc-button
              primary
              class="lc-send"
              size=${compact ? "lg" : "md"}
              icon="send"
              ?disabled=${offline || sending || drive.busy.value || empty}
              @click=${() => void drive.send()}
            >${sending ? "Sending…" : "Send"}</lc-button>`}
      </div>
    </div>`;
  }

  _suggestions() {
    const items = drive.suggestions.value;
    if (items.length === 0) return nothing;
    return html`<div class="lc-suggs" role="listbox" aria-label="Completions" @mousedown=${(/** @type {MouseEvent} */ event) => event.preventDefault()}>
      ${items.map(
        (item, index) => html`<lc-button
          class=${"lc-sugg" + (index === drive.picked.value ? " picked" : "")}
          flat
          role="option"
          aria-selected=${index === drive.picked.value ? "true" : "false"}
          @click=${() => drive.take(item)}
        ><span class="lc-suggname">${item.label}</span>${item.detail.length > 0 ? html`<span class="lc-suggtext">${item.detail}</span>` : nothing}</lc-button>`,
      )}
    </div>`;
  }

  /**
   * The composer's keys, as in lightcode's window: ↑↓ and Enter choose a completion, Esc closes
   * them and else stops the turn; beside the list Enter sends and Shift+Enter breaks the line.
   * @param {KeyboardEvent} event @param {SessionSummary} session @param {boolean} compact
   */
  _composerKey(event, session, compact) {
    if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const picked = drive.suggestions.value[drive.picked.value];
    if (picked !== undefined && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      drive.move(event.key === "ArrowDown" ? 1 : -1);
      requestAnimationFrame(() => this.$(".lc-sugg.picked")?.scrollIntoView({ block: "nearest" }));
    } else if (picked !== undefined && event.key === "Enter") drive.take(picked);
    else if (picked !== undefined && event.key === "Escape") drive.closeSuggestions();
    else if (event.key === "Escape" && drive.canStop(session)) void drive.stop();
    else if (event.key === "Enter" && !compact) {
      if (sessions.composerText.value.trim().length > 0) void drive.send();
    } else return;
    event.preventDefault();
  }

  /** @param {OpenRequest} request @returns {string} */
  _permissionCommand(request) {
    try {
      const parsed = JSON.parse(request.detail);
      const record = recordOf(parsed);
      if (record !== null) {
        const command = stringOf(record["command"]);
        if (command.length > 0) return command;
      }
    } catch {}
    if (request.detail.trim().length > 0) return request.detail.trim();
    const summary = request.summary.trim();
    if (/^wants to run /i.test(summary)) return summary.replace(/^wants to run /i, "");
    return summary;
  }

  /** @param {Array<{ label: string, primary: boolean, run: () => void }>} actions @param {boolean} compact @param {boolean} disabled */
  _actions(actions, compact, disabled) {
    const first = actions[0];
    if (first === undefined) return nothing;
    /** @param {{ label: string, primary: boolean, run: () => void }} item */
    const button = (item) => html`<lc-button
      ?primary=${item.primary}
      size=${compact ? "lg" : "md"}
      ?disabled=${disabled}
      @click=${() => {
        if (!disabled) item.run();
      }}
    >${item.label}</lc-button>`;
    const others = actions.slice(1);
    if (compact)
      return html`<div class="lc-sacts">
        ${button(first)}
        ${others.length > 0 ? html`<div class="lc-srow">${others.map(button)}</div>` : nothing}
      </div>`;
    return html`<div class="lc-dactions">${[...others].reverse().map(button)}${button(first)}</div>`;
  }

  /** @param {OpenRequest} request @param {Question[]} questions @param {boolean} disabled */
  _questionBody(request, questions, disabled) {
    const draft = this._draftFor(request);
    return html`
      ${questions.length === 0
        ? html`<p class="lc-scap">${request.summary || "The agent is asking a question."}</p>`
        : questions.map((question, index) => {
            const labels = draft.labels[index] ?? [];
            const text = draft.texts[index] ?? "";
            return html`
              ${index > 0 ? html`<div class="lc-qtitle">${question.question}</div>` : nothing}
              ${question.multi
                ? html`<div class="lc-opts lc-checkopts" role="group" aria-label=${question.question}>
                    ${question.options.map(
                      (option) => html`<div class="lc-optrow">
                        <lc-checkbox
                          value=${option.optionLabel}
                          label=${option.optionLabel}
                          .checked=${labels.includes(option.optionLabel)}
                          ?disabled=${disabled}
                          @change=${(event) => {
                            const detail = recordOf(/** @type {CustomEvent<{ checked: boolean, value: string }>} */ (/** @type {unknown} */ (event)).detail);
                            const value = detail !== null ? stringOf(detail["value"]) : "";
                            if (value.length > 0) this._pickLabel(request, index, question, value);
                          }}
                        ></lc-checkbox>
                        ${option.optionDescription.length > 0 ? html`<span class="lc-optdesc">${option.optionDescription}</span>` : nothing}
                      </div>`,
                    )}
                  </div>`
                : html`<lc-radio-group
                    class="lc-opts"
                    name=${"q-" + String(index)}
                    .value=${labels[0] ?? ""}
                    ?disabled=${disabled}
                    @change=${(event) => {
                      const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
                      const value = detail !== null ? stringOf(detail["value"]) : "";
                      if (value.length > 0) this._pickLabel(request, index, question, value);
                    }}
                  >
                    ${question.options.map(
                      (option) => html`<div class="lc-optrow">
                        <lc-radio value=${option.optionLabel} label=${option.optionLabel} ?checked=${labels.includes(option.optionLabel)} ?disabled=${disabled}></lc-radio>
                        ${option.optionDescription.length > 0 ? html`<span class="lc-optdesc">${option.optionDescription}</span>` : nothing}
                      </div>`,
                    )}
                  </lc-radio-group>`}
              <p class="lc-optlabel">Or type an answer:</p>
              <lc-input
                class="lc-waitinput"
                placeholder="Type another answer…"
                ariaLabel="Or type another answer"
                .value=${text}
                ?disabled=${disabled}
                @input=${(event) => {
                  const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
                  const value = detail !== null ? stringOf(detail["value"]) : "";
                  this._setQuestionText(request, index, value);
                }}
              ></lc-input>
            `;
          })}
    `;
  }

  /** @param {OpenRequest} request @param {SessionSummary} session @param {Computer | null} computer @param {boolean} compact @param {boolean} offline */
  _waiting(request, session, computer, compact, offline) {
    const open = sessions.dismissedRequest.value !== request.id;
    const category = request.category;
    const icon = categoryIcon(category);
    const where = [agentName(session.agent), projectOf(session), computer === null ? session.computer : computer.name]
      .filter((part) => part.length > 0)
      .join(" · ");
    const questions = parseQuestions(request.questions);
    const draft = this._draftFor(request);
    const busy = sessions.answering.value || offline;
    let actionDisabled = busy;
    const whereName = computer === null ? session.computer : computer.name;
    let title = "";
    let caption = "";
    let body = html``;
    /** @type {Array<{ label: string, primary: boolean, run: () => void }>} */
    let actions = [];
    if (category === "permission") {
      const command = this._permissionCommand(request);
      title = command.length > 0 ? "Allow running this command?" : "Allow " + (request.name || "this action") + "?";
      caption = agentName(session.agent) + (command.length > 0 ? " wants to run this command on " : " wants to use a tool on ") + whereName + ".";
      body = html`<p class="lc-scap">${caption}</p>
        ${command.length > 0 ? html`<pre class="lc-cmd">${command}</pre>` : nothing}`;
      actions = permissionChoices(request).map((choice, index) => ({
        label: choice.label,
        primary: index === 0,
        run: () => void sessions.answer(request, { choice: choice.value }),
      }));
    } else if (category === "plan") {
      const steps = parsePlanSteps(request.detail);
      const list = steps.length > 0 ? steps : parsePlanSteps(request.summary);
      title = "Approve this plan?";
      caption = agentName(session.agent) + " will make these changes before it continues on " + whereName + ".";
      body = html`<p class="lc-scap">${caption}</p>
        <div class="lc-planlist">
          ${list.map(
            (step, index) => html`<div class="lc-planitem"><span class="lc-plannum">${index + 1}</span><span>${step}</span></div>`,
          )}
        </div>
        ${draft.planAsk
          ? html`<lc-input
              class="lc-waitinput"
              placeholder="What should change?"
              ariaLabel="What should change?"
              .value=${draft.planMessage}
              ?disabled=${busy}
              @input=${(event) => {
                const detail = recordOf(/** @type {CustomEvent<{ value: string }>} */ (/** @type {unknown} */ (event)).detail);
                const value = detail !== null ? stringOf(detail["value"]) : "";
                this._setDraft(request, { planMessage: value });
              }}
            ></lc-input>`
          : nothing}`;
      actions = [
        {
          label: "Approve plan",
          primary: true,
          run: () => void sessions.answer(request, { choice: "approve" }),
        },
        draft.planAsk
          ? {
              label: "Send changes",
              primary: false,
              run: () => void sessions.answer(request, { choice: "reject", message: this._draftFor(request).planMessage.trim() }),
            }
          : {
              label: "Ask for changes",
              primary: false,
              run: () => this._setDraft(request, { planAsk: true }),
            },
        {
          label: "Deny",
          primary: false,
          run: () => void sessions.answer(request, { choice: "reject", message: "Deny" }),
        },
      ];
    } else if (category === "access") {
      title = questions[0]?.question ?? (request.summary || "Allow write access?");
      caption = agentName(session.agent) + " needs write access on " + whereName + " before it continues.";
      body = html`<p class="lc-scap">${caption}</p>${this._questionBody(request, questions, busy)}`;
      actionDisabled = busy || !questionsReady(questions, draft.labels, draft.texts);
      actions = [
        {
          label: "Send answer",
          primary: true,
          run: () => this._sendQuestion(request, questions),
        },
      ];
    } else {
      title = questions[0]?.question ?? (request.summary || "Question");
      caption = agentName(session.agent) + " is asking on " + whereName + " before it continues.";
      body = html`<p class="lc-scap">${caption}</p>${this._questionBody(request, questions, busy)}`;
      actionDisabled = busy || !questionsReady(questions, draft.labels, draft.texts);
      actions = [
        {
          label: "Send answer",
          primary: true,
          run: () => this._sendQuestion(request, questions),
        },
      ];
    }
    const error = sessions.answerErrorId.value === request.id ? sessions.answerError.value : "";
    const note =
      error.length > 0
        ? html`<div class="lc-waitnote error">${error}</div>`
        : sessions.answering.value
          ? html`<div class="lc-waitnote">Answering…</div>`
          : offline
            ? html`<div class="lc-waitnote">${whereName} is out of reach.</div>`
            : nothing;
    return html`<carlos-sheet class="lc-waitpanel" ?open=${open} ?grip=${compact} @close=${() => { sessions.dismissedRequest.value = request.id; }}>
      <div class="lc-waitsheet" role="dialog" aria-label=${title}>
        <div class="lc-skind"><lc-icon name=${icon} size="14"></lc-icon><span>${where}</span></div>
        <div class="lc-stitle">${title}</div>
        ${body}
        ${note}
        ${this._actions(actions, compact, actionDisabled)}
      </div>
    </carlos-sheet>`;
  }

  /** @param {import("../lib/sessions.js").TranscriptWindow} win @param {SessionSummary} session */
  _rows(win, session) {
    return html`
      ${win.hasMore
        ? html`<div class="lc-trhead"><lc-button class="lc-older" flat @click=${() => void sessions.loadOlder()}>Load earlier</lc-button></div>`
        : nothing}
      ${win.rows.map((row) => transcriptRow(row, session.agent))}`;
  }

  /** @param {SessionSummary} session */
  _transcript(session) {
    const win = sessions.transcript.value;
    const loading = sessions.transcriptLoading.value;
    const error = sessions.transcriptError.value;
    if (win === null) {
      if (loading) return html`<div class="lc-trnone">Loading transcript…</div>`;
      if (error.length > 0) return html`<div class="lc-trnone">Could not read the transcript: ${error}</div>`;
      return html`<div class="lc-trnone">No transcript yet.</div>`;
    }
    if (win.rows.length === 0) return html`<div class="lc-trnone">No transcript yet.</div>`;
    return this._rows(win, session);
  }

  /** @param {PendingStart} pending @param {SessionSummary} session */
  _pendingBody(pending, session) {
    if (pending.appeared && pending.prompt.trim().length === 0) return this._transcript(session);
    const win = sessions.transcript.value;
    const advanced = pending.prompt.trim().length === 0 ? false : transcriptAdvanced(win, pending.baselineLastRowId);
    const agent = startAgentName(pending.agent);
    if (pending.timedOut && !pending.appeared)
      return html`<div class="lc-trnone lc-starting">${agent} is taking longer than usual to start</div>
        <div class="lc-startretry">
          <lc-button class="lc-retrystart" size="md" @click=${() => sessions.retryPendingStart()}>Try again</lc-button>
        </div>`;
    const rows = advanced ? html`` : html`
      ${win !== null && win.rows.length > 0 ? this._rows(win, session) : nothing}
      ${pending.prompt.trim().length > 0
        ? transcriptRow(
            {
              id: "pending-first-message",
              kind: "message",
              role: "user",
              at: pending.startedAt,
              text: pending.prompt,
              done: true,
            },
            session.agent,
          )
        : nothing}
      <div class="lc-trnone lc-starting">Starting ${agent}…</div>`;
    if (advanced) return this._transcript(session);
    return rows;
  }

  /** @param {string} title @param {string} message @param {boolean} back */
  _emptySession(title, message, back) {
    const compact = sessions.compact.value;
    const header = compact
      ? html`<header class="lc-shead"><div class="lc-shtop"><div class="lc-shmain"><div class="lc-shtitle">${title}</div></div></div></header>`
      : html`<header class="lc-dhead"><div class="lc-dhmain"><div class="lc-dhtitle">${title}</div></div></header>`;
    return html`<div class="lc-session">
      ${header}
      <div class="lc-trwrap"><div class="lc-tr">
        <div class="lc-trnone">${message}</div>
        ${back
          ? html`<div class="lc-startretry"><lc-button class="lc-back" size="md" @click=${() => sessions.goToList()}>Back to sessions</lc-button></div>`
          : nothing}
      </div></div>
    </div>`;
  }

  render() {
    const computerId = safeDecode(this.computer);
    const key = safeDecode(this.key);
    const computer = sessions.findComputer(computerId);
    const compact = sessions.compact.value;
    const pending = sessions.pendingFor(computerId, key);
    let session = sessions.findSession(computerId, key);
    if (session === null && pending === null) {
      const status = sessions.status.value;
      const loading = status === "loading" || (status === "ready" && sessions.snapshotAt.value === 0) || sessions.transcriptLoading.value;
      if (loading) return this._emptySession("Loading session…", "Loading transcript…", false);
      if (computer !== null && !computer.online) {
        const seen = formatClock(computer.lastSeenMs);
        return this._emptySession(computer.name, computer.name + " is out of reach." + (seen.length > 0 ? " Last seen " + seen + "." : ""), false);
      }
      if (status === "ready")
        return this._emptySession("Session unavailable", "This session is not on any paired computer now.", true);
      return this._emptySession("Could not load this session", "carlOS’s AI host did not answer.", false);
    }
    const pendingOnly = session === null;
    const shown = session ?? (pending !== null ? pendingSessionSummary(pending) : null);
    if (shown === null) return this._emptySession("Session unavailable", "This session is not on any paired computer now.", true);
    session = shown;
    const request = pendingOnly ? null : sessions.requestFor(session);
    const offline = computer !== null && !computer.online;
    const ended = isEnded(session);
    const compactHeader = compact
      ? this._phoneHeader(session, computer, offline, pendingOnly)
      : this._deskHeader(session, computer, offline, pendingOnly);
    const body = pending !== null ? this._pendingBody(pending, session) : this._transcript(session);
    return html`<div class=${"lc-session" + (compact ? "" : " desk")}>
      ${compactHeader}
      <div class="lc-trwrap"><div class="lc-tr">${body}</div></div>
      ${this._composer(session, computer, request, offline, ended, compact)}
      ${request !== null && !ended ? this._waiting(request, session, computer, compact, offline) : nothing}
      <lightcode-sheet .session=${session} .where=${computer === null ? session.computer : computer.name}></lightcode-sheet>
    </div>`;
  }
}

View.register("lightcode-session", LightcodeSession);
