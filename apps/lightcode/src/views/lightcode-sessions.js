import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import sessions from "../controllers/sessions.js";
import {
  agentName,
  computerLimits,
  computerMeta,
  computerName,
  formatAge,
  formatSync,
  groupSessions,
  isEnded,
  listSubtitle,
  projectOf,
  rowStateLabel,
  sessionRoute,
  sessionTitle,
  stateKey,
} from "../lib/sessions.js";

/** @import { Computer, LimitPart, SessionSummary } from "../lib/sessions.js" */

class LightcodeSessions extends View.props({
  selected: T.string({ defaultValue: "" }),
}) {
  _loading() {
    return html`<div class="lc-sklist" aria-hidden="true">
      ${[0, 1].map(
        () => html`<div class="lc-skhead"><lc-skeleton width="120px" height="12px" .animated=${false}></lc-skeleton></div>
          ${[0, 1].map(
            () => html`<div class="lc-skrow">
              <div class="lc-skcol">
                <lc-skeleton width="60%" height="12px" .animated=${false}></lc-skeleton>
                <lc-skeleton width="40%" height="12px" .animated=${false}></lc-skeleton>
              </div>
            </div>`,
          )}`,
      )}
    </div>`;
  }

  _empty() {
    return html`<lc-empty-state class="lc-empty" icon="terminal" title="No computer paired yet" description="Pair your Linux PC or Mac with carlOS’s AI host to see its lightcode sessions here.">
      <lc-button primary class="lc-primarybtn" @click=${() => void sessions.openSettings()}>Pair a computer</lc-button>
      <p class="lc-efoot">Opens Settings › AI › Pair a computer.</p>
    </lc-empty-state>`;
  }

  _grant() {
    return html`<lc-empty-state class="lc-empty" icon="info" title="Lightcode needs to see your paired computers' sessions" description="carlOS hasn’t granted Lightcode access to your computers’ sessions yet. Ask again to see its prompt.">
      <lc-button primary class="lc-primarybtn" @click=${() => void sessions.refresh()}>Ask again</lc-button>
      <p class="lc-efoot">Opens carlOS’s permission prompt for this app.</p>
    </lc-empty-state>`;
  }

  _error() {
    return html`<lc-empty-state class="lc-empty" icon="info" title="The AI host isn’t answering" description="carlOS’s AI host stopped answering, so lightcode can’t list your computers or their sessions. Check that it is running, then try again.">
      <div class="lc-eacts">
        <lc-button primary @click=${() => void sessions.refresh()}>Try again</lc-button>
        <lc-button @click=${() => void sessions.openSettings()}>Settings › AI</lc-button>
      </div>
    </lc-empty-state>`;
  }

  _emptySessions() {
    return html`<lc-empty-state class="lc-empty" icon="terminal" title="No sessions open" description="Open a lightcode session on a paired computer and it will appear here."></lc-empty-state>`;
  }

  /** @param {LimitPart[]} parts */
  _limitParts(parts) {
    return parts.map(
      (part, index) =>
        html`${index > 0 ? html`<span class="lc-limitsep"> · </span>` : nothing}<span class=${"lc-limit" + (part.tone.length > 0 ? " " + part.tone : "")}>${part.text}</span>`,
    );
  }

  /** @param {Computer} computer */
  _groupHead(computer) {
    const meta = computerMeta(computer);
    const limits = computerLimits(computer.limits ?? []);
    return html`<div class=${"lc-comphead" + (computer.online ? "" : " off")} data-computer=${computer.id}>
      <span class="lc-compname">${computerName(computer)}</span>
      <span class="lc-compends">
        ${limits.length > 0
          ? html`<span class="lc-complimits">${limits.map(
              (entry, index) =>
                html`${index > 0 ? html`<span class="lc-limitsep"> · </span>` : nothing}<span class="lc-limitagent">${entry.agent}</span> ${this._limitParts(entry.parts)}`,
            )}</span>`
          : nothing}
        ${meta.length > 0 ? html`<span class="lc-compmeta">${meta}</span>` : nothing}
      </span>
    </div>`;
  }

  /** @param {SessionSummary} session @param {Computer} computer */
  _row(session, computer) {
    const request = sessions.requestFor(session);
    const key = stateKey(session, request);
    const offline = computer !== null && !computer.online;
    const selected = this.selected === session.computer + "/" + session.key;
    const age = formatAge(session.updatedMs || session.endedMs || session.startedMs);
    const meta = [projectOf(session), agentName(session.agent)].filter((part) => part.length > 0).join(" · ");
    return html`<div class=${"lc-srow" + (key === "waiting" ? " waiting" : "") + (selected ? " sel" : "") + (offline ? " off" : "")}>
      <lc-list-row class="lc-listrow" href=${sessionRoute(session.computer, session.key)} flat ?selected=${selected} data-key=${session.key}>
        <span slot="label" class="lc-rbody">
          <span class="lc-rtop">
            <span class="lc-rtitle">${sessionTitle(session)}</span>
            <span class="lc-age">${age}</span>
          </span>
          <span class="lc-rbody2">
            <span class="lc-rmeta">${meta}</span>
            ${key === "waiting" || key === "working"
              ? html`<span class=${"lc-state " + key}>${key === "waiting" ? html`<span class="lc-wdot"></span>` : nothing}${rowStateLabel(session, request)}</span>`
              : nothing}
          </span>
        </span>
      </lc-list-row>
    </div>`;
  }

  /** @param {import("../lib/sessions.js").SessionSummary[]} sessionsList @param {Computer} computer */
  _groupRows(sessionsList, computer) {
    const live = sessionsList.filter((session) => !isEnded(session));
    const ended = sessionsList.filter((session) => isEnded(session));
    const open = sessions.isEarlierOpen(computer.id);
    return html`${live.map((session) => this._row(session, computer))}
      ${ended.length > 0
        ? html`<div class="lc-earlierwrap">
            <lc-button
              class="lc-earlier"
              flat
              aria-expanded=${open ? "true" : "false"}
              @click=${() => sessions.toggleEarlier(computer.id)}
            >
              <span>Earlier · ${ended.length}</span>
              <lc-icon name=${open ? "chevron-down" : "chevron-right"} size="15"></lc-icon>
            </lc-button>
            ${open ? ended.map((session) => this._row(session, computer)) : nothing}
          </div>`
        : nothing}`;
  }

  _body() {
    const status = sessions.status.value;
    if (status === "loading") return this._loading();
    if (status === "empty") return this._empty();
    if (status === "grant") return this._grant();
    if (status === "error") return this._error();
    const computers = sessions.computers.value;
    const allSessions = sessions.sessions.value;
    const requests = sessions.requests.value;
    if (allSessions.length === 0 && computers.length > 0) return this._emptySessions();
    const groups = groupSessions(computers, allSessions, requests);
    return groups.map(
      (group) => html`${this._groupHead(group.computer)}${this._groupRows(group.sessions, group.computer)}`,
    );
  }

  render() {
    const compact = sessions.compact.value;
    const subtitle = listSubtitle({
      computers: sessions.computers.value,
      sessions: sessions.sessions.value,
      requests: sessions.requests.value,
      status: sessions.status.value,
    });
    const sync = formatSync(sessions.generatedMs.value);
    if (!compact)
      return html`<div class="lc-dlhead">
        <div class="lc-dltitle">sessions</div>
        ${subtitle.length > 0 ? html`<div class="lc-dlsub">${subtitle}</div>` : nothing}
      </div>
      <div class="lc-list">${this._body()}</div>`;
    return html`<header class="lc-lhead">
        <div class="lc-approw"><span class="lc-appname">lightcode</span><span class="lc-sync">${sync}</span></div>
        <h1 class="lc-h1">sessions</h1>
        ${subtitle.length > 0 ? html`<div class="lc-sub">${subtitle}</div>` : nothing}
      </header>
      <div class="lc-list">${this._body()}</div>`;
  }
}

View.register("lightcode-sessions", LightcodeSessions);
