// The lightcode canvas: seeing and steering coding-agent sessions on the computers paired through
// carlOS's AI host, from the phone and from the desktop. Drawn in carlOS's own themes: Cobalt on the
// phone (the Mustache look's default) and Night on the desktop, with square corners, solid surfaces
// and Selawik; the terminal's monospaced log is the app's content, not a costume.
import { icon, board as systemBoard } from "../system/board.mjs";
import { statusBar, navbar, button, field, notification, taskbar } from "../system/tags.mjs";
import { themeClasses } from "../system/tokens.mjs";

const PW = 390;
const PH = 844;
const DW = 1440;
const DH = 900;

const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const themed = (theme, markup) => markup.replace('class="screen', `class="theme-${theme} themed screen`);

const css = `
${themeClasses()}

/* ---------- The app's shared grammar: square, solid, monospaced where the work is data ---------- */
.screen { position: absolute; inset: 0; display: flex; flex-direction: column; color: var(--text); background: var(--ground); padding-bottom: var(--navbar-clear); }
.lcs-num { font-variant-numeric: tabular-nums; }
.lcs-mark { display: grid; place-items: center; width: 34px; height: 34px; flex: none; background: var(--field); color: var(--text); font: 600 14px/1 var(--font); }
.lcs-mark.wait { background: var(--warning); color: var(--night); }
.lcs-wdot { display: inline-block; width: 8px; height: 8px; flex: none; background: var(--warning); }

/* ---------- Phone: the list of computers and their sessions ---------- */
.lcs-lhead { padding: 6px 16px 8px; flex: none; }
.lcs-approw { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.lcs-appname { font: 600 13px/1.2 var(--font); color: var(--text); }
.lcs-sync { font: var(--type-caption); color: var(--text2); white-space: nowrap; }
.lcs-h1 { margin: 2px 0 0; font: 300 34px/1.1 var(--font); letter-spacing: -0.01em; color: var(--text); }
.lcs-sub { margin-top: 4px; font: var(--type-body); color: var(--text2); }
.lcs-list { flex: 1; min-height: 0; overflow: hidden; padding-bottom: 6px; }
.lcs-comp { margin-top: 4px; }
.lcs-comphead { display: flex; align-items: baseline; gap: 8px; padding: 8px 16px 4px; }
.lcs-compname { font: 600 13px/1.3 var(--font); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-compmeta { margin-left: auto; flex: none; font: var(--type-caption); color: var(--text2); white-space: nowrap; }
.lcs-comp.off .lcs-compname, .lcs-comp.off .lcs-compmeta { color: var(--text2); }

.lcs-row { position: relative; display: grid; grid-template-columns: 34px 1fr; gap: 10px; align-items: start; padding: 9px 16px 10px; color: var(--text); }
.lcs-row.sel { background: var(--accent-soft); }
.lcs-row.sel::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--accent); }
.lcs-rbody { min-width: 0; }
.lcs-rtop { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.lcs-proj { font: 600 12px/1.25 var(--mono); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.lcs-age { margin-left: auto; flex: none; font: 400 12px/1.2 var(--font); color: var(--text2); white-space: nowrap; }
.lcs-rtitle { margin-top: 2px; font: 400 15px/1.3 var(--font); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-rmeta { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; min-width: 0; font: 400 12px/1.25 var(--font); color: var(--text2); }
.lcs-agentline { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-state { margin-left: auto; flex: none; display: inline-flex; align-items: center; gap: 5px; font: 600 12px/1.25 var(--font); color: var(--text); white-space: nowrap; }
.lcs-ract { margin-top: 3px; font: 400 12px/1.3 var(--font); color: var(--text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-row.waiting .lcs-ract { color: var(--text); }
.lcs-row.off .lcs-mark { background: var(--field); color: var(--text2); }
.lcs-row.off .lcs-mark.wait { background: var(--field); color: var(--text2); }
.lcs-row.off .lcs-proj, .lcs-row.off .lcs-rtitle, .lcs-row.off .lcs-state, .lcs-row.off .lcs-ract, .lcs-row.off .lcs-age, .lcs-row.off .lcs-agentline { color: var(--text2); }
.lcs-row.off .lcs-state .lcs-wdot { background: var(--text2); }
.lcs-row.off .lcs-state { font-weight: 400; }
.lcs-row.off .lcs-ract { font-weight: 400; }

/* Empty, loading and error blocks in the list */
.lcs-empty { display: flex; flex-direction: column; align-items: flex-start; padding: 56px 16px 16px; }
.lcs-emptyicon { display: grid; place-items: center; width: 48px; height: 48px; background: var(--field); color: var(--text); margin-bottom: 18px; }
.lcs-empty .lcs-etitle { font: 300 24px/1.2 var(--font); letter-spacing: -0.01em; color: var(--text); }
.lcs-empty .lcs-ecap { margin-top: 8px; font: 400 15px/1.5 var(--font); color: var(--text2); max-width: 34ch; }
.lcs-empty .lcs-eact { margin-top: 20px; }
.lcs-empty .lcs-efoot { margin-top: 10px; font: 400 12px/1.35 var(--font); color: var(--text2); }
.lcs-sk { background: var(--surface); height: 12px; }
.lcs-skhead { width: 120px; height: 12px; margin: 14px 16px 8px; }
.lcs-skrow { display: grid; grid-template-columns: 34px 1fr; gap: 10px; padding: 10px 16px; }
.lcs-sksq { width: 34px; height: 34px; background: var(--surface); }
.lcs-skcol { display: flex; flex-direction: column; gap: 8px; padding-top: 2px; }
.lcs-skcol .w60 { width: 60%; } .lcs-skcol .w85 { width: 85%; } .lcs-skcol .w40 { width: 40%; }
.lcs-loadingline { padding: 4px 16px 6px; font: 400 13px/1.4 var(--font); color: var(--text2); }

/* ---------- Phone: one session, live ---------- */
.lcs-shead { padding: 2px 16px 10px; flex: none; background: var(--ground); }
.lcs-shtop { display: flex; align-items: center; gap: 4px; }
.lcs-iconbtn { display: grid; place-items: center; width: 44px; height: 44px; margin-left: -12px; flex: none; color: var(--text); }
.lcs-shmain { min-width: 0; flex: 1; }
.lcs-shrow { display: flex; align-items: center; gap: 8px; min-width: 0; }
.lcs-folder { display: inline-flex; align-items: center; gap: 5px; min-width: 0; font: 600 12px/1.25 var(--mono); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-folder svg { flex: none; }
.lcs-shtitle { margin-top: 2px; font: 400 15px/1.3 var(--font); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-shmeta { display: flex; align-items: center; gap: 8px; margin-top: 6px; min-width: 0; font: 400 12px/1.25 var(--font); color: var(--text2); }
.lcs-shmeta .lcs-ag { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-shmeta .lcs-shstats { margin-left: auto; flex: none; display: flex; align-items: center; gap: 8px; color: var(--text); font-size: 12px; }
.lcs-meter { display: inline-block; width: 46px; height: 4px; margin-left: 2px; background: var(--field); vertical-align: middle; }
.lcs-meter i { display: block; height: 100%; background: var(--text); }
.lcs-ctx { white-space: nowrap; }
.lcs-ctx b { font-weight: 600; }

/* Transcript: bottom-aligned, long, clipped at the top where older turns scroll away. */
.lcs-trwrap { position: relative; flex: 1; min-height: 0; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 40px); mask-image: linear-gradient(to bottom, transparent 0, #000 40px); }
.lcs-tr { position: absolute; left: 0; right: 0; bottom: 0; padding: 0 16px 10px; display: flex; flex-direction: column; gap: 8px; }
.lcs-u { align-self: flex-start; max-width: 94%; padding: 8px 10px; background: var(--field); color: var(--text); }
.lcs-ucap { font: 400 12px/1.2 var(--font); color: var(--text2); margin-bottom: 3px; }
.lcs-ubody { font: 400 14px/1.45 var(--font); color: var(--text); overflow-wrap: anywhere; }
.lcs-a { color: var(--text); }
.lcs-acap { display: flex; align-items: baseline; gap: 6px; margin-bottom: 2px; font: 400 12px/1.2 var(--font); color: var(--text2); }
.lcs-abody { font: 400 14px/1.5 var(--font); color: var(--text); overflow-wrap: anywhere; }
.lcs-caret { display: inline-block; width: 2px; height: 15px; margin-left: 2px; vertical-align: -2px; background: var(--text); }

/* Tool calls: one line collapsed, the result below when open. */
.lcs-tool { background: transparent; }
.lcs-thead { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 10px; background: var(--surface); color: var(--text); }
.lcs-ticon { display: grid; place-items: center; flex: none; color: var(--text); }
.lcs-tsum { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font: 400 12px/1.25 var(--font); color: var(--text); }
.lcs-verb { font-weight: 600; }
.lcs-tcode { font: 400 12px/1.3 var(--mono); color: var(--text); }
.lcs-tstat { display: inline-flex; align-items: center; gap: 4px; flex: none; font: 400 12px/1.2 var(--font); color: var(--text); white-space: nowrap; }
.lcs-tchev { display: grid; place-items: center; flex: none; color: var(--text); }
.lcs-tres { padding: 8px 12px 10px; background: var(--field); color: var(--text); }
.lcs-pre { margin: 0; font: 400 12px/1.55 var(--mono); color: var(--text); white-space: pre-wrap; overflow-wrap: anywhere; }
.lcs-diffpath { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; font: 600 12px/1.3 var(--mono); color: var(--text); overflow-wrap: anywhere; }
.lcs-diffstat { margin-left: auto; flex: none; font: 400 12px/1.2 var(--font); color: var(--text2); }
.lcs-difflines { display: flex; flex-direction: column; }
.lcs-dl { padding: 0 2px; font: 400 12px/1.55 var(--mono); color: var(--text); white-space: pre-wrap; overflow-wrap: anywhere; }
.lcs-dl.add { background: color-mix(in srgb, var(--secure) 16%, var(--field)); }
.lcs-dl.del { background: color-mix(in srgb, var(--danger) 16%, var(--field)); }
.lcs-todo { display: flex; flex-direction: column; gap: 6px; }
.lcs-todoitem { display: flex; align-items: flex-start; gap: 8px; font: 400 13px/1.4 var(--font); color: var(--text); }
.lcs-box { display: grid; place-items: center; width: 14px; height: 14px; margin-top: 2px; flex: none; box-shadow: inset 0 0 0 1.5px var(--text2); color: var(--field); }
.lcs-box.done { background: var(--text); box-shadow: none; }
.lcs-box.now { box-shadow: inset 0 0 0 1.5px var(--text); }
.lcs-todoitem.done span:last-child { color: var(--text2); }

/* Subagents: their own small cards inside the turn. */
.lcs-subcard { padding: 9px 10px; background: var(--surface); color: var(--text); }
.lcs-subhead { display: flex; align-items: center; gap: 6px; min-width: 0; font: 600 12px/1.25 var(--font); color: var(--text); }
.lcs-substat { margin-left: auto; flex: none; font: 400 12px/1.2 var(--font); color: var(--text); }
.lcs-subtask { margin-top: 4px; font: 400 13px/1.4 var(--font); color: var(--text); }
.lcs-submeta { margin-top: 3px; font: 400 12px/1.25 var(--font); color: var(--text); }

/* Composer: the field and Send at the thumb; a reason above it when it cannot send. */
.lcs-composerwrap { flex: none; }
.lcs-reason { padding: 8px 16px; background: var(--bar); color: var(--text); font: 400 12px/1.4 var(--font); box-shadow: var(--shadow1); }
.lcs-composer { display: flex; align-items: center; gap: 8px; padding: 8px 12px 10px; background: var(--bar); box-shadow: var(--shadow1); }
.lcs-composer .fieldadd { display: flex; flex: 1; min-width: 0; }
.lcs-composer .fieldadd > lc-input { flex: 1; min-width: 0; }
.lcs-endedbar { padding: 12px 16px; background: var(--bar); color: var(--text); font: 400 13px/1.4 var(--font); box-shadow: var(--shadow1); }

/* ---------- Phone: the panel over the session ---------- */
.lcs-scrim { position: absolute; inset: 0; background: var(--scrim); z-index: 21; }
.lcs-sheet { position: absolute; left: 0; right: 0; bottom: 0; z-index: 22; padding: 0 20px calc(var(--navbar-clear) + 14px); background: var(--color-layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.lcs-grip { width: 36px; height: 4px; margin: 10px auto 14px; background: var(--layer-text2); }
.lcs-skind { display: flex; align-items: center; gap: 6px; font: 600 12px/1.25 var(--font); color: var(--layer-text2); }
.lcs-stitle { margin: 4px 0 0; font: 300 26px/1.15 var(--font); letter-spacing: -0.01em; color: var(--layer-text); overflow-wrap: anywhere; }
.lcs-scap { margin: 8px 0 0; font: 400 14px/1.45 var(--font); color: var(--layer-text2); }
.lcs-cmd { margin: 12px 0 0; padding: 10px 12px; background: var(--layer-quiet); color: var(--layer-text); font: 400 13px/1.5 var(--mono); white-space: pre-wrap; overflow-wrap: anywhere; }
.lcs-sacts { display: flex; flex-direction: column; gap: 8px; margin-top: 18px; }
.lcs-srow { display: flex; gap: 8px; }
.lcs-sacts lc-button, .lcs-srow lc-button { width: 100%; justify-content: center; }
.lcs-opts { display: flex; flex-direction: column; gap: 2px; margin-top: 12px; }
.lcs-opt { display: flex; align-items: center; gap: 10px; min-height: 44px; color: var(--layer-text); font: 400 15px/1.35 var(--font); }
.lcs-radio { width: 18px; height: 18px; flex: none; box-shadow: inset 0 0 0 2px var(--layer-text2); }
.lcs-opt.on .lcs-radio { box-shadow: inset 0 0 0 5px var(--layer-text); }
.lcs-ofield { display: flex; margin-top: 6px; }
.lcs-ofield .fieldadd { display: flex; width: 100%; }
.lcs-ofield .fieldadd > lc-input { flex: 1; min-width: 0; }
.lcs-planlist { margin-top: 12px; display: flex; flex-direction: column; gap: 7px; }
.lcs-planitem { display: flex; gap: 9px; font: 400 14px/1.4 var(--font); color: var(--layer-text); }
.lcs-plannum { width: 18px; flex: none; color: var(--layer-text2); font-variant-numeric: tabular-nums; }

/* ---------- Desktop: one window, the list beside the session ---------- */
body carlos-taskbar .workspaces .workspace { color: var(--text2); }
.lcs-win { color: var(--text); }
.lcs-win .titlebar carlos-app-mark { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16); }
.lcs-dbody { flex: 1; min-height: 0; display: grid; grid-template-columns: 380px 1fr; overflow: hidden; }
.lcs-dlist { display: flex; flex-direction: column; min-height: 0; overflow: hidden; padding: 16px 0 8px; background: var(--pane); color: var(--text); }
.lcs-dlhead { padding: 0 18px 6px; flex: none; }
.lcs-dltitle { font: 300 24px/1.15 var(--font); letter-spacing: -0.01em; color: var(--text); }
.lcs-dlsub { margin-top: 3px; font: var(--type-caption); color: var(--text2); }
.lcs-dlist .lcs-list { padding-bottom: 0; }
.lcs-dlist .lcs-row { padding: 10px 16px; }
.lcs-dlist .lcs-row.sel { background: color-mix(in srgb, var(--accent) 20%, var(--pane)); }
.lcs-dmain { display: flex; flex-direction: column; min-height: 0; overflow: hidden; background: var(--surface); color: var(--text); }
.lcs-dhead { display: flex; align-items: flex-start; gap: 24px; padding: 14px 28px 12px; flex: none; background: var(--surface); color: var(--text); }
.lcs-dhmain { min-width: 0; flex: 1; }
.lcs-dhtop { display: flex; align-items: center; gap: 10px; min-width: 0; }
.lcs-dhtitle { min-width: 0; font: 400 16px/1.3 var(--font); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-dhmeta { display: flex; align-items: baseline; gap: 10px; margin-top: 4px; min-width: 0; font: 400 12px/1.25 var(--font); color: var(--text2); }
.lcs-dhside { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.lcs-dhside .lcs-state { margin-left: 0; }
.lcs-dhstats { display: flex; align-items: center; gap: 12px; font: 400 12px/1.25 var(--font); color: var(--text2); white-space: nowrap; }
.lcs-dhstats b { color: var(--text); font-weight: 600; }
.lcs-dmain .lcs-trwrap { padding: 0; }
.lcs-dmain .lcs-tr { left: 28px; right: auto; width: 860px; max-width: calc(100% - 56px); bottom: 10px; padding: 0; gap: 12px; }
.lcs-dmain .lcs-u, .lcs-dmain .lcs-a { max-width: 620px; }
.lcs-dmain .lcs-thead { background: var(--raised); }
.lcs-dmain .lcs-subcard { background: var(--raised); }
.lcs-dmain .lcs-dhead .lcs-meter { width: 76px; background: var(--field); }
.lcs-dcompwrap { flex: none; }
.lcs-dreason { padding: 9px 28px; background: var(--chrome); color: var(--text); font: 400 13px/1.4 var(--font); }
.lcs-dcomp { display: flex; align-items: center; gap: 10px; padding: 12px 28px 16px; background: var(--chrome); color: var(--text); flex: none; }
.lcs-dcomp .fieldadd { display: flex; flex: 1; min-width: 0; }
.lcs-dcomp .fieldadd > lc-input { flex: 1; min-width: 0; }
.lcs-dendedbar { padding: 14px 28px 18px; background: var(--chrome); color: var(--text); font: 400 13px/1.4 var(--font); flex: none; }
.lcs-dempty { flex: 1; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; padding: 48px 56px; }
.lcs-dempty .lcs-emptyicon { background: var(--raised); }
.lcs-dempty .lcs-etitle { font: 300 28px/1.2 var(--font); letter-spacing: -0.01em; color: var(--text); }
.lcs-dempty .lcs-ecap { margin-top: 8px; max-width: 48ch; font: 400 15px/1.5 var(--font); color: var(--text2); }
.lcs-dempty .lcs-eact { margin-top: 20px; }

/* Desktop dialog: the permission, question or plan panel, centred at 480 px. */
.lcs-dscrim { position: absolute; inset: 0; background: var(--scrim); z-index: 40; }
.lcs-dialog { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 480px; max-height: calc(100% - 72px); overflow: hidden; z-index: 41; padding: 22px 24px 20px; background: var(--color-layer); color: var(--layer-text); box-shadow: var(--shadow4); }
.lcs-dialog .lcs-stitle { font-size: 24px; }
.lcs-dialog .lcs-sacts { margin-top: 20px; }
.lcs-dactions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 20px; flex: none; }
.lcs-dialog .lcs-planlist { margin-top: 14px; }

/* Desktop notification: the tray's flyout, the same notice row the shell keeps. */
.lcs-tray { position: absolute; right: 12px; bottom: 64px; width: 380px; z-index: 15; padding: 14px; background: var(--chrome); color: var(--text); box-shadow: var(--shadow3); }
.lcs-trayhead { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 10px; }
.lcs-trayhead b { font: 600 13px/1.2 var(--font); color: var(--text); }
.lcs-trayact { font: 400 13px/1.2 var(--font); color: var(--text2); }
.lcs-tray notice, .lcs-tray carlos-notice { display: block; }

/* The phone notification banner, in the shell's own component, made visible in a static board. */
carlos-notice.lcs-notice { --carlos-status: 44px; --layout-margin: 16px; }
[data-size="compact"] carlos-notice.lcs-notice .notification-banner { opacity: 1; transform: none; background: var(--field); color: var(--text); }
carlos-notice.lcs-notice .notification-app, carlos-notice.lcs-notice .notification-text { color: var(--text2); }
/* ---------- Driving a session: queued messages, completion over the composer, the session sheet ---------- */
.lcs-shmeta .lcs-agbtn { display: inline-flex; align-items: center; gap: 4px; min-width: 0; color: var(--text); }
.lcs-shmeta .lcs-agbtn span { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-shmeta .lcs-agbtn svg { flex: none; }
.lcs-u.queued { background: transparent; box-shadow: inset 0 0 0 1px var(--field); }
.lcs-u.queued .lcs-ubody { color: var(--text2); }
.lcs-sugg { background: var(--bar); color: var(--text); box-shadow: var(--shadow1); padding: 4px 0; }
.lcs-suggrow { display: flex; align-items: baseline; gap: 10px; min-height: 44px; padding: 11px 16px; }
.lcs-suggname { flex: none; font: 600 13px/1.4 var(--mono); color: var(--text); }
.lcs-suggtext { min-width: 0; font: 400 13px/1.4 var(--font); color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-dcompwrap .lcs-sugg { background: var(--chrome); }
.lcs-dcompwrap .lcs-suggrow { min-height: 32px; padding: 6px 28px; }
.lcs-said { padding: 8px 16px; background: var(--bar); color: var(--text); font: 400 12px/1.4 var(--font); box-shadow: var(--shadow1); }
.lcs-set { margin-top: 14px; }
.lcs-setrow { display: flex; align-items: center; gap: 12px; min-height: 48px; font: 400 16px/1.3 var(--font); color: var(--layer-text); }
.lcs-setrow svg { flex: none; }
.lcs-setval { margin-left: auto; font: 400 14px/1.3 var(--font); color: var(--layer-text2); }
.lcs-setact { margin-top: 10px; padding-top: 6px; border-top: 1px solid var(--layer-quiet); }
.lcs-setsub { display: block; font: 400 12px/1.35 var(--font); color: var(--layer-text2); }
.lcs-pagehead { display: flex; align-items: center; gap: 4px; padding: 2px 16px 6px; flex: none; }
.lcs-pagetitle { margin: 0; font: 300 30px/1.1 var(--font); letter-spacing: -0.01em; color: var(--text); }
.lcs-pageinfo { padding: 0 16px 10px; font: var(--type-body); color: var(--text2); flex: none; }
.lcs-page { flex: 1; min-height: 0; overflow: hidden; }
.lcs-noderow { display: flex; align-items: flex-start; gap: 10px; padding: 10px 16px; color: var(--text); }
.lcs-nodebody { flex: 1; min-width: 0; }
.lcs-nodelabel { font: 400 15px/1.35 var(--font); color: var(--text); overflow-wrap: anywhere; }
.lcs-nodedetail { margin-top: 2px; font: 400 12px/1.35 var(--font); color: var(--text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lcs-nodestate { flex: none; padding-top: 3px; font: 600 12px/1.3 var(--font); color: var(--text); }
.lcs-noderow > svg { flex: none; margin-top: 3px; }
.lcs-itembody { padding: 0 16px; }
.lcs-itembody .lcs-tres { margin-bottom: 8px; }
.lcs-pick { display: flex; align-items: center; gap: 12px; min-height: 48px; font: 400 16px/1.3 var(--font); color: var(--layer-text); }
.lcs-pick svg { margin-left: auto; flex: none; }

[data-size="compact"] carlos-notice.lcs-notice [part~=carlos-notice-mark],
.lcs-tray [part~=carlos-notice-mark] { box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16); }
`;

/* ---------- Data: the two paired computers and the sessions the lightcode hub reports ---------- */
const computers = {
  studio: { key: "studio", name: "Studio", kind: "Mac" },
  linux: { key: "linux", name: "alanleal-730QDA", kind: "Linux" },
};

const sessions = [
  {
    id: "web", computer: "studio", project: "website", title: "Write the release notes for v0.7",
    agent: "Codex", initial: "X", model: "GPT-5.2 Codex", state: "waiting", request: "permission",
    stateRow: "Waiting for you", stateHead: "Waiting for you",
    activity: "Wants to run git push --force-with-lease origin main", age: "2 min", cost: "$0.19", ctx: 21, tokens: "42k / 200k",
  },
  {
    id: "unix", computer: "studio", project: "lightos", title: "Fix the Backend e2e on the phone build",
    agent: "Claude Code", initial: "C", model: "Opus 4.5", state: "working", request: null,
    stateRow: "Working", stateHead: "Working on a turn",
    activity: "Running pnpm test --filter @carlos/backend", age: "just now", cost: "$0.42", ctx: 38, tokens: "76k / 200k",
  },
  {
    id: "docs", computer: "studio", project: "docs", title: "Tidy the making guide",
    agent: "opencode", initial: "O", model: "Qwen3 Coder", state: "idle", request: null,
    stateRow: "Idle", stateHead: "Idle",
    activity: "Last: Read docs/apps/making.md", age: "18 min", cost: "$0.06", ctx: 9, tokens: "18k / 200k",
  },
  {
    id: "cam", computer: "linux", project: "devices", title: "Add the Redmi camera manifest",
    agent: "light", initial: "L", model: "light-1", state: "waiting", request: "question",
    stateRow: "Waiting for you", stateHead: "Waiting for you",
    activity: "Asks: Which camera sensor is on this Redmi?", age: "4 min", cost: "$0.03", ctx: 14, tokens: "28k / 200k",
  },
  {
    id: "cli", computer: "linux", project: "light", title: "Split the design CLI renderer",
    agent: "opencode", initial: "O", model: "Qwen3 Coder", state: "working", request: null,
    stateRow: "Working", stateHead: "Working on a turn",
    activity: "Editing packages/design/render.ts", age: "1 min", cost: "$0.11", ctx: 27, tokens: "54k / 200k",
  },
  {
    id: "rev", computer: "linux", project: "lightos", title: "Review the AI host pairing change",
    agent: "Claude Code", initial: "C", model: "Sonnet 4.5", state: "idle", request: null,
    stateRow: "Idle", stateHead: "Idle",
    activity: "Last: Read docs/ARCHITECTURE.md", age: "12 min", cost: "$0.08", ctx: 19, tokens: "38k / 200k",
  },
  {
    id: "ssh", computer: "linux", project: "dotfiles", title: "Rotate the SSH config include",
    agent: "light", initial: "L", model: "light-1", state: "ended", request: null,
    stateRow: "Ended", stateHead: "Ended",
    activity: "Finished · 14:02", age: "31 min", cost: "$0.04", ctx: 6, tokens: "12k / 200k",
  },
];

const session = (id) => sessions.find((s) => s.id === id);
const comp = (id) => computers[id];

const waitingOrder = (list) => [...list].sort((a, b) => Number(b.state === "waiting") - Number(a.state === "waiting"));

const stateMarkup = (s, { head = false } = {}) => {
  const label = head ? s.stateHead : s.stateRow;
  const waiting = s.state === "waiting";
  return `<span class="lcs-state">${waiting ? '<span class="lcs-wdot"></span>' : ""}${esc(label)}</span>`;
};

const rowPhone = (s, { sel = false, off = false } = {}) => `
  <div class="lcs-row${s.state === "waiting" ? " waiting" : ""}${sel ? " sel" : ""}${off ? " off" : ""}">
    <span class="lcs-mark${s.state === "waiting" ? " wait" : ""}">${esc(s.initial)}</span>
    <div class="lcs-rbody">
      <div class="lcs-rtop"><span class="lcs-proj">${esc(s.project)}</span><span class="lcs-age">${esc(s.age)}</span></div>
      <div class="lcs-rtitle">${esc(s.title)}</div>
      <div class="lcs-rmeta"><span class="lcs-agentline">${esc(s.agent)} · ${esc(s.model)}</span>${stateMarkup(s)}</div>
      <div class="lcs-ract">${esc(s.activity)}</div>
    </div>
  </div>`;

const compHead = (c, meta, off = false) => `
  <div class="lcs-comphead lcs-comp${off ? " off" : ""}">
    <span class="lcs-compname">${esc(c.name)} · ${esc(c.kind)}</span>
    <span class="lcs-compmeta">${esc(meta)}</span>
  </div>`;

const listPhone = (body, { subtitle, header = true } = {}) => `
  ${header ? `<header class="lcs-lhead">
    <div class="lcs-approw"><span class="lcs-appname">lightcode</span><span class="lcs-sync">synced now</span></div>
    <div class="lcs-h1">sessions</div>
    <div class="lcs-sub">${subtitle}</div>
  </header>` : ""}
  <div class="lcs-list">${body}</div>`;

const deskListHead = (subtitle) => `<div class="lcs-dlhead"><div class="lcs-dltitle">sessions</div><div class="lcs-dlsub">${subtitle}</div></div>`;

const phoneScreen = (inner, { overlay = "", time = "14:32" } = {}) =>
  themed("cobalt", `<div class="screen lcs-phone">${statusBar({ time })}${inner}${overlay}${navbar()}</div>`);

const deskWindow = ({ left, right, overlay = "", title = "lightcode" }) => {
  const app = { id: "lightcode", name: "lightcode", color: "#0b0e14", icon: { name: "terminal" } };
  const props = esc(JSON.stringify({ app, title }));
  const win = `<carlos-window class="lcs-win" data-props='${props}' focused style="--layout-titlebar:40px;left:0;top:0;width:${DW}px;height:${DH - 52}px"><div style="display:flex;flex-direction:column;min-height:0;flex:1"><div class="lcs-dbody"><aside class="lcs-dlist">${left}</aside><main class="lcs-dmain">${right}</main></div></div></carlos-window>`;
  return `${win}${overlay}${taskbar({ pinned: ["browser", "terminal", "files", "settings"] })}`;
};

/* ---------- Transcript pieces ---------- */
const userMsg = (text, when = "2 min ago") => `<div class="lcs-u"><div class="lcs-ucap">You · ${esc(when)}</div><div class="lcs-ubody">${text}</div></div>`;
const agentMsg = (who, time, text, { streaming = false } = {}) => `<div class="lcs-a"><div class="lcs-acap">${esc(who)} · ${esc(time)}</div><div class="lcs-abody">${text}${streaming ? '<span class="lcs-caret"></span>' : ""}</div></div>`;

const toolRow = ({ iconName = "terminal", verb, summary, status = "Done", open = false, result = "" }) => {
  const st = status === "Done" ? `${icon("check", 13)}` : status === "Failed" ? `${icon("x", 13)}` : "";
  return `<div class="lcs-tool${open ? " open" : ""}">
    <div class="lcs-thead">
      <span class="lcs-ticon">${icon(iconName, 15)}</span>
      <span class="lcs-tsum"><span class="lcs-verb">${esc(verb)}</span> <span class="lcs-tcode">${summary}</span></span>
      <span class="lcs-tstat">${st}<span>${esc(status)}</span></span>
      <span class="lcs-tchev">${icon(open ? "down" : "chevron", 15)}</span>
    </div>
    ${open ? `<div class="lcs-tres">${result}</div>` : ""}
  </div>`;
};

const pre = (text) => `<pre class="lcs-pre">${esc(text)}</pre>`;

const diffResult = (path, stat, lines) => `<div class="lcs-diffpath">${icon("notes", 13)}<span>${esc(path)}</span><span class="lcs-diffstat">${esc(stat)}</span></div><div class="lcs-difflines">${lines.map(([kind, text]) => `<div class="lcs-dl ${kind}">${esc(text)}</div>`).join("")}</div>`;

const todoResult = (items) => `<div class="lcs-todo">${items.map(([state, text]) => `<div class="lcs-todoitem${state === "done" ? " done" : ""}"><span class="lcs-box ${state === "done" ? " done" : state === "now" ? " now" : ""}">${state === "done" ? icon("check", 10) : ""}</span><span>${esc(text)}</span></div>`).join("")}</div>`;

const subagentCard = ({ name, task, status, model, steps }) => `<div class="lcs-subcard">
  <div class="lcs-subhead">${icon("user", 15)}<span>Subagent · ${esc(name)}</span><span class="lcs-substat">${esc(status)}</span></div>
  <div class="lcs-subtask">${esc(task)}</div>
  <div class="lcs-submeta">${esc(model)} · ${esc(steps)}</div>
</div>`;

const transcript = (items) => `<div class="lcs-trwrap"><div class="lcs-tr">${items.join("")}</div></div>`;

/* ---------- Header and composer, phone and desktop ---------- */
const phoneHeader = (s, { stateOverride = null, back = false, controls = false } = {}) => {
  const c = comp(s.computer);
  const state = stateOverride ?? s.stateHead;
  const waiting = state === "Waiting for you";
  return `<header class="lcs-shead">
    <div class="lcs-shtop">
      ${back ? `<span class="lcs-iconbtn" aria-hidden="true">${icon("left", 20)}</span>` : ""}
      <div class="lcs-shmain">
        <div class="lcs-shrow">
          <span class="lcs-folder">${icon("folder", 13)}<span>${esc(s.project)}</span></span>
          <span class="lcs-state">${waiting ? '<span class="lcs-wdot"></span>' : ""}${esc(state)}</span>
        </div>
        <div class="lcs-shtitle">${esc(s.title)}</div>
      </div>
    </div>
    <div class="lcs-shmeta">
      ${controls ? `<span class="lcs-agbtn"><span>${esc(s.agent)} · ${esc(s.model)} · high · ask</span>${icon("down", 13)}</span>` : `<span class="lcs-ag">${esc(s.agent)} · ${esc(s.model)} · ${esc(c.name)}</span>`}
      <span class="lcs-shstats"><span class="lcs-num">${esc(s.cost)}</span><span class="lcs-ctx">Context <b class="lcs-num">${s.ctx}%</b><span class="lcs-meter"><i style="width:${s.ctx}%"></i></span></span></span>
    </div>
  </header>`;
};

const deskHeader = (s, { stateOverride = null } = {}) => {
  const c = comp(s.computer);
  const state = stateOverride ?? s.stateHead;
  const waiting = state === "Waiting for you";
  return `<header class="lcs-dhead">
    <div class="lcs-dhmain">
      <div class="lcs-dhtop"><span class="lcs-folder">${icon("folder", 13)}<span>${esc(s.project)}</span></span><span class="lcs-dhtitle">${esc(s.title)}</span></div>
      <div class="lcs-dhmeta"><span>${esc(s.agent)} · ${esc(s.model)}</span><span>on ${esc(c.name)}</span><span>${esc(s.age)}</span></div>
    </div>
    <div class="lcs-dhside">
      <span class="lcs-state">${waiting ? '<span class="lcs-wdot"></span>' : ""}${esc(state)}</span>
      <span class="lcs-dhstats"><span class="lcs-num">${esc(s.cost)}</span><span class="lcs-ctx">Context <b class="lcs-num">${s.ctx}%</b><span class="lcs-meter"><i style="width:${s.ctx}%"></i></span></span></span>
    </div>
  </header>`;
};

const composerPhone = (s, { disabled = false, reason = "" } = {}) => {
  if (disabled) {
    return `<div class="lcs-composerwrap"><div class="lcs-reason">${esc(reason)}</div><div class="lcs-composer"><span class="fieldadd" style="flex:1"><lc-input size="lg" placeholder="Message ${esc(s.agent)}…" disabled></lc-input></span><lc-button primary size="lg" icon="os-send" disabled>Send</lc-button></div></div>`;
  }
  return `<div class="lcs-composerwrap"><div class="lcs-composer">${field({ icon: "", text: `Message ${s.agent}…`, touch: true, extra: 'style="flex:1"' })}${button("Send", { icon: "send", primary: true, touch: true })}</div></div>`;
};

const composerDesk = (s, { disabled = false, reason = "" } = {}) => {
  if (disabled) {
    return `<div class="lcs-dcompwrap"><div class="lcs-dreason">${esc(reason)}</div><div class="lcs-dcomp"><span class="fieldadd" style="flex:1"><lc-input placeholder="Message ${esc(s.agent)}…" disabled></lc-input></span><lc-button primary icon="os-send" disabled>Send</lc-button></div></div>`;
  }
  return `<div class="lcs-dcompwrap"><div class="lcs-dcomp">${field({ icon: "", text: `Message ${s.agent}…`, extra: 'style="flex:1"' })}${button("Send", { icon: "send", primary: true })}</div></div>`;
};

/* ---------- Driving a session ---------- */
const queuedMsg = (text) => `<div class="lcs-u queued"><div class="lcs-ucap">You · queued</div><div class="lcs-ubody">${text}</div></div>`;
const suggestions = (rows) => `<div class="lcs-sugg">${rows.map(([name, text]) => `<div class="lcs-suggrow"><span class="lcs-suggname">${esc(name)}</span><span class="lcs-suggtext">${esc(text)}</span></div>`).join("")}</div>`;
const COMMANDS = [["/compact", "summarize the conversation, freeing context"], ["/new", "a fresh session"], ["/model", "the model it runs on"], ["/effort", "the agent’s effort"], ["/btw", "a side question, kept out of the conversation"]];
const composerDrive = (s, { typed = "", action = "Stop", rows = null } = {}) => `<div class="lcs-composerwrap">${rows ? suggestions(rows) : ""}<div class="lcs-composer">${field({ icon: "", text: typed || `Message ${s.agent}…`, touch: true, extra: 'style="flex:1"' })}${button(action, { icon: action === "Stop" ? "x" : "send", primary: true, touch: true })}</div></div>`;
const setRow = (label, value) => `<div class="lcs-setrow"><span>${esc(label)}</span><span class="lcs-setval">${esc(value)}</span>${icon("chevron", 15)}</div>`;
const actRow = (label, sub) => `<div class="lcs-setrow"><span>${esc(label)}<span class="lcs-setsub">${esc(sub)}</span></span></div>`;
const nodeRow = ({ label, detail = "", state = "", opens = true }) => `<div class="lcs-noderow"><div class="lcs-nodebody"><div class="lcs-nodelabel">${esc(label)}</div>${detail ? `<div class="lcs-nodedetail">${esc(detail)}</div>` : ""}</div>${state ? `<span class="lcs-nodestate">${esc(state)}</span>` : ""}${opens ? icon("chevron", 15) : ""}</div>`;
const pluginPage = (title, info, body) => phoneScreen(`<header class="lcs-pagehead"><span class="lcs-iconbtn" aria-hidden="true">${icon("left", 20)}</span><h1 class="lcs-pagetitle">${esc(title)}</h1></header><div class="lcs-pageinfo">${esc(info)}</div><div class="lcs-page">${body}</div>`);
const driveSheet = (inner) => `<div class="lcs-scrim"></div><div class="lcs-sheet"><div class="lcs-grip"></div>${inner}</div>`;
const sessionSheet = (s) => driveSheet(`<div class="lcs-skind">${icon("terminal", 13)}<span>${esc(s.agent)} · ${esc(s.project)} · ${esc(comp(s.computer).name)}</span></div>
  <h2 class="lcs-stitle">session</h2>
  <div class="lcs-set">${setRow("Model", s.model)}${setRow("Effort", "high")}${setRow("Approval", "ask")}</div>
  <div class="lcs-setact">${setRow("Agents", "4 subagents · 2 running")}${setRow("Git", "main, 2 ahead")}${setRow("Skills", "31 skills")}</div>
  <div class="lcs-setact">${actRow("Compact", "Summarizes the conversation, freeing context")}${actRow("New session", "Starts over in the same window and folder")}${actRow("End session", "Closes its lightcode; it can be resumed")}</div>`);
const modelSheet = (s) => driveSheet(`<div class="lcs-skind">${icon("terminal", 13)}<span>${esc(s.agent)} · ${esc(s.project)}</span></div>
  <h2 class="lcs-stitle">model</h2>
  <p class="lcs-scap">Claude Code’s prompt cache starts over with another model.</p>
  <div class="lcs-set">${[["opus[1m]", true], ["fable[1m]"], ["sonnet"], ["haiku"]].map(([name, on]) => `<div class="lcs-pick"><span>${esc(name)}</span>${on ? icon("check", 18) : ""}</div>`).join("")}</div>`);
const driveSession = (s, { composer, items = driveItems(), overlay = "" } = {}) => phoneScreen(`${phoneHeader(s, { back: true, controls: true })}${transcript(items)}${composer ?? composerDrive(s)}`, { overlay });
const driveItems = () => [...liveItemsPhone(), queuedMsg("When it passes, write the numbers in docs/measurements.md.")];

const endedBarPhone = (s) => `<div class="lcs-endedbar">This session ended at 14:02. The transcript is read-only.</div>`;
const endedBarDesk = (s) => `<div class="lcs-dendedbar">This session ended at 14:02 · Read-only transcript</div>`;

/* ---------- Desktop pane builders ---------- */
const listBody = (ids, { sel = null, offComps = [] } = {}) => ["studio", "linux"].map((cid) => {
  const list = ids.filter((id) => session(id).computer === cid).map((id) => session(id));
  if (list.length === 0) return "";
  const c = comp(cid);
  const off = offComps.includes(cid);
  const meta = off ? "Out of reach · last seen 09:41" : (cid === "studio" ? "Reachable · Mac" : "Reachable · Linux");
  return `${compHead(c, meta, off)}${waitingOrder(list).map((s) => rowPhone(s, { sel: s.id === sel, off })).join("")}`;
}).join("");

const deskList = (ids, { sel = null, subtitle, offComps = [] } = {}) => `${deskListHead(subtitle)}<div class="lcs-list">${listBody(ids, { sel, offComps })}</div>`;

const phoneList = (ids, { subtitle, offComps = [], sel = null } = {}) => listPhone(listBody(ids, { sel, offComps }), { subtitle });

/* ---------- Session content ---------- */
const liveItemsPhone = () => [
  userMsg("The Backend e2e on the phone build fails after the settings refactor. Fix it and run the shell and backend suites.", "3 min ago"),
  agentMsg("Claude Code", "3 min ago", "I’ll run the shell suite, then reproduce the Backend e2e failure."),
  toolRow({ iconName: "search", verb: "Search", summary: 'system/shell for "Pair a computer"', status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm --filter @carlos/shell test", status: "Done", open: true, result: pre(`> @carlos/shell test
> node --test src/lib/*.test.js src/views/*.test.js

ℹ tests 42
ℹ pass 42
ℹ fail 0
ℹ duration_ms 1214`) }),
  agentMsg("Claude Code", "just now", "The shell suite passes. The Backend e2e still expects the old Settings row, so I’m updating that test and running both suites together to confirm the pairing sheet still opens.", { streaming: true }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm test --filter @carlos/backend", status: "Running…" }),
];

const diffItemsPhone = () => [
  toolRow({ iconName: "tasks", verb: "Plan", summary: "4 steps · 2 done", status: "Done", open: true, result: todoResult([
    ["done", "Reproduce the Backend e2e failure"],
    ["done", "Find the Settings row the test expects"],
    ["now", "Update the e2e and view"],
    ["todo", "Run both suites and read the result"],
  ]) }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "system/shell/src/views/carlos-settings.js", status: "Done", open: true, result: diffResult("system/shell/src/views/carlos-settings.js", "+4 −2", [
    ["ctx", " export const pairRow = `<div class=\"arow\">"],
    ["del", "-  <div class=\"grow\"><div class=\"nm\">${name}</div></div>"],
    ["add", "+  <div class=\"lcs-grow\"><div class=\"lcs-nm\">${name}</div></div>"],
    ["add", "+  <span class=\"val\">${icon(\"chevron\", 18)}</span>"],
    ["ctx", " </div>`;"],
  ]) }),
  subagentCard({ name: "Explore", task: "Read the shell’s Settings views and the mobile canvas", status: "Done", model: "Haiku 4.5", steps: "6 tool calls · 48 s" }),
  agentMsg("Claude Code", "just now", "The diff is in place. Now I’m running the Backend e2e against the updated row.", { streaming: true }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm test --filter @carlos/backend", status: "Running…" }),
];

const liveItemsDesk = () => [
  userMsg("The Backend e2e on the phone build fails after the settings refactor. Fix it and run the shell and backend suites.", "3 min ago"),
  agentMsg("Claude Code", "3 min ago", "I’ll run the shell suite, then reproduce the Backend e2e failure."),
  toolRow({ iconName: "search", verb: "Search", summary: 'system/shell for "Pair a computer"', status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm --filter @carlos/shell test", status: "Done", open: true, result: pre(`> @carlos/shell test
> node --test src/lib/*.test.js src/views/*.test.js

ℹ tests 42
ℹ pass 42
ℹ fail 0
ℹ duration_ms 1214`) }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "system/shell/src/views/carlos-settings.js", status: "Done", open: true, result: diffResult("system/shell/src/views/carlos-settings.js", "+4 −2", [
    ["ctx", " export const pairRow = `<div class=\"arow\">"],
    ["del", "-  <div class=\"grow\"><div class=\"nm\">${name}</div></div>"],
    ["add", "+  <div class=\"lcs-grow\"><div class=\"lcs-nm\">${name}</div></div>"],
    ["add", "+  <span class=\"val\">${icon(\"chevron\", 18)}</span>"],
    ["ctx", " </div>`;"],
  ]) }),
  toolRow({ iconName: "tasks", verb: "Plan", summary: "4 steps · 2 done", status: "Done", open: false }),
  subagentCard({ name: "Explore", task: "Read the shell’s Settings views and the mobile canvas", status: "Done", model: "Haiku 4.5", steps: "6 tool calls · 48 s" }),
  agentMsg("Claude Code", "just now", "The diff is in place. Now I’m running the Backend e2e against the updated row.", { streaming: true }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm test --filter @carlos/backend", status: "Running…" }),
];

const phoneSession = (s, { items, composer, stateOverride = null, overlay = "", header = true } = {}) =>
  phoneScreen(`
    ${header ? phoneHeader(s, { stateOverride, back: true }) : ""}
    ${transcript(items)}
    ${composer ?? composerPhone(s)}
  `, { overlay });

const deskSession = (s, { items, composer, stateOverride = null, header = true } = {}) =>
  `${header ? deskHeader(s, { stateOverride }) : ""}${transcript(items)}${composer ?? composerDesk(s)}`;

/* ---------- Waiting panels ---------- */
const permissionSheet = () => `
  <div class="lcs-grip"></div>
  <div class="lcs-skind">${icon("terminal", 14)}<span>Codex · website · Studio</span></div>
  <div class="lcs-stitle">Allow running this command?</div>
  <p class="lcs-scap">Codex wants to run this command on Studio. It pushes your local <b>main</b> to origin and replaces the remote branch.</p>
  <pre class="lcs-cmd">git push --force-with-lease origin main</pre>
  <div class="lcs-sacts">
    ${button("Allow once", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
    <div class="lcs-srow">
      ${button("Allow always", { touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
      ${button("Deny", { touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
    </div>
  </div>`;

const questionSheet = () => `
  <div class="lcs-grip"></div>
  <div class="lcs-skind">${icon("message", 14)}<span>light · devices · alanleal-730QDA</span></div>
  <div class="lcs-stitle">Which camera sensor is on this Redmi?</div>
  <p class="lcs-scap">light is writing the camera manifest and needs the sensor’s name before it writes the entry.</p>
  <div class="lcs-opts">
    <div class="lcs-opt"><span class="lcs-radio"></span><span>Sony IMX582</span></div>
    <div class="lcs-opt"><span class="lcs-radio"></span><span>Samsung ISOCELL GM1</span></div>
    <div class="lcs-opt"><span class="lcs-radio"></span><span>OmniVision OV48B</span></div>
  </div>
  <div class="lcs-scap" style="margin-top:10px">Or type the sensor name:</div>
  <div class="lcs-ofield">${field({ icon: "", text: "Type another sensor", touch: true, extra: 'style="display:flex;width:100%"' })}</div>
  <div class="lcs-sacts">
    ${button("Send answer", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
  </div>`;

const planSheet = () => `
  <div class="lcs-grip"></div>
  <div class="lcs-skind">${icon("tasks", 14)}<span>Codex · website · Studio</span></div>
  <div class="lcs-stitle">Approve this plan?</div>
  <p class="lcs-scap">Codex will make these changes before writing the v0.7 release notes.</p>
  <div class="lcs-planlist">
    <div class="lcs-planitem"><span class="lcs-plannum">1</span><span>Read the v0.6 notes and the changelog since v0.6.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">2</span><span>Write docs/releases/v0.7.md with the highlighted changes.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">3</span><span>Run pnpm build to check the site.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">4</span><span>Commit and push the branch when the notes are ready.</span></div>
  </div>
  <div class="lcs-sacts">
    ${button("Approve plan", { primary: true, touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
    <div class="lcs-srow">
      ${button("Ask for changes", { touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
      ${button("Deny", { touch: true }).replace("<lc-button", '<lc-button style="width:100%;justify-content:center"')}
    </div>
  </div>`;

const dialogPermission = () => `<div class="lcs-scrim"></div><section class="lcs-dialog on-layer" role="dialog" aria-label="Permission request">
  <div class="lcs-skind">${icon("terminal", 14)}<span>Codex · website · Studio</span></div>
  <div class="lcs-stitle">Allow running this command?</div>
  <p class="lcs-scap">Codex wants to run this command on Studio. It pushes your local <b>main</b> to origin and replaces the remote branch.</p>
  <pre class="lcs-cmd">git push --force-with-lease origin main</pre>
  <div class="lcs-dactions">${button("Deny")}${button("Allow always")}${button("Allow once", { primary: true })}</div>
</section>`;

const dialogQuestion = () => `<div class="lcs-scrim"></div><section class="lcs-dialog on-layer" role="dialog" aria-label="Question">
  <div class="lcs-skind">${icon("message", 14)}<span>light · devices · alanleal-730QDA</span></div>
  <div class="lcs-stitle">Which camera sensor is on this Redmi?</div>
  <p class="lcs-scap">light is writing the camera manifest and needs the sensor’s name before it writes the entry.</p>
  <div class="lcs-opts">
    <div class="lcs-opt"><span class="lcs-radio"></span><span>Sony IMX582</span></div>
    <div class="lcs-opt"><span class="lcs-radio"></span><span>Samsung ISOCELL GM1</span></div>
    <div class="lcs-opt"><span class="lcs-radio"></span><span>OmniVision OV48B</span></div>
  </div>
  <div class="lcs-scap" style="margin-top:10px">Or type the sensor name:</div>
  <div class="lcs-ofield">${field({ icon: "", text: "Type another sensor", extra: 'style="display:flex;width:100%"' })}</div>
  <div class="lcs-dactions">${button("Cancel")}${button("Send answer", { primary: true })}</div>
</section>`;

const dialogPlan = () => `<div class="lcs-scrim"></div><section class="lcs-dialog on-layer" role="dialog" aria-label="Plan approval">
  <div class="lcs-skind">${icon("tasks", 14)}<span>Codex · website · Studio</span></div>
  <div class="lcs-stitle">Approve this plan?</div>
  <p class="lcs-scap">Codex will make these changes before writing the v0.7 release notes.</p>
  <div class="lcs-planlist">
    <div class="lcs-planitem"><span class="lcs-plannum">1</span><span>Read the v0.6 notes and the changelog since v0.6.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">2</span><span>Write docs/releases/v0.7.md with the highlighted changes.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">3</span><span>Run pnpm build to check the site.</span></div>
    <div class="lcs-planitem"><span class="lcs-plannum">4</span><span>Commit and push the branch when the notes are ready.</span></div>
  </div>
  <div class="lcs-dactions">${button("Deny")}${button("Ask for changes")}${button("Approve plan", { primary: true })}</div>
</section>`;

/* ---------- A session waiting behind a panel, still readable ---------- */
const outOfReachItems = () => [
  userMsg("Split the design CLI renderer into one file per command and keep the tests green.", "2 h ago"),
  agentMsg("opencode", "2 h ago", "I’ll read the current CLI entry points and the command files before splitting them."),
  toolRow({ iconName: "search", verb: "Search", summary: "packages/design/cli for commands", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "packages/design/cli/commands/design.ts", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "packages/design/cli/commands/design-render.ts", status: "Done" }),
  agentMsg("opencode", "1 h ago", "The CLI has two commands, design:build and design:render, both in one file. I’ll give each its own module."),
  toolRow({ iconName: "notes", verb: "Edit", summary: "packages/design/cli/commands/design.ts", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "packages/design/cli/commands/design-build.ts", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "packages/design/cli/commands/design-render.ts", status: "Done" }),
  agentMsg("opencode", "40 min ago", "The split is in place. I’m updating the imports and running the design tests."),
  toolRow({ iconName: "search", verb: "Search", summary: 'packages/design for "design-render"', status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "packages/design/index.ts", status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm --filter @lightstart/design test", status: "Done" }),
  agentMsg("opencode", "last seen 09:41", "I moved the render command into its own module and updated the imports. I’ll finish the build command next."),
];

const endedItems = () => [
  userMsg("Rotate the SSH config include and check the keys still load.", "45 min ago"),
  agentMsg("light", "45 min ago", "I’ll read ~/.ssh/config and the conf.d includes, then rotate the include and check the keys."),
  toolRow({ iconName: "notes", verb: "Read", summary: "~/.ssh/config", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "~/.ssh/config.d/work.conf", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "~/.ssh for IdentityFile", status: "Done" }),
  agentMsg("light", "40 min ago", "The main config includes ~/.ssh/config.d/*.conf once; work.conf and personal.conf both load their keys."),
  toolRow({ iconName: "notes", verb: "Edit", summary: "~/.ssh/config", status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "ssh -T git@github.com", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "~/.ssh/config.d/work.conf", status: "Done" }),
  agentMsg("light", "32 min ago", "I updated the include line in ~/.ssh/config and ran ssh-add -l. Both keys load, and git remote -v still uses the same host aliases."),
  toolRow({ iconName: "notes", verb: "Edit", summary: "~/.ssh/config", status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "ssh-add -l", status: "Done", open: true, result: pre(`4096 SHA256:7Kc2… alan@studio (RSA)
256 SHA256:9Pq4… alan@studio (ED25519)`) }),
  agentMsg("light", "31 min ago", "Done. The config includes ~/.ssh/config.d/*.conf and both keys are loaded. This session is finished."),
];

const behindWaitingItems = () => [
  userMsg("Write the release notes for v0.7 and push the branch when the notes are ready.", "5 min ago"),
  agentMsg("Codex", "5 min ago", "I’ll read the v0.6 notes and the changelog, then write v0.7 and build the site."),
  toolRow({ iconName: "notes", verb: "Read", summary: "docs/releases/v0.6.md", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "website for release notes", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "docs/releases/v0.7.md", status: "Done" }),
  agentMsg("Codex", "3 min ago", "The notes are drafted. I’m checking the site build and the links before pushing the branch."),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm build", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "website for broken links", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "docs/releases/v0.5.md", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "website/src for releases", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "website/src/pages/releases.js", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Edit", summary: "docs/releases/v0.7.md", status: "Done" }),
  toolRow({ iconName: "terminal", verb: "Run", summary: "pnpm --filter website test", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "docs/releases for v0.7 links", status: "Done" }),
  agentMsg("Codex", "just now", "The notes are written and the site builds. I want to update origin/main with the release branch before I finish.", { streaming: true }),
];

const behindQuestionItems = () => [
  userMsg("Add the Redmi camera manifest for the new device package.", "8 min ago"),
  agentMsg("light", "8 min ago", "I’ll read the device package, find the camera list and add the sensor entry for the new Redmi."),
  toolRow({ iconName: "search", verb: "Search", summary: "devices for redmi camera", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "devices/redmi-note-9-pro-max/guid", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "devices/redmi-note-9-pro-max/deviceinfo", status: "Done" }),
  agentMsg("light", "6 min ago", "The package lists the device and the manifest template, but the camera sensor is not named in any file."),
  toolRow({ iconName: "search", verb: "Search", summary: "system/native for camera sensors", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "system/native/camera/README.md", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "packages/carlos-ui/devices/redmi.json", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "devices/redmi-note-9-pro-max/APKBUILD", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: 'packages/ for "camera sensor"', status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "devices/README.md", status: "Done" }),
  agentMsg("light", "just now", "The deviceinfo does not name the sensor. I’ll ask before writing the manifest entry.", { streaming: true }),
];

const behindPlanItems = () => [
  userMsg("Write the release notes for v0.7 and push the branch when the notes are ready.", "6 min ago"),
  agentMsg("Codex", "6 min ago", "I’ll read the release notes template and the changelog first, then write v0.7."),
  toolRow({ iconName: "notes", verb: "Read", summary: "docs/releases/v0.6.md", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: 'website for "release notes"', status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "website/src/pages/releases.js", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "changelog since v0.6", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "docs/ROADMAP.md", status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "website/package.json", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: 'docs for "v0.7"', status: "Done" }),
  toolRow({ iconName: "notes", verb: "Read", summary: "docs/releases/README.md", status: "Done" }),
  toolRow({ iconName: "search", verb: "Search", summary: "website/posts for release", status: "Done" }),
  agentMsg("Codex", "4 min ago", "I have the list of changes and the tone of the v0.6 notes. I’ll write v0.7 from those."),
  agentMsg("Codex", "3 min ago", "I have the changes for v0.7. Here is the plan I’d like to follow before editing."),
];

/* ---------- The phone notification banner and the desktop tray row ---------- */
const LIGHTCODE_APP = { id: "lightcode", name: "lightcode", color: "#0b0e14", icon: { name: "terminal" } };
const noticeBanner = () => `<carlos-notice variant="banner" class="lcs-notice" appName="lightcode" title="Codex needs you" text="website · allow git push --force-with-lease" data-props='${esc(JSON.stringify({ app: LIGHTCODE_APP, actions: [{ id: "open", label: "Open", primary: true }] }))}'></carlos-notice>`;

const trayNotice = () => `<section class="lcs-tray" aria-label="Notifications">
  <div class="lcs-trayhead"><b>Notifications</b><span class="lcs-trayact">Clear</span></div>
  ${notification({ kind: "#0b0e14", i: "terminal", title: "Codex needs you", sub: "website · allow git push --force-with-lease" })}
</section>`;

/* ---------- Boards ---------- */
const cellsLoadingPhone = () => ["studio", "linux"].map((cid) => `<div class="lcs-skhead"></div>${[0, 1].map(() => `<div class="lcs-skrow"><span class="lcs-sksq"></span><span class="lcs-skcol"><span class="lcs-sk w60"></span><span class="lcs-sk w85"></span><span class="lcs-sk w40"></span></span></div>`).join("")}`).join("");

const emptyPhone = () => phoneScreen(listPhone(`<div class="lcs-empty">
  <span class="lcs-emptyicon">${icon("terminal", 24)}</span>
  <div class="lcs-etitle">No computer paired yet</div>
  <div class="lcs-ecap">Pair your Linux PC or Mac with carlOS’s AI host to see its lightcode sessions here.</div>
  <div class="lcs-eact">${button("Pair a computer", { primary: true, touch: true })}</div>
  <div class="lcs-efoot">Opens Settings › AI › Pair a computer.</div>
</div>`, { subtitle: "Nothing to show until one is paired." }));

const errorPhone = () => phoneScreen(listPhone(`<div class="lcs-empty">
  <span class="lcs-emptyicon">${icon("info", 24)}</span>
  <div class="lcs-etitle">The AI host isn’t answering</div>
  <div class="lcs-ecap">carlOS’s AI host stopped answering, so lightcode can’t list your computers or their sessions. Check that it is running, then try again.</div>
  <div class="lcs-eact" style="display:flex;gap:8px;flex-wrap:wrap">${button("Try again", { primary: true, touch: true })}${button("Settings › AI", { touch: true })}</div>
</div>`, { subtitle: "Studio and alanleal-730QDA are not reachable right now." }));

const lastKnownPhone = () => phoneScreen(phoneList(["unix", "web", "cli"], { subtitle: "Studio reachable · alanleal-730QDA out of reach · last seen 09:41", offComps: ["linux"] }));

const endedPhone = () => phoneSession(session("ssh"), {
  stateOverride: "Ended",
  items: endedItems(),
  composer: endedBarPhone(session("ssh")),
});

const longComputer = { key: "long", name: "alanleal-ThinkPad-X1-Carbon-Gen-9-Workstation", kind: "Linux" };
const longSession = {
  computer: "linux", project: "carlos-camera-pipeline-for-redmi-note-9-pro-max", title: "Fix the Backend e2e on the phone build after the settings row refactor and update the docs",
  agent: "Claude Code", initial: "C", model: "claude-sonnet-4-5-20260929", state: "working", stateRow: "Working", stateHead: "Working on a turn",
  activity: "Running pnpm --filter @carlos/backend test -- --grep \"settings row\"", age: "just now", cost: "$0.42", ctx: 38, tokens: "76k / 200k",
};

const longNamesPhone = () => phoneScreen(`
  <header class="lcs-lhead">
    <div class="lcs-approw"><span class="lcs-appname">lightcode</span><span class="lcs-sync">synced now</span></div>
    <div class="lcs-h1">sessions</div>
    <div class="lcs-sub">2 computers · 6 sessions · 1 need you</div>
  </header>
  <div class="lcs-list">
    <div class="lcs-comphead"><span class="lcs-compname">${esc(longComputer.name)} · ${esc(longComputer.kind)}</span><span class="lcs-compmeta">Reachable</span></div>
    ${rowPhone(session("unix"))}
    ${rowPhone(longSession)}
    ${compHead(comp("studio"), "Reachable · Mac")}
    ${rowPhone(session("web"))}
    ${rowPhone(session("docs"))}
  </div>`);

const loadingDesk = () => deskWindow({
  left: `${deskListHead("Asking carlOS’s AI host for your computers…")}<div class="lcs-list">${cellsLoadingPhone()}</div>`,
  right: `<div class="lcs-dempty"><span class="lcs-emptyicon">${icon("reload", 24)}</span><div class="lcs-etitle">Looking for your computers</div><div class="lcs-ecap">lightcode is asking carlOS’s AI host for the sessions on Studio and alanleal-730QDA.</div></div>`,
});

const emptyDesk = () => deskWindow({
  left: `${deskListHead("Nothing to show until a computer is paired.")}<div class="lcs-list"><div class="lcs-empty" style="padding:34px 18px 16px"><span class="lcs-emptyicon">${icon("terminal", 24)}</span><div class="lcs-etitle" style="font-size:22px">No computer paired yet</div><div class="lcs-ecap">Pair your Linux PC or Mac with carlOS’s AI host to see its lightcode sessions here.</div><div class="lcs-eact">${button("Pair a computer", { primary: true })}</div><div class="lcs-efoot">Opens Settings › AI › Pair a computer.</div></div></div>`,
  right: `<div class="lcs-dempty"><span class="lcs-emptyicon">${icon("terminal", 24)}</span><div class="lcs-etitle">Pair a computer to see its sessions</div><div class="lcs-ecap">Once a computer is paired in Settings › AI, its lightcode sessions appear in the list beside this pane.</div></div>`,
});

const errorDesk = () => deskWindow({
  left: `${deskListHead("Studio and alanleal-730QDA are not reachable right now.")}<div class="lcs-list"><div class="lcs-empty" style="padding:34px 18px 16px"><span class="lcs-emptyicon">${icon("info", 24)}</span><div class="lcs-etitle" style="font-size:22px">The AI host isn’t answering</div><div class="lcs-ecap">carlOS’s AI host stopped answering, so lightcode can’t list your computers or their sessions. Check that it is running, then try again.</div><div class="lcs-eact" style="display:flex;flex-direction:column;gap:8px">${button("Try again", { primary: true })}${button("Settings › AI")}</div></div></div>`,
  right: `<div class="lcs-dempty"><span class="lcs-emptyicon">${icon("info", 24)}</span><div class="lcs-etitle">Sessions are unavailable</div><div class="lcs-ecap">lightcode couldn’t ask the AI host which sessions are open, so there is no transcript to show here.</div></div>`,
});

export default (tokensCss) => {
  const BP = (file, title, body, note) => ({ file, title, w: PW, h: PH, note, html: systemBoard({ title, tokensCss, body, css }).replace('<html lang="en">', '<html lang="en" data-size="compact">') });
  const BD = (file, title, body, note) => ({ file, title, w: DW, h: DH, note, html: systemBoard({ title, tokensCss, body, css }) });

  const phoneListMain = phoneScreen(phoneList(["web", "unix", "docs", "cam", "cli"], { subtitle: "2 computers · 5 sessions · 2 need you" }));
  const deskListMain = deskList(["web", "unix", "docs", "cam", "cli"], { sel: "unix", subtitle: "2 computers · 5 sessions · 2 need you" });
  const deskLive = deskWindow({
    left: deskListMain,
    right: deskSession(session("unix"), { items: liveItemsDesk() }),
  });

  const deskOutOfReach = deskWindow({
    left: deskList(["unix", "web", "cli"], { sel: "cli", subtitle: "Studio reachable · alanleal-730QDA out of reach · last seen 09:41", offComps: ["linux"] }),
    right: `${deskHeader(session("cli"), { stateOverride: "Out of reach" })}${transcript(outOfReachItems())}${composerDesk(session("cli"), { disabled: true, reason: "alanleal-730QDA is out of reach. Last seen 09:41 · 2 h ago. You can send a message when it reconnects." })}`,
  });

  const deskEnded = deskWindow({
    left: deskList(["ssh"], { sel: "ssh", subtitle: "1 computer · 1 session · ended 31 min ago" }),
    right: deskSession(session("ssh"), {
      stateOverride: "Ended",
      items: endedItems(),
      composer: endedBarDesk(session("ssh")),
    }),
  });

  const deskLong = deskWindow({
    left: `${deskListHead("2 computers · 6 sessions · 1 need you")}<div class="lcs-list">
      <div class="lcs-comphead"><span class="lcs-compname">${esc(longComputer.name)} · Linux</span><span class="lcs-compmeta">Reachable</span></div>
      ${rowPhone(longSession)}
      ${rowPhone(session("rev"))}
      ${compHead(comp("studio"), "Reachable · Mac")}
      ${rowPhone(session("web"))}
      ${rowPhone(session("unix"))}
    </div>`,
    right: deskSession(longSession, { items: [
      userMsg("Fix the Backend e2e on the phone build after the settings row refactor and update the docs.", "4 min ago"),
      agentMsg("Claude Code", "3 min ago", "I reproduced the failure and I’m checking the Settings row and the docs that describe it."),
      toolRow({ iconName: "search", verb: "Search", summary: 'system/shell and docs for "Settings row"', status: "Done" }),
      agentMsg("Claude Code", "just now", "Running the Backend e2e with the long filter now; the row’s id is the only thing the test expects that changed.", { streaming: true }),
      toolRow({ iconName: "terminal", verb: "Run", summary: 'pnpm --filter @carlos/backend test -- --grep "settings row"', status: "Running…" }),
    ] }),
  });

  return {
    title: "carlOS · lightcode, agent sessions from the phone and the desktop",
    bands: [
      {
        title: "Computers and their sessions",
        date: "Dec 20",
        note: "Direction: carlOS’s own terminal scrollback — each paired computer is a shell prompt heading, each agent session is a running log line, and the one thing that interrupts is a session waiting for you. Subject and reader: Alan, on his phone or at his desktop, seeing the coding-agent sessions open on his Linux PC and his Mac (paired through carlOS’s AI host), following one, sending it a message and answering what it asks. Mode: Operate. Theme: carlOS’s themes, unchanged — Cobalt on the phone (the Mustache look’s default) and Night on the desktop — with Selawik for prose and the mono face for folders, commands, diffs and figures. lightcode has no new palette: it takes Terminal’s night square and terminal glyph, uses the theme’s accent for the one action, and keeps amber for waiting, crimson for failure and emerald for done; a waiting row is marked with a small amber square and the words Waiting for you. Square corners, solid surfaces, no borders; areas part by a change of surface. Against the default: instead of chat bubbles and rounded cards the transcript is a terminal log with collapsed tool lines and flat result wells; instead of a single list the computers are grouped like prompt headings and the session takes the whole right pane on the desktop; no status pills, no progress rings, no second accent. Phone control map: computer group headings are plain text rows; session rows are lc-list-row (the app adds a fourth activity line, since lc-list-row ships label + hint only); Pair a computer and Try again are lc-button. Desktop: the same row markup in the window’s list pane, the window carlos-window, the taskbar carlos-taskbar; the session pane is the selected row. Light lacks a session-transcript or diff component; the app draws those itself from the theme’s tokens.",
        boards: [
          BP("SessionsPhone.dc.html", "Computers and their sessions: grouped, waiting first", phoneListMain, "Two paired computers, Studio (Mac) and alanleal-730QDA (Linux), each a heading with its reachability on the right. Inside each computer sessions waiting for you come first, marked by an amber square in the agent’s initial square and by the bold Waiting for you state; then working, idle and ended. Each row shows the project folder in mono with its age, the title, agent · model, state, and the live activity line (the tool it is running, or what it wants to run when waiting). The header count says 2 computers · 5 sessions · 2 need you. Controls: session rows stand for lc-list-row plus an extra activity line (light’s lc-list-row has one hint line); the app’s back button and group headings are plain text. The desktop’s SessionsDesktop is the same list beside the selected live session."),
          BP("OutOfReachPhone.dc.html", "A computer out of reach: its last known list, greyed", lastKnownPhone(), "alanleal-730QDA has stopped answering (the phone is away from the network or the AI host is asleep). Its last known sessions stay in place, greyed to the secondary ink rather than faded, and the heading says Out of reach · last seen 09:41 so the list is never mistaken for live. No amber waiting mark is shown on an unreachable computer because nothing there can be answered now. Studio, still reachable, stays at full ink in the same list. Control: the same lc-list-row-derived rows; there is no separate banner or spinner — the heading carries the state. This is the list state; the session state with a disabled composer is OutOfReachPhone’s companion on the desktop (OutOfReachDesktop) and on the phone in the live band (LiveOutOfReachPhone)."),
          BP("EmptyPhone.dc.html", "No computer paired yet: the empty state and the action", emptyPhone(), "Before any computer is paired with carlOS’s AI host, lightcode says what goes here and offers the one action that fills it: Pair a computer, the primary lc-button, which opens Settings › AI › Pair a computer. The caption names where it goes, so the action is not a mystery. The empty state is drawn with tokens, mirroring lc-empty-state in the app (the prerender does not register lc-empty-state, so the board writes the same markup); the action is lc-button. Nothing else is on the screen: no fake rows and no second action."),
          BD("SessionsDesktop.dc.html", "Desktop: the list beside the selected live session", deskLive, "One carlos-window, titled lightcode and marked with Terminal’s night square and terminal glyph, fills the desktop above the carlos-taskbar; the list pane (380 px) is on the left and the selected session is on the right. The left pane keeps the phone’s grouping and rows, waiting first, with the selected row in the accent at 20% and a 4 px accent bar. The right pane’s header carries the project folder, title, agent · model, computer, state, cost and context meter; below it the transcript is bottom-aligned and the composer sits at the pane’s foot. Controls: session rows stand for lc-list-row, buttons and the composer for lc-button and lc-input, the taskbar for carlos-taskbar, the window for carlos-window. The transcript, tool-call lines and diff are the app’s own; light has no session-log component, and its lc-list-row has no second caption line."),
          BD("OutOfReachDesktop.dc.html", "Desktop: an out-of-reach computer selected, composer disabled", deskOutOfReach, "alanleal-730QDA is out of reach: the list pane is its last known list in secondary ink, and the heading says out of reach and last seen 09:41. The right pane still shows the session’s last transcript and header, with the state line reading Out of reach; the composer is present but disabled, and the reason is stated in one plain line above it: alanleal-730QDA is out of reach, last seen 09:41, and a message can be sent when it reconnects. Controls: the disabled field is lc-input disabled, Send is lc-button primary disabled, the reason is the same line the app sets in its composer notice. No destructive or fake send action is offered while the computer is away."),
          BD("EmptyDesktop.dc.html", "Desktop: no computer paired yet", emptyDesk(), "The desktop empty state keeps the same two panes: the list pane says No computer paired yet and offers Pair a computer (lc-button primary), which opens Settings › AI › Pair a computer; the session pane says what will appear there once one is paired. The copy is the same as the phone’s, so a person who learned it there reads it here unchanged. Controls: lc-button for the action; lc-empty-state is mirrored by the board’s token markup because the prerender bundle does not register it."),
      ],
    },
      {
        title: "One session, live",
        date: "Dec 20",
        note: "A live session is a terminal log read from the bottom: the transcript scrolls upward, the newest text and the running tool sit nearest the composer, and the header keeps the identity of the session (project folder, title, agent and model, computer, state, cost, context meter). Tool calls collapse to one line each; opening one drops its result into a dark well (a command’s output, a diff, a plan as a todo list). Waiting states, errors and ended sessions use the same shell, so a session never changes shape when its state changes. Always carlOS’s Cobalt on the phone and Night on the desktop; text is prose in Selawik, commands, paths and diffs in the mono face. Controls: composer is lc-input with lc-button Send (disabled with the reason when the computer is unreachable); tool-call rows are flat lc-button disclosures with lc-icon chevrons in the app, while the board writes the row and its result itself because light has no transcript, diff or collapsible-tool component; the todo list mirrors no lc-* tag (light has lc-list but not a plan checklist), and the subagent card is an lc-card restyled flat in the app (no lc-card in this prerender bundle). Context meter is lc-progress-bar in the app; the board draws a thin token bar.",
        boards: [
          BP("LivePhone.dc.html", "Phone: a live session, streaming and running a tool", phoneSession(session("unix"), { items: liveItemsPhone() }), "The phone header is three compact lines: back (44 px target) and the project folder in mono with the state on the right, the session title under it, then agent · model · computer beside cost and the context meter. The transcript is bottom-aligned and scrolled: an earlier user message and agent line are clipped at the top, the search call is collapsed to one line, the shell call is expanded to show its output in a mono well, and the running turn is at the bottom — the agent’s streaming text with a caret and the running tool line status Running. The composer has an lc-input and a primary lc-button Send at the thumb, above the floating navigation bar. Controls: composer lc-input + lc-button; expanded tool row is the app’s disclosure (light has no transcript/tool component); the result well is the app’s own preformatted text."),
          BP("LiveDiffPhone.dc.html", "Phone: an expanded diff, a plan and a subagent card", phoneSession(session("unix"), { items: diffItemsPhone() }), "The same live session with the other shapes of result a turn can have: a Plan tool call expanded into its todo list with done, current and pending boxes; an Edit tool call expanded into a file path and a square diff, added lines tinted with emerald and removed with crimson while the text stays the readable ink; a subagent card naming the Explore subagent, its task, status, model and tool-call count; then the streaming text and the running tool line. No chat bubble carries any of this: every result is a flat well inside the log, separated by surface, not borders. Controls: the same tool-row disclosure and lc-input + lc-button composer; the todo boxes and subagent card are the app’s own composition (light lacks a transcript todo/subagent component; the card mirrors lc-card made flat)."),
          BP("LiveOutOfReachPhone.dc.html", "Phone: a live session whose computer is out of reach", phoneSession(session("cli"), {
            stateOverride: "Out of reach",
            items: outOfReachItems(),
            composer: composerPhone(session("cli"), { disabled: true, reason: "alanleal-730QDA is out of reach. Last seen 09:41 · 2 h ago. You can send a message when it reconnects." }),
          }), "The session header states Out of reach rather than Working, the transcript stays readable as the last known state, and the composer is disabled: its lc-input and Send lc-button primary are disabled and the reason line above them says which computer is away, when it was last seen and that a message can be sent when it reconnects. This is the phone companion to OutOfReachDesktop. Controls: disabled lc-input and disabled lc-button; the reason is ordinary text in the composer bar."),
          BD("LiveDesktop.dc.html", "Desktop: the live session beside the list, with results open", deskLive, "The desktop’s right pane gives the transcript room for a full turn: earlier turns scroll above and are clipped at the top, then a collapsed search line, an expanded shell command output well, an Edit call expanded into a diff, a collapsed plan line, a subagent card and the streaming turn with its running tool at the bottom. The header stays in place: project folder, title, agent · model on the computer, state, cost and context meter. The list on the left is always present, so switching sessions is one click, and the selected row keeps its accent bar. Controls: list rows lc-list-row-derived; composer lc-input + lc-button Send; window carlos-window; taskbar carlos-taskbar; tool rows are the app’s disclosure rows, because light has no transcript/diff/tool-call component. The prose is capped near 80 characters for readability; tool lines and results may use the wider pane."),
        ],
      },
      {
        title: "Driving a session",
        date: "Dec 26",
        note: "What lightcode’s window does from the keyboard, under a thumb. The session itself says what it can do: the app asks it what its composer would complete and runs its slash commands, so a command added to lightcode reaches the phone with no change here. A session whose lightcode is older shows none of this and keeps the plain composer.",
        boards: [
          BP("DriveStopPhone.dc.html", "Phone: Stop, and a message waiting its turn", driveSession(session("unix")), "While a turn runs and the field is empty, Send is Stop, in the same place and size; typing a message brings Send back, and what is sent waits. A message waiting for the running turn sits last in the transcript as an outline with You · queued, so nobody wonders whether it went. The line with the agent and what its settings are at is a button with a chevron: it opens the session’s sheet. The computer’s name moves into that sheet."),
          BP("DriveCommandsPhone.dc.html", "Phone: / lists the session’s commands", driveSession(session("unix"), { composer: composerDrive(session("unix"), { typed: "/", action: "Send", rows: COMMANDS }) }), "Typing / lists the session’s commands and skills over the composer, the best match first; typing narrows it and a tap puts one in. A command that takes a value (/model, /effort) lists its values next, and @ lists the folder’s files the same way. Five rows show, the rest scroll. What a command answers shows in the line over the composer."),
          BP("DriveSheetPhone.dc.html", "Phone: the session’s sheet", driveSession(session("unix"), { overlay: sessionSheet(session("unix")) }), "Everything here comes from the session’s plugins, in three groups: their settings (Model, Effort, Approval), each opening a list; their pages (Agents, Git, Skills), each with its tab’s info line; and their actions. An action that ends something asks first. A plugin added to lightcode adds its row here with no change to the app, and a row the session does not offer is absent."),
          BP("DriveModelPhone.dc.html", "Phone: choosing the model", driveSession(session("unix"), { overlay: modelSheet(session("unix")) }), "The models the session’s agent offers, the one it runs on checked and first; the values come from the session’s own /model. More than eight get a search field above them. Effort uses the same list."),
          BP("DrivePagePhone.dc.html", "Phone: a plugin’s page, here Agents", pluginPage("agents", "4 subagents · 2 running", [
            nodeRow({ label: "deepseek lightcode: suggest and command through the hub", detail: "Edit packages/harness/hub/daemon.ts", state: "Running" }),
            nodeRow({ label: "deepseek carlOS: API level 11", detail: "Run node scripts/host-api-reference", state: "Running" }),
            nodeRow({ label: "Explore Read the shell’s Settings views", detail: "The row moved to carlos-settings-ai.js in October", state: "Done" }),
            nodeRow({ label: "Explore Find who reads the pairing sheet", detail: "Timed out after 10 min", state: "Failed" }),
          ].join("")), "The rows are the plugin’s own tab: the same labels, details and state it gives lightcode’s window, drawn by the app. A folder opens to its rows on a page of its own, with Back to where it was. The line under the title is the tab’s info row. The list follows the session while it is open."),
          BP("DriveItemPhone.dc.html", "Phone: an item of a page, here a commit’s file", pluginPage("carlos-settings.js", "Git · 4f1c2ab · 12 min ago", `<div class="lcs-itembody"><div class="lcs-tres">${diffResult("system/shell/src/views/carlos-settings.js", "+4 −2", [["", " export const pairRow = `<div class=\"arow\">"], ["del", "-  <div class=\"grow\"><div class=\"nm\">${name}</div></div>"], ["add", "+  <div class=\"lcs-grow\"><div class=\"lcs-nm\">${name}</div></div>"], ["add", "+  <span class=\"val\">${icon(\"chevron\", 18)}</span>"], ["", " </div>`;"]])}</div></div>`), "An item opens to what the plugin gives for it, one of three shapes: a diff, drawn as an Edit’s in the transcript; markdown (a skill’s page, a subagent’s report); or plain text in the mono face."),
          BD("DriveDesktop.dc.html", "Desktop: Stop, a queued message and the commands", deskWindow({ left: deskList(["web", "unix", "docs", "cam", "cli"], { sel: "unix", subtitle: "2 computers · 5 sessions · 2 need you" }), right: `${deskHeader(session("unix"))}${transcript(driveItems())}<div class="lcs-dcompwrap">${suggestions(COMMANDS)}<div class="lcs-dcomp">${field({ icon: "", text: "/", extra: 'style="flex:1"' })}${button("Send", { icon: "send", primary: true })}</div></div>` }), "The same three things beside the list. The commands sit over the composer, ↑↓ choose and Enter takes one; Esc closes them, and with none open Esc stops the turn, as in lightcode’s window."),
        ],
      },
      {
        title: "Waiting for you",
        date: "Dec 20",
        note: "A waiting session is the one thing that interrupts: a permission request, a question with options or free text, or a plan to approve sits over the session in a carlOS sheet on the phone and a centred 480 px carlOS dialog on the desktop, while the session behind stays visible and read-only. The panel says who asks and where (agent · project · computer), what the tool wants to do in plain words, and gives each answer its own button: Allow once is the single primary action, with Allow always and Deny the same size beside it on the phone; the question’s options are square radios and the free-text field is an lc-input; the plan is a numbered list with Approve plan as the one primary action. A list row says Waiting for you in ink with a small amber square and sorts first; a carlOS notification names the agent, project and request, and its Open action lands on that session’s panel — the decisions stay in the panel where the command and its consequences are visible. Controls: carlos-sheet / the board’s lc-button actions, lc-input for the free-text answer, lc-radio-group / lc-radio in the app for the options (the board draws the square radios with tokens), carlos-notice for the phone banner and for the desktop tray row. Light lacks a permission-request or question panel; those are the app’s composition inside carlos-sheet, and the plan checklist has no lc-* tag.",
        boards: [
          BP("PermissionPhone.dc.html", "Phone: a permission request over the session", phoneSession(session("web"), { stateOverride: "Waiting for you", items: behindWaitingItems(), composer: composerPhone(session("web"), { disabled: true, reason: "Waiting for you: answer Codex’s permission request." }), overlay: `<div class="lcs-scrim"></div><section class="lcs-sheet on-layer" role="dialog" aria-label="Permission request">${permissionSheet()}</section>` }), "A bottom sheet in the layer’s colour rises over the dimmed session. It names Codex · website · Studio, then asks Allow running this command? and states what the tool wants in plain words before showing the exact command in a mono well: git push --force-with-lease origin main. Allow once is the only primary block, at the thumb; Allow always and Deny are two equal half-width lc-buttons under it. Behind the sheet the session header reads Waiting for you and the transcript stays readable; the composer behind is disabled while the request is open. Controls: carlos-sheet panel and lc-button actions; the command well is monospaced text; the scrim is the sheet’s own."),
          BP("QuestionPhone.dc.html", "Phone: a question with options and a free-text answer", phoneSession(session("cam"), { stateOverride: "Waiting for you", items: behindQuestionItems(), composer: composerPhone(session("cam"), { disabled: true, reason: "Waiting for you: answer light’s question." }), overlay: `<div class="lcs-scrim"></div><section class="lcs-sheet on-layer" role="dialog" aria-label="Question">${questionSheet()}</section>` }), "The panel names light · devices · alanleal-730QDA and asks one concrete question — Which camera sensor is on this Redmi? — with the reason under it. Three options are square radio rows, each 44 px tall so a thumb can pick without aiming, and the app answers as soon as one is tapped unless the person types a sensor name into the lc-input below and presses Send answer, the primary lc-button. Controls: the options map to lc-radio-group / lc-radio (drawn here with tokens because the prerender bundle does not register them), the free-text answer is lc-input, Send answer is lc-button primary; the panel is carlos-sheet."),
          BP("PlanPhone.dc.html", "Phone: a plan to approve", phoneSession(session("web"), { stateOverride: "Waiting for you", items: behindPlanItems(), composer: composerPhone(session("web"), { disabled: true, reason: "Waiting for you: approve or change Codex’s plan." }), overlay: `<div class="lcs-scrim"></div><section class="lcs-sheet on-layer" role="dialog" aria-label="Plan approval">${planSheet()}</section>` }), "Codex asks for approval of a four-step plan before writing the notes: each step is a numbered line in the sheet, readable as a plan rather than a status log. Approve plan is the one primary action; Ask for changes and Deny share the row under it at equal width, because refusing or changing a plan must be as easy as approving it. Behind the sheet the header says Waiting for you and the session log is dimmed but intact. Controls: carlos-sheet, lc-button actions; the numbered plan is plain text in the app (light has no plan checklist component)."),
          BP("NeedsYouPhone.dc.html", "Phone: how the list row and a carlOS notification say a session needs you", phoneScreen(`
            ${listPhone(`<div class="lcs-comp">${compHead(comp("studio"), "Reachable · Mac")}${waitingOrder([session("web"), session("unix"), session("docs")]).map((s) => rowPhone(s)).join("")}</div><div class="lcs-comp">${compHead(comp("linux"), "Reachable · Linux")}${waitingOrder([session("cam"), session("cli")]).map((s) => rowPhone(s)).join("")}</div>`, { subtitle: "2 computers · 5 sessions · 2 need you", header: true })}
            ${noticeBanner()}
          `), "Two places say a session needs you, without hiding what it asks. In the list, waiting sessions sort first and keep a small amber square by their initial plus the words Waiting for you; the first row has the permission request and the Linux row has the question. A carlOS notification banner drops under the status bar in the shell’s raised surface: lightcode’s mark, the title Codex needs you, and the line website · allow git push --force-with-lease, with Open as its one action. Tapping Open (or the banner) goes straight to the session’s permission panel; the panel holds Allow once, Allow always and Deny, so a lock-screen glance never grants anything by accident. Controls: carlos-notice variant banner with its app mark and action button; the list rows are the same lc-list-row-derived rows as SessionsPhone. Light’s notice has no built-in open state for static boards; the board sets its open look with tokens."),
          BD("PermissionDesktop.dc.html", "Desktop: a permission request as a 480 px dialog", deskWindow({ left: deskList(["web", "unix", "docs"], { sel: "web", subtitle: "Studio · 3 sessions · 1 need you" }), right: `${deskHeader(session("web"), { stateOverride: "Waiting for you" })}${transcript(behindWaitingItems())}${composerDesk(session("web"), { disabled: true, reason: "Waiting for you: answer Codex’s permission request." })}`, overlay: dialogPermission() }), "The same permission request as a centred carlos dialog, 480 px wide, over the dimmed window; the list stays where it was on the left so the person keeps their place. The dialog repeats the agent · project · computer line, the plain-language consequence and the exact command in a mono well, with Allow once as the primary lc-button at the right and Deny and Allow always equal beside it. Controls: carlos-sheet-shaped dialog on the layer’s colours, lc-button actions; the disabled composer behind is lc-input disabled + lc-button disabled."),
          BD("QuestionDesktop.dc.html", "Desktop: a question as a 480 px dialog", deskWindow({ left: deskList(["cam", "cli", "rev"], { sel: "cam", subtitle: "alanleal-730QDA · 3 sessions · 1 need you" }), right: `${deskHeader(session("cam"), { stateOverride: "Waiting for you" })}${transcript(behindQuestionItems())}${composerDesk(session("cam"), { disabled: true, reason: "Waiting for you: answer light’s question." })}`, overlay: dialogQuestion() }), "The phone’s question in the desktop dialog: agent · project · computer, the question, three square-radio options, a free-text lc-input and Send answer as the primary lc-button, with Cancel as the text button that leaves the question pending. The options map to lc-radio-group / lc-radio in the app; the free-text field is lc-input. The selected session is on Linux and the list keeps its waiting order."),
          BD("PlanDesktop.dc.html", "Desktop: a plan to approve as a dialog", deskWindow({ left: deskList(["web", "unix", "docs"], { sel: "web", subtitle: "Studio · 3 sessions · 1 need you" }), right: `${deskHeader(session("web"), { stateOverride: "Waiting for you" })}${transcript(behindPlanItems())}${composerDesk(session("web"), { disabled: true, reason: "Waiting for you: approve or change Codex’s plan." })}`, overlay: dialogPlan() }), "The desktop plan approval uses the same dialog width and the same numbered plan as the phone sheet, with Approve plan as the one primary lc-button and Deny and Ask for changes equal beside it. Controls: the dialog mirrors carlos-sheet; the plan list is the app’s own text because light has no plan checklist tag."),
          BD("NeedsYouDesktop.dc.html", "Desktop: list row and the tray’s notification", deskWindow({
            left: deskList(["web", "unix", "docs", "cam", "cli"], { sel: "web", subtitle: "2 computers · 5 sessions · 2 need you" }),
            right: `${deskHeader(session("web"), { stateOverride: "Waiting for you" })}${transcript([
              userMsg("Write the release notes for v0.7 and push the branch when the notes are ready.", "6 min ago"),
              agentMsg("Codex", "2 min ago", "The notes are written and the tests pass. I’m ready to rewrite origin/main with the release branch."),
              toolRow({ iconName: "notes", verb: "Edit", summary: "docs/releases/v0.7.md", status: "Done" }),
              toolRow({ iconName: "terminal", verb: "Run", summary: "git push --force-with-lease origin main", status: "Waiting" }),
            ])}${composerDesk(session("web"), { disabled: true, reason: "Waiting for you: answer Codex’s permission request to push." })}`,
            overlay: trayNotice(),
          }), "The desktop keeps the phone’s two signals in its own places: the waiting row sorts first and carries the amber square and Waiting for you in the list (selected here, so the accent bar sits at its start), and the carlOS notification waits in the tray flyout above the taskbar as a carlos-notice item with lightcode’s mark, Codex’s title and the project plus the command it asks about. A toast slides from the tray at arrival and leaves the same row there; the row’s press opens the session at its permission dialog, where the decisions live. The session pane behind shows the waiting tool line in place of a composer, with the disabled composer and its reason beneath."),
        ],
      },
      {
        title: "States",
        date: "Dec 20",
        note: "The states every list and session has to survive, drawn in the same carlOS themes (Cobalt phone, Night desktop) and with the same layout: loading while the AI host is asked for the computers, an error when the AI host itself does not answer (distinct from one computer out of reach), an ended session that keeps its transcript but has nothing to send to, and the longest computer, project, title, agent and model names. Loading mirrors lc-skeleton in the app (the prerender bundle does not register lc-skeleton, so the board draws the same token blocks); the error block uses lc-button Try again and Settings › AI; the ended state replaces the composer with a plain read-only line; long names truncate with ellipsis while the state, cost and context meter stay visible, and the header wraps only where it must. Error sentences say what happened and what to do next, without apologising.",
        boards: [
          BP("LoadingPhone.dc.html", "Phone: loading the computers and sessions", phoneScreen(listPhone(cellsLoadingPhone(), { subtitle: "Asking carlOS’s AI host for your computers…" })), "The list screen is already in place; the header says Asking carlOS’s AI host… and the body shows two computer groups of skeleton rows on the surface token, with no invented names or counts. In the app these are lc-skeleton lines and the computers’ headings appear as soon as the host answers. Control/gap: lc-skeleton is not registered in this canvas’s prerender bundle, so the board writes the same blocks."),
          BP("ErrorPhone.dc.html", "Phone: the AI host does not answer", errorPhone(), "carlOS’s AI host stopped answering, so the app can reach no computer list at all. The error says what happened — The AI host isn’t answering — then what to do: check that it is running and try again. Try again is the one primary lc-button; Settings › AI is the secondary lc-button that opens the AI page to see or restart the host. No last known rows are shown, because this is the host failing, not one computer being out of reach. Controls: lc-button actions; the error block mirrors lc-alert in the app and has no lc-alert registration in this prerender bundle."),
          BP("EndedPhone.dc.html", "Phone: a session that ended", endedPhone(), "An ended session is still a readable log: the header names the project, title, agent · model, computer, state Ended, cost and context; the transcript keeps the last agent message and the final tool output. The composer is replaced by one read-only line saying the session ended at 14:02 and the transcript is read-only, so there is nothing to type into and no fake disabled Send. lc-list-row shows the same session as Ended in the list. Controls: header and transcript as LivePhone; the ended bar is plain text in the former composer slot."),
          BP("LongNamesPhone.dc.html", "Phone: the longest computer, project, agent and model names", longNamesPhone(), "The longest names are in the list: a long Linux hostname, a long project folder in mono, a long session title, a long agent model and a long activity command. Each truncates with an ellipsis on one line — project and activity are clipped, title and agent line keep the state visible — rather than pushing the age, Waiting for you or the row’s mark off the screen. The group heading also ellipses so its reachability stays at the right. Controls: same lc-list-row-derived rows and headings as SessionsPhone; the app sets min-width: 0 on each flex child so the ellipsis lands where the board shows it."),
          BD("LoadingDesktop.dc.html", "Desktop: loading the list and the session pane", loadingDesk(), "The window is already open: the list pane shows the connecting line and skeleton computer groups, while the session pane says what lightcode is doing — asking carlOS’s AI host for the sessions on Studio and alanleal-730QDA — so the right pane is not blank. carlos-window and carlos-taskbar are the shell’s; the skeletons mirror lc-skeleton in the app."),
          BD("ErrorDesktop.dc.html", "Desktop: the AI host does not answer", errorDesk(), "The list pane carries the error and the two lc-button actions (Try again primary, Settings › AI secondary) and says what happened plus what to do; the session pane says sessions are unavailable and why there is no transcript to show. The list and session keep their places, so when the host answers again Try again reloads into the same window. This is the host failing, distinct from OutOfReachDesktop, where one computer’s last known list stays visible."),
          BD("EndedDesktop.dc.html", "Desktop: an ended session selected", deskEnded, "The left list shows the one ended session selected; the right pane keeps its complete transcript (including the expanded ssh-add -l output) and header, with the state Ended. The composer is replaced by a read-only bar across the pane’s foot: This session ended at 14:02 · Read-only transcript. Controls: same carlos-window/list rows/transcript as LiveDesktop; the ended bar is plain text."),
          BD("LongNamesDesktop.dc.html", "Desktop: long names in the list and the session header", deskLong, "The desktop tests the longest names at both levels: the left list has the long Linux hostname, project folder, title, agent/model and activity command, each ellipsed while the state, age and mark stay visible; the right header has a long project name, a long title in its one line, a long model, a long cost/context cluster and a long running command in the transcript tool line. Nothing pushes the cost, context meter or state out of the header; the header keeps the title and model on their own flex children with min-width: 0. Controls: the same carlos-window, list rows, lc-input composer and lc-button Send as LiveDesktop."),
        ],
      },
    ],
  };
};
