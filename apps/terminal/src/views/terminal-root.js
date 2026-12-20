import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import terminal from "../controllers/terminal.js";
import { exitText, tokenOf } from "../lib/terminal.js";

/**
 * The parts of xterm this view uses.
 * @typedef {{
 *   cols: number,
 *   rows: number,
 *   loadAddon: (addon: unknown) => void,
 *   open: (host: HTMLElement) => void,
 *   onData: (fn: (data: string) => void) => unknown,
 *   write: (data: string) => void,
 *   focus: () => void,
 *   dispose: () => void,
 *   options: { fontFamily: string },
 *   unicode: { activeVersion: string },
 * }} Xterm
 * @typedef {{ fit: () => void }} Fit
 * @typedef {{ onContextLoss: (fn: () => void) => unknown, dispose: () => void }} Webgl
 * @typedef {{ Terminal: new (options: Record<string, unknown>) => Xterm }} XtermModule
 * @typedef {{ FitAddon: new () => Fit }} FitModule
 * @typedef {{ WebglAddon: new () => Webgl }} WebglModule
 * @typedef {{ Unicode11Addon: new () => unknown }} UnicodeModule
 */

// xterm is a sibling of the bundle, reached through the page's base: the app root on carlOS, its
// folder (/apps/terminal/) in the shell's tab, and public/ in a dev serve.
/** @param {string} file */
const xtermUrl = (file) => new URL(`xterm/${file}`, document.baseURI).href;

const FONT_SIZE = 14;

const ANSI_THEME = {
  black: "#2e3440",
  red: "#e06c75",
  green: "#98c379",
  yellow: "#e5c07b",
  blue: "#61afef",
  magenta: "#c678dd",
  cyan: "#56b6c2",
  white: "#d7dae0",
  brightBlack: "#5c6370",
  brightRed: "#ff7b86",
  brightGreen: "#b5e890",
  brightYellow: "#f2d58a",
  brightBlue: "#7cc4ff",
  brightMagenta: "#dd9bf0",
  brightCyan: "#7fd6e0",
  brightWhite: "#ffffff",
  selectionBackground: "#3b4661",
};

class TerminalRoot extends View {
  /** @type {Xterm | null} */
  _term = null;
  /** @type {Fit | null} */
  _fit = null;
  /** @type {(() => void) | null} */
  _stopData = null;
  /** @type {(() => void) | null} */
  _stopExit = null;
  /** @type {(() => void) | null} */
  _stopSynthetic = null;
  /** @type {ResizeObserver | null} */
  _observer = null;
  /** @type {MutationObserver | null} */
  _fontObserver = null;
  /** @type {{ cols: number, rows: number }} */
  _size = { cols: 0, rows: 0 };
  _exited = false;

  firstUpdated() {
    void this.start();
  }

  disconnected() {
    this.stop();
    return null;
  }

  async start() {
    const host = this.$(".terminal-app");
    if (!(host instanceof HTMLElement)) return;
    const status = await terminal.probe();
    if (!this.isConnected) return;
    if (status === null || status.available !== true) return;

    const styles = getComputedStyle(document.documentElement);
    const background = tokenOf(styles, "--color-surface", "#1b1e26");
    const foreground = tokenOf(styles, "--text-color", "#eef0f4");
    let fontFamily = tokenOf(styles, "--font-mono", "monospace");
    const modules = await Promise.all([
      /** @type {Promise<XtermModule>} */ (import(xtermUrl("xterm.mjs"))),
      /** @type {Promise<FitModule>} */ (import(xtermUrl("addon-fit.mjs"))),
      /** @type {Promise<WebglModule>} */ (import(xtermUrl("addon-webgl.mjs"))),
      /** @type {Promise<UnicodeModule>} */ (import(xtermUrl("addon-unicode11.mjs"))),
    ]);
    if (!this.isConnected) return;
    // The cell is measured once, so with the mono font itself rather than a fallback.
    await document.fonts.load(`${FONT_SIZE}px ${fontFamily}`).catch(() => undefined);
    if (!this.isConnected) return;
    const Terminal = modules[0].Terminal;
    const FitAddon = modules[1].FitAddon;
    const WebglAddon = modules[2].WebglAddon;
    const Unicode11Addon = modules[3].Unicode11Addon;
    const instance = new Terminal({
      fontFamily,
      fontSize: FONT_SIZE,
      lineHeight: 1,
      letterSpacing: 0,
      cursorBlink: true,
      scrollback: 5000,
      allowProposedApi: true,
      customGlyphs: true,
      theme: { background, foreground, cursor: foreground, ...ANSI_THEME },
    });
    const unicode = new Unicode11Addon();
    instance.loadAddon(unicode);
    instance.unicode.activeVersion = "11";
    const fit = new FitAddon();
    instance.loadAddon(fit);
    instance.open(host);
    try {
      const webgl = new WebglAddon();
      webgl.onContextLoss(() => webgl.dispose());
      instance.loadAddon(webgl);
    } catch {
      // WebGL is unavailable: keep the default renderer.
    }
    const textarea = host.querySelector(".xterm-helper-textarea");
    if (textarea instanceof HTMLTextAreaElement) textarea.setAttribute("data-keyboard", "terminal");
    fit.fit();
    this._term = instance;
    this._fit = fit;

    const id = await terminal.open(instance.cols, instance.rows);
    if (!this.isConnected) {
      this.stop();
      return;
    }
    if (id === null) {
      this.stop();
      return;
    }
    this._size = { cols: instance.cols, rows: instance.rows };

    /** @param {string} data */
    const send = (data) => {
      if (this._exited || terminal.session.length === 0) return;
      terminal.write(terminal.session, data);
    };
    instance.onData(send);

    // The shell's keyboard types text by editing a field and firing `input` (attach/type.js); key
    // events reach xterm's text area itself. Synthetic input is caught before it reaches xterm so a
    // typed character is sent once, whether xterm's own input handler would take it or not.
    if (textarea instanceof HTMLTextAreaElement) {
      const onInput = (/** @type {Event} */ event) => {
        if (event.isTrusted || !(event instanceof InputEvent)) return;
        if (event.target !== textarea) return;
        const data = event.data;
        if (typeof data !== "string" || data.length === 0) return;
        event.stopPropagation();
        textarea.value = "";
        send(data);
      };
      host.addEventListener("input", onInput, true);
      this._stopSynthetic = () => host.removeEventListener("input", onInput, true);
    }

    this._stopData = terminal.onData((data) => {
      if (this._term !== null) this._term.write(data);
    });
    this._stopExit = terminal.onExit((status) => {
      this._exited = true;
      if (this._term !== null) this._term.write(exitText(status));
    });

    const refit = () => {
      if (this._fit === null || this._term === null) return;
      this._fit.fit();
      if (terminal.session.length === 0) return;
      if (this._term.cols === this._size.cols && this._term.rows === this._size.rows) return;
      this._size = { cols: this._term.cols, rows: this._term.rows };
      terminal.resize(terminal.session, this._term.cols, this._term.rows);
    };
    this._observer = new ResizeObserver(refit);
    this._observer.observe(host);
    const fontObserver = new MutationObserver(() => {
      const next = tokenOf(getComputedStyle(document.documentElement), "--font-mono", fontFamily);
      if (next === fontFamily) return;
      fontFamily = next;
      void (async () => {
        await document.fonts.load(`${FONT_SIZE}px ${next}`).catch(() => undefined);
        if (!this.isConnected || this._term === null || fontFamily !== next) return;
        this._term.options.fontFamily = next;
        refit();
      })();
    });
    fontObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    this._fontObserver = fontObserver;
    instance.focus();
  }

  stop() {
    if (this._observer !== null) {
      this._observer.disconnect();
      this._observer = null;
    }
    if (this._fontObserver !== null) {
      this._fontObserver.disconnect();
      this._fontObserver = null;
    }
    if (this._stopData !== null) {
      this._stopData();
      this._stopData = null;
    }
    if (this._stopExit !== null) {
      this._stopExit();
      this._stopExit = null;
    }
    if (this._stopSynthetic !== null) {
      this._stopSynthetic();
      this._stopSynthetic = null;
    }
    if (this._term !== null) {
      this._term.dispose();
      this._term = null;
    }
    this._fit = null;
    this._exited = false;
  }

  render() {
    const message = terminal.message;
    return html`
      <div class="terminal-app">
        ${message.length > 0 ? html`<div class="terminal-message">${message}</div>` : nothing}
      </div>
    `;
  }
}

View.register("terminal-root", TerminalRoot);
