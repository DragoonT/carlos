/** @file The chats, pinned first and then the newest. */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { navigate } from "@lightstart/app/web";
import chats from "../controllers/chats.js";
import sync from "../controllers/sync.js";
import { when } from "../lib/thread.js";

class ChatsList extends View {
  render() {
    const rows = chats.rows.value;
    return html`<main class="chats-screen">
      <header class="chats-head"><h1>Chats</h1><span class="chats-status" role="status">${sync.status.value === "ready" ? "" : "Connecting…"}</span></header>
      <div class="chats-rows">
        ${rows.length === 0
          ? html`<lc-empty-state description="No chats yet."></lc-empty-state>`
          : rows.map((row) => key(row.id, html`<lc-conversation-row name=${row.name} seed=${row.id} src=${row.picture} last=${row.last} time=${when(row.at)} .unread=${row.unread} ?muted=${row.muted} ?pinned=${row.pinned} @select=${() => navigate(`/chat/${encodeURIComponent(row.id)}`)}></lc-conversation-row>`))}
      </div>
    </main>`;
  }
}

View.register("chats-list", ChatsList);
