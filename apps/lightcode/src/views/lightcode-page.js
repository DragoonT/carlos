import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { currentRoute } from "@lightstart/app/web";
import drive from "../controllers/drive.js";
import sessions from "../controllers/sessions.js";
import { diffTextLines } from "../lib/drive.js";
import { diffRows, transcriptRow } from "./transcript-rows.js";
import { agentName, projectOf, safeDecode } from "../lib/sessions.js";

/** @import { PageItem, PageNode, PluginPage } from "../lib/drive.js" */

class LightcodePage extends View {
  _place() {
    const route = currentRoute.value;
    const params = route?.params ?? {};
    return {
      computer: safeDecode(params.computer),
      key: safeDecode(params.key),
      page: safeDecode(params.page),
      node: safeDecode(params.node),
      item: route?.name === "item",
    };
  }

  _show() {
    const place = this._place();
    if (place.page.length > 0) drive.showPage(this, place);
  }

  firstUpdated() {
    this._show();
  }

  updated() {
    this._show();
  }

  disconnected() {
    drive.leavePage(this);
    return null;
  }

  /** @param {PageNode} node */
  _node(node) {
    const body = html`<span class="lc-nodebody">
        <span class="lc-nodelabel">${node.label}</span>
        ${node.detail.length > 0 ? html`<span class="lc-nodedetail">${node.detail}</span>` : nothing}
      </span>
      ${node.state.length > 0 ? html`<span class="lc-nodestate">${node.state}</span>` : nothing}`;
    if (!node.enabled) return html`<div class="lc-node lc-nodeplain">${body}</div>`;
    return html`<lc-button class="lc-node" flat @click=${() => drive.openNode(node)}>${body}<lc-icon name="chevron-right" size="15"></lc-icon></lc-button>`;
  }

  /** @param {PluginPage} page */
  _nodes(page) {
    if (page.nodes.length === 0) return html`<div class="lc-trnone lc-pagenone">Nothing here yet.</div>`;
    return html`<div class="lc-nodes">${page.nodes.map((node) => this._node(node))}</div>`;
  }

  /** @param {PageItem} item @param {string} agent */
  _item(item, agent) {
    if (item.kind === "agent")
      return html`<div class="lc-tr">
        ${item.rows.length > 0 ? item.rows.map((row) => transcriptRow(row, agent)) : html`<div class="lc-trnone">No steps yet.</div>`}
      </div>`;
    if (item.text.length === 0) return html`<div class="lc-trnone lc-pagenone">It is empty.</div>`;
    if (item.kind === "markdown") return html`<div class="lc-itembody"><lc-markdown .content=${item.text} .remoteImages=${false}></lc-markdown></div>`;
    return html`<div class="lc-itembody"><div class="lc-tres">${item.kind === "diff" ? diffRows(diffTextLines(item.text)) : html`<pre class="lc-pre">${item.text}</pre>`}</div></div>`;
  }

  render() {
    const place = this._place();
    const session = sessions.findSession(place.computer, place.key);
    const page = drive.page.value;
    const item = drive.item.value;
    const error = drive.pageError.value;
    const title = drive.labelOf(place) || item?.title || page?.title || "";
    const info = item !== null ? item.detail : (page?.info ?? "");
    const shown = place.item ? item !== null : page !== null;
    const agent = session === null ? "" : session.agent;
    const under = info || (session === null ? "" : agentName(session.agent) + " · " + projectOf(session));
    return html`<div class=${"lc-session lc-page" + (sessions.compact.value ? "" : " desk")}>
      <header class="lc-pagehead">
        <lc-button class="lc-pageback" flat aria-label="Back" @click=${() => drive.back()}><lc-icon name="chevron-left" size="20"></lc-icon></lc-button>
        <h1 class="lc-pagetitle">${title}</h1>
      </header>
      ${under.length > 0 ? html`<div class="lc-pageinfo">${under}</div>` : nothing}
      ${error.length > 0 ? html`<div class="lc-waitnote error lc-pageerror" role="alert">${error}</div>` : nothing}
      <div class="lc-pagewrap">
        ${item !== null && place.item
          ? this._item(item, agent)
          : page !== null && !place.item
            ? this._nodes(page)
            : !shown && error.length === 0
              ? html`<div class="lc-trnone lc-pagenone">Loading…</div>`
              : nothing}
      </div>
    </div>`;
  }
}

View.register("lightcode-page", LightcodePage);
