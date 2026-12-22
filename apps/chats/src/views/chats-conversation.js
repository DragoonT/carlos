/** @file One chat: its messages in runs, older ones as the person scrolls up, and the composer. */
import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, key, nothing } from "@lightstart/light/html";
import { signal } from "@lightstart/light/signals";
import { navigate } from "@lightstart/app/web";
import chats from "../controllers/chats.js";
import sync from "../controllers/sync.js";
import { clock, colorOf, placed } from "../lib/thread.js";

/** @import { Message } from "../models/message.js" */

/** @type {Record<string, string>} */
const KINDS = { image: "Photo", video: "Video", voice: "Voice message", audio: "Audio", document: "Document", sticker: "Sticker", location: "Location", contact: "Contact", poll: "Poll", other: "Not shown here yet" };

class ChatsConversation extends View.props({ id: T.string({ defaultValue: "" }) }) {
  _shown = "";
  draft = signal("");
  loading = signal(false);

  firstUpdated() {
    this._enter();
  }

  updated() {
    this._enter();
  }

  get _chat() {
    return decodeURIComponent(this.id);
  }

  _enter() {
    const id = this._chat;
    if (id === this._shown) return;
    this._shown = id;
    this.draft.value = "";
    chats.open(id);
    sync.open(id).catch((error) => console.warn("[chats] a chat was not brought up to date", error));
  }

  async _older() {
    if (this.loading.value) return;
    this.loading.value = true;
    try {
      if (chats.thread.value.length >= chats.shown.value) chats.more();
      else if (await sync.older(this._chat)) chats.more();
    } catch (error) {
      console.warn("[chats] older messages were not loaded", error);
    } finally {
      this.loading.value = false;
    }
  }

  /** @param {CustomEvent<{ value: string }>} event */
  _send(event) {
    this.draft.value = "";
    void sync.send(this._chat, event.detail.value);
  }

  /** @param {Message} row */
  _text(row) {
    if (row.revoked) return "This message was deleted";
    return row.text.length > 0 || row.preview.length > 0 ? row.text : KINDS[row.kind] ?? "";
  }

  render() {
    const chat = chats.rows.value.find((row) => row.id === this._chat);
    const names = chats.names.value;
    return html`<main class="chats-screen">
      <header class="chats-head">
        <button type="button" class="chats-back" aria-label="Back" @click=${() => navigate("/")}><lc-icon name="arrow-left"></lc-icon></button>
        <lc-avatar size="sm" name=${chat?.name ?? ""} seed=${this._chat} src=${chat?.picture ?? ""}></lc-avatar>
        <h1>${chat?.name ?? ""}</h1>
      </header>
      <lc-message-list class="chats-thread" .loading=${this.loading.value} @load-older=${() => void this._older()}>
        ${placed([...chats.thread.value].reverse()).flatMap(({ row, position, timed, day }) => [
          ...day.length > 0 ? [key(`day:${day}`, html`<div class="chats-day">${day}</div>`)] : [],
          key(row.id, html`<lc-message class=${row.revoked ? "chats-deleted" : ""} ?mine=${row.mine} position=${position} text=${this._text(row)} time=${timed || row.state === "failed" ? clock(row.at) : ""} state=${timed || row.state === "failed" ? row.state : ""} author=${chat?.group && !row.mine ? names.get(row.author) ?? "" : ""} authorColor=${colorOf(row.author)} @message-retry=${() => void sync.retry(row.id)}>
            ${row.preview.length > 0 ? html`<img slot="media" class="chats-photo" src=${row.preview} alt="Photo">` : nothing}
            ${Object.keys(row.reactions).length > 0 ? html`<span slot="reactions">${[...new Set(Object.values(/** @type {Record<string, string>} */ (row.reactions)))].join(" ")}</span>` : nothing}
          </lc-message>`),
        ])}
      </lc-message-list>
      <lc-composer label="Message" placeholder="Message" .value=${this.draft.value} @composer-input=${(/** @type {CustomEvent<{ value: string }>} */ event) => { this.draft.value = event.detail.value; }} @composer-send=${(/** @type {CustomEvent<{ value: string }>} */ event) => this._send(event)}></lc-composer>
    </main>`;
  }
}

View.register("chats-conversation", ChatsConversation);
