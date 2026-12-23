// WhatsApp Web on a phone: shows one pane at a time (chat list, or the open conversation) with a
// back button, and tabs over the chat list: All, People, Groups. It never reads message text, names
// or media, and never sends anything. The two-page layout idea comes from Etelis/whatsapp-web-ios
// (MIT).
//
// How it works: WhatsApp's layout root (.two/.three, the ancestor of #side) is made two screens
// wide; the column holding #side is page 1, the column holding #main or the intro panel is page 2,
// and the nearest horizontally scrollable ancestor is scrolled to the right page. Elements are
// found from stable anchors (#side, #main, data-testid), tagged with data-wam="...", and re-tagged
// whenever WhatsApp re-renders. If the anchors can't be found, nothing is applied and WhatsApp's
// own layout stays as it is.
//
// The tabs switch WhatsApp's own chat list filter, so WhatsApp draws the filtered list itself (its
// rows are placed by script: hiding some with CSS would leave holes). That filter is only reachable
// from the page's own scripts, so `pageFilters` below runs there and the tabs talk to it by event.
// If anything it needs is missing, the tabs are not shown and the rest of the adapter goes on.
(() => {
  const html = document.documentElement;

  // Runs in the page's world, once. It must not use anything outside itself.
  function pageFilters() {
    const { Cmd } = window.require('WAWebCmd');
    const { SearchFilters } = window.require('WAWebChatSearchFilters');
    const search = window.require('WAWebChatMessageSearch');
    const { CONTACT, NON_CONTACT, GROUP } = SearchFilters;
    const match = search.matchFilter;
    if (!CONTACT || !NON_CONTACT || !GROUP || typeof match !== 'function' || typeof Cmd.setActiveFilter !== 'function') return;

    // WhatsApp has no filter for one-to-one chats, only for those with a saved contact and those
    // without one. People is both: its "contact" filter, which its interface doesn't offer, takes
    // the two. Every other filter is answered as before.
    const people = (chat, filter) => filter && filter.kind === CONTACT && !filter.label
      ? match(chat, filter) || match(chat, { ...filter, kind: NON_CONTACT })
      : match(chat, filter);
    search.matchFilter = people;
    if (search.matchFilter !== people) return;

    // The Groups pill's id, which differs when the account syncs its lists.
    const groupPill = () => {
      try {
        const { ListType } = window.require('WAWebSchemaLabel');
        const list = window.require('WAWebLabelCollection').LabelCollection.toArray().find((one) => one.type === ListType.GROUPS);
        return list ? 'label_item_' + list.id : 'group-filter';
      } catch {
        return 'group-filter';
      }
    };
    const root = document.documentElement;
    const kinds = { all: null, people: CONTACT, groups: GROUP };
    document.addEventListener('wam-filter', (event) => {
      if (!Object.hasOwn(kinds, event.detail)) return;
      root.setAttribute('data-wam-group-pill', groupPill());
      Cmd.setActiveFilter(kinds[event.detail]);
    });
    root.setAttribute('data-wam-group-pill', groupPill());
    root.setAttribute('data-wam-filters', '');
  }

  // Adds `pageFilters` to the page. WhatsApp's content policy refuses inline scripts and takes
  // blob: ones.
  function startFilters() {
    const url = URL.createObjectURL(new Blob([`(${pageFilters})();`], { type: 'text/javascript' }));
    const script = document.createElement('script');
    script.src = url;
    script.onload = script.onerror = () => {
      URL.revokeObjectURL(url);
      script.remove();
      update();
    };
    html.appendChild(script);
  }

  const words = (html.lang || navigator.language).toLowerCase().startsWith('pt')
    ? { bar: 'Conversas', all: 'Todas', people: 'Pessoas', groups: 'Grupos' }
    : { bar: 'Chats', all: 'All', people: 'People', groups: 'Groups' };
  let chosen = 'all';
  const tabs = document.createElement('div');
  tabs.id = 'wam-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', words.bar);
  for (const id of ['all', 'people', 'groups']) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.textContent = words[id];
    tab.setAttribute('role', 'tab');
    tab.setAttribute('data-wam-tab', id);
    tab.addEventListener('click', () => {
      chosen = id;
      document.dispatchEvent(new CustomEvent('wam-filter', { detail: id }));
    });
    tabs.appendChild(tab);
  }

  // The tab WhatsApp's active filter belongs to: "" for one of its other filters (Unread, a list).
  // People has no pill of its own, so it is on when it was chosen and no pill is.
  function activeTab(row) {
    const pill = row.querySelector('[aria-selected="true"], [aria-pressed="true"]');
    if (!pill) return chosen === 'people' ? 'people' : '';
    if (pill.id === 'all-filter') return 'all';
    return pill.id === 'group-filter' || pill.id === html.getAttribute('data-wam-group-pill') ? 'groups' : '';
  }

  function markTab() {
    const row = tabs.nextElementSibling;
    if (!row) return;
    const active = activeTab(row);
    for (const tab of tabs.children) tab.setAttribute('aria-selected', String(tab.getAttribute('data-wam-tab') === active));
  }

  // The pills change by attribute, which the page's observer below does not watch.
  const pills = new MutationObserver(markTab);
  let watched = null;
  let started = false;

  // Keeps the tabs right above WhatsApp's row of filter pills, wherever it draws it.
  function updateTabs(on) {
    const row = on ? document.querySelector('[data-testid="chat_list_filters_row"]') : null;
    if (row && !started) {
      started = true;
      startFilters();
    }
    if (!row || !html.hasAttribute('data-wam-filters')) {
      tabs.remove();
      return;
    }
    if (tabs.nextElementSibling !== row) row.before(tabs);
    if (watched !== row) {
      watched = row;
      pills.disconnect();
      pills.observe(row, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected', 'aria-pressed'] });
    }
    markTab();
  }

  // The .two/.three child that contains `el`: one of the layout root's columns.
  function columnOf(root, el) {
    while (el && el.parentElement !== root) el = el.parentElement;
    return el;
  }

  // The nearest ancestor of `el` that scrolls horizontally (overflow-x auto or scroll). Once found
  // it is tagged, and adapter.css then sets its overflow-x to hidden, so the tag is checked first:
  // otherwise the next check wouldn't find it and the adapter would switch itself off.
  function scrollerOf(el) {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      if (p.getAttribute('data-wam') === 'scroller') return p;
      const o = getComputedStyle(p).overflowX;
      if (o === 'auto' || o === 'scroll') return p;
    }
    return null;
  }

  function tag(el, name) {
    if (el && el.getAttribute('data-wam') !== name) el.setAttribute('data-wam', name);
  }

  let scroller = null;

  // Finds and tags the parts; turns the adapter on only when all of them exist.
  function update() {
    const side = document.getElementById('side');
    const root = side && side.closest('.two, .three');
    const main = document.getElementById('main');
    const intro = document.querySelector('[data-testid="intro-panel"]');
    const list = root && columnOf(root, side);
    const conv = root && columnOf(root, main || intro);
    scroller = root && scrollerOf(root);
    if (!(root && list && conv && scroller && list !== conv)) {
      html.removeAttribute('data-wam-on');
      updateTabs(false);
      return;
    }
    tag(root, 'root');
    tag(list, 'list');
    tag(conv, 'conv');
    tag(scroller, 'scroller');
    html.setAttribute('data-wam-on', '');
    showPage(main ? 2 : 1);
    updateTabs(true);
  }

  function showPage(page) {
    if (html.getAttribute('data-wam-page') !== String(page)) html.setAttribute('data-wam-page', String(page));
    const left = page === 2 ? scroller.clientWidth : 0;
    if (Math.abs(scroller.scrollLeft - left) > 1) scroller.scrollTo({ left, behavior: 'smooth' });
  }

  // Back: close the chat the way WhatsApp's own Escape key does; #main then disappears and
  // update() slides back to the list.
  const back = document.createElement('button');
  back.id = 'wam-back';
  back.type = 'button';
  back.textContent = '←';
  back.setAttribute('aria-label', 'Back to chats');
  back.addEventListener('click', () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
    setTimeout(update, 50);
  });
  document.body.appendChild(back);

  // WhatsApp re-renders often: re-check after DOM changes, at most once per animation frame.
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', update);
  update();
})();
