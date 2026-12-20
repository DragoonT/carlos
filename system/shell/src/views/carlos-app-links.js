/**
 * @file Links: the paired computer's saved links, grouped by list as cards with covers, a tag
 * strip and a search field; a card opens the link's page with its details, editable tags and list,
 * notes and actions, and an add sheet gathers a new link.
 */
import View from "@lightstart/light";
import { html, key, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import links from "../controllers/links.js";
import { linkHost, noteDate, splitTags } from "../lib/links.js";

/** @import { HostLink, LinkNote } from "../lib/links.js" */

/**
 * @param {Event} event
 * @returns {string}
 */
const inputValue = (event) => event instanceof CustomEvent && typeof event.detail?.value === "string" ? event.detail.value : event.target instanceof HTMLInputElement ? event.target.value : "";

/** @param {HostLink[]} rows @returns {string[]} */
const listNames = (rows) => [...new Set(rows.map((row) => row.list.trim()).filter((name) => name.length > 0))].sort((left, right) => left.localeCompare(right));

class LinksApp extends View {
  connected() {
    links.attach();
    return null;
  }

  disconnected() {
    links.detach();
    return null;
  }

  _header() {
    const status = links.stateLine.value;
    const error = links.error.value;
    return html`
      <div class="links-head">
        <div class="links-hostline">
          <span class="links-hostname">${links.host.value}</span>
          ${status.length > 0 ? html`<span class="links-status">${status}</span>` : nothing}
        </div>
        ${error.length > 0 ? html`<div class="links-error">${error}</div>` : nothing}
      </div>
    `;
  }

  /** @param {HostLink} link */
  _card(link) {
    const cover = links.covers.value[link.id];
    const title = link.title.trim().length > 0 ? link.title : link.url;
    return html`
      <button type="button" class=${"links-card" + (link.state === "unread" ? " unread" : "")} data-link=${link.id}
        aria-label=${title} @click=${() => links.select(link.id)}>
        ${cover !== undefined ? html`<img class="links-cover" src=${cover} alt="" />` : nothing}
        <span class="links-card-body">
          <span class="links-card-title">${title}</span>
          <span class="links-card-host">${linkHost(link)}</span>
          ${link.description.trim().length > 0 ? html`<span class="links-card-desc">${link.description}</span>` : nothing}
          <span class="links-card-meta">
            ${link.state === "unread" ? html`<span class="links-unread" aria-label=${t("links.card.unread")}></span>` : nothing}
            ${link.tags.map((tag) => html`<span class="links-tag">${tag}</span>`)}
            ${link.notes.length > 0 ? html`<span class="links-notecount">${t("links.note.count", { count: link.notes.length })}</span>` : nothing}
          </span>
        </span>
      </button>
    `;
  }

  _list() {
    const groups = links.groups.value;
    const tags = links.tags.value;
    const active = links.tag.value;
    const showArchived = links.showArchived.value;
    return html`
      <div class="links-tools">
        <lc-search class="links-search" .query=${links.query.value} placeholder=${t("links.search.placeholder")}
          aria-label=${t("links.search.label")} spellcheck="false"
          @search-input=${(/** @type {CustomEvent<string>} */ event) => links.setQuery(event.detail)}></lc-search>
        <button type="button" class="links-toggle" @click=${() => links.toggleArchived()}>
          ${showArchived ? t("links.filter.hideArchived") : t("links.filter.showArchived")}
        </button>
      </div>
      <div class="links-tagstrip">
        <button type="button" class=${"links-tagchip" + (active === null ? " on" : "")} @click=${() => links.setTag(null)}>
          <span>${t("links.filter.all")}</span>
        </button>
        ${tags.map((entry) => html`
          <button type="button" class=${"links-tagchip" + (active === entry.tag ? " on" : "")} @click=${() => links.setTag(entry.tag)}>
            <span>${entry.tag}</span><span class="links-tagcount">${entry.count}</span>
          </button>
        `)}
      </div>
      ${groups.length === 0
        ? html`<lc-empty-state description=${links.links.value.length === 0 ? t("links.empty") : t("links.emptyFiltered")}></lc-empty-state>`
        : groups.map((group) => html`
            <section class="links-group">
              <h2 class="links-group-name">${group.name}</h2>
              <div class="links-cards">${group.links.map((link) => key(link.id, this._card(link)))}</div>
            </section>
          `)}
    `;
  }

  /** @param {HostLink} link @param {LinkNote} note */
  _note(link, note) {
    const editing = links.editingNote.value;
    if (editing !== null && editing.id === note.id) {
      return html`
        <div class="links-note editing">
          <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
            aria-label=${t("links.note.editPlaceholder")} .value=${editing.text}
            ?disabled=${!links.online.value}
            @input=${(/** @type {Event} */ event) => {
              links.editingNote.value = { id: note.id, text: inputValue(event) };
            }}></lc-input>
          <div class="links-note-actions">
            <button type="button" class="links-btn primary" aria-label=${t("links.note.save")}
              ?disabled=${!links.online.value}
              @click=${() => void links.editNote(link.id, note.id, links.editingNote.value?.text ?? "")}>${t("links.note.save")}</button>
            <button type="button" class="links-btn" aria-label=${t("links.note.cancel")}
              @click=${() => {
                links.editingNote.value = null;
              }}>${t("links.note.cancel")}</button>
          </div>
        </div>
      `;
    }
    const date = noteDate(note.createdMs);
    return html`
      <div class="links-note">
        <div class="links-note-text">${note.text}</div>
        <div class="links-note-meta">
          ${date.length > 0 ? html`<span class="links-note-date">${date}</span>` : nothing}
          <button type="button" class="links-linkbtn" aria-label=${t("links.note.edit")}
            ?disabled=${!links.online.value}
            @click=${() => {
              links.editingNote.value = { id: note.id, text: note.text };
            }}>${t("links.note.edit")}</button>
          <button type="button" class="links-linkbtn" aria-label=${t("links.note.remove")}
            ?disabled=${!links.online.value}
            @click=${() => void links.removeNote(link.id, note.id)}>${t("links.note.remove")}</button>
        </div>
      </div>
    `;
  }

  /** @param {HostLink} link */
  _detail(link) {
    const cover = links.covers.value[link.id];
    const title = link.title.trim().length > 0 ? link.title : link.url;
    const online = links.online.value;
    return html`
      <div class="links-detail">
        ${cover !== undefined ? html`<img class="links-detail-cover" src=${cover} alt="" />` : nothing}
        <h1 class="links-detail-title">${title}</h1>
        <div class="links-detail-host">${linkHost(link)}</div>
        ${link.description.trim().length > 0 ? html`<p class="links-detail-desc">${link.description}</p>` : nothing}
        <div class="links-detail-url">${link.url}</div>
        <div class="links-detail-fields">
          <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
            aria-label=${t("links.detail.list")} .value=${link.list} placeholder=${t("links.detail.listPlaceholder")}
            ?disabled=${!online}
            @change=${(/** @type {Event} */ event) => void links.setList(link.id, inputValue(event))}></lc-input>
          <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
            aria-label=${t("links.detail.tags")} .value=${link.tags.join(", ")} placeholder=${t("links.detail.tagsPlaceholder")}
            ?disabled=${!online}
            @change=${(/** @type {Event} */ event) => void links.setTags(link.id, splitTags(inputValue(event)))}></lc-input>
        </div>
        ${link.tags.length > 0 ? html`<div class="links-detail-tags">${link.tags.map((tag) => html`<span class="links-tag">${tag}</span>`)}</div>` : nothing}
        <h2 class="links-notes-title">${t("links.detail.notes")}</h2>
        ${link.notes.length === 0
          ? html`<div class="links-no-notes">${t("links.detail.noNotes")}</div>`
          : link.notes.map((note) => key(note.id, this._note(link, note)))}
        <div class="links-note-add">
          <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
            aria-label=${t("links.note.addPlaceholder")} .value=${links.noteDraft.value}
            placeholder=${t("links.note.addPlaceholder")} ?disabled=${!online}
            @input=${(/** @type {Event} */ event) => {
              links.noteDraft.value = inputValue(event);
            }}></lc-input>
          <button type="button" class="links-btn primary" aria-label=${t("links.note.add")}
            ?disabled=${!online || links.noteDraft.value.trim().length === 0}
            @click=${() => void links.addNote(link.id, links.noteDraft.value)}>${t("links.note.add")}</button>
        </div>
      </div>
    `;
  }

  _sheet() {
    const sheet = links.sheet.value;
    if (sheet === null) return nothing;
    const lists = listNames(links.links.value);
    return html`
      <carlos-sheet ?open=${true} ?grip=${true} title=${t("links.sheet.title")} @close=${() => links.closeSheet()}>
        <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
          aria-label=${t("links.sheet.urlLabel")} placeholder=${t("links.sheet.urlPlaceholder")} .value=${sheet.url}
          @input=${(/** @type {Event} */ event) => links.setSheet({ url: inputValue(event) })}></lc-input>
        <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
          aria-label=${t("links.sheet.titleLabel")} placeholder=${t("links.sheet.titlePlaceholder")} .value=${sheet.title}
          @input=${(/** @type {Event} */ event) => links.setSheet({ title: inputValue(event) })}></lc-input>
        <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
          aria-label=${t("links.sheet.tagsLabel")} placeholder=${t("links.sheet.tagsPlaceholder")} .value=${sheet.tags}
          @input=${(/** @type {Event} */ event) => links.setSheet({ tags: inputValue(event) })}></lc-input>
        <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
          aria-label=${t("links.sheet.listLabel")} placeholder=${t("links.sheet.listPlaceholder")} .value=${sheet.list}
          @input=${(/** @type {Event} */ event) => links.setSheet({ list: inputValue(event) })}></lc-input>
        ${lists.length > 0
          ? html`<div class="links-chips">
              ${lists.map((name) => html`
                <button type="button" class=${"links-tagchip" + (sheet.list === name ? " on" : "")}
                  @click=${() => links.setSheet({ list: name })}><span>${name}</span></button>
              `)}
            </div>`
          : nothing}
        <lc-input class="links-field" type="text" autocomplete="off" spellcheck="false"
          aria-label=${t("links.sheet.noteLabel")} placeholder=${t("links.sheet.notePlaceholder")} .value=${sheet.note}
          @input=${(/** @type {Event} */ event) => links.setSheet({ note: inputValue(event) })}></lc-input>
        ${links.sheetError.value.length > 0 ? html`<div class="links-error">${links.sheetError.value}</div>` : nothing}
        <div slot="actions" class="links-actions">
          <button type="button" class="links-btn" aria-label=${t("links.sheet.cancel")} @click=${() => links.closeSheet()}>${t("links.sheet.cancel")}</button>
          <button type="button" class="links-btn primary" aria-label=${t("links.sheet.add")} ?disabled=${sheet.url.trim().length === 0 || !links.online.value}
            @click=${() => void links.submitAdd()}>${t("links.sheet.add")}</button>
        </div>
      </carlos-sheet>
    `;
  }

  _removeSheet() {
    const id = links.removeId.value;
    if (id === null) return nothing;
    const link = links.links.value.find((entry) => entry.id === id);
    if (link === undefined) return nothing;
    const title = link.title.trim().length > 0 ? link.title : link.url;
    return html`
      <carlos-sheet ?open=${true} ?grip=${true} title=${t("links.sheet.removeTitle", { title })} caption=${t("links.sheet.removeCaption")}
        @close=${() => links.closeRemove()}>
        <div slot="actions" class="links-actions">
          <button type="button" class="links-btn" aria-label=${t("links.sheet.cancel")} @click=${() => links.closeRemove()}>${t("links.sheet.cancel")}</button>
          <button type="button" class="links-btn danger" aria-label=${t("links.action.remove")} ?disabled=${!links.online.value}
            @click=${() => void links.confirmRemove()}>${t("links.action.remove")}</button>
        </div>
      </carlos-sheet>
    `;
  }

  /** @param {HostLink | null} link */
  commandItems(link) {
    if (link === null) return [{ id: "add", icon: "os-plus", short: t("links.action.add").toLowerCase(), long: t("links.action.add"), primary: true }];
    const offline = !links.online.value;
    const read = link.state === "unread" ? t("links.action.markRead") : t("links.action.markUnread");
    const archive = link.state === "archived" ? t("links.action.unarchive") : t("links.action.archive");
    const remove = t("links.action.remove");
    return [
      { id: "open", icon: "os-globe", short: t("links.action.open").toLowerCase(), long: t("links.action.open"), primary: true },
      { id: "read", icon: link.state === "unread" ? "os-check" : "os-square", short: read.toLowerCase(), long: read, disabled: offline },
      { id: "archive", icon: link.state === "archived" ? "os-restore" : "os-archive", short: archive.toLowerCase(), long: archive, disabled: offline },
      { id: "remove", icon: "os-trash", short: remove.toLowerCase(), long: remove, disabled: offline },
    ];
  }

  /** @param {string} id @param {HostLink | null} link */
  command(id, link) {
    if (link === null) {
      if (id === "add") links.openAddSheet();
      return;
    }
    if (id === "open") void links.open(link.id);
    else if (id === "read") void links.toggleRead(link.id);
    else if (id === "archive") void links.archive(link.id);
    else if (id === "remove") links.openRemove(link.id);
  }

  render() {
    if (!links.paired.value) {
      return html`
        <div class="links-app">
          <div class="links-unpaired">${t("links.unpaired")}</div>
        </div>
      `;
    }
    const selected = links.selected.value;
    return html`
      <div class="links-app" data-view=${selected === null ? "list" : "detail"}>
        <carlos-command-bar .items=${this.commandItems(selected)}
          @command=${(/** @type {CustomEvent<{ id: string }>} */ event) => this.command(event.detail.id, selected)}></carlos-command-bar>
        <div class="links-main">
          ${this._header()}
          ${selected === null ? this._list() : this._detail(selected)}
        </div>
        ${this._sheet()}
        ${this._removeSheet()}
      </div>
    `;
  }
}

View.register("carlos-app-links", LinksApp);
