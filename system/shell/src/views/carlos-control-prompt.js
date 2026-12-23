/**
 * @file The question a paired computer asks before it may run commands: a sheet drawn like the
 * permission prompt. The computer's name and reason are plain text from outside, bound as text
 * and cut at 200 characters; Back and a tap outside mean "not now".
 */
import View from "@lightstart/light";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import phoneControl from "../controllers/phone-control.js";
import { clockText } from "../lib/time.js";

const TEXT_MAX = 200;

class ControlPrompt extends View {
  render() {
    const ask = phoneControl.asking.value;
    if (ask === null) return nothing;
    const name = ask.name.slice(0, TEXT_MAX);
    const reason = ask.reason.slice(0, TEXT_MAX);
    const until = clockText(new Date(ask.until));
    return html`<carlos-sheet ?open=${true} ?grip=${true} @close=${() => phoneControl.dismissAsk()}>
      <div class="perm-head">
        <div class="perm-icon">
          <span class="perm-globe"><lc-icon name="os-computer" size="28"></lc-icon></span>
        </div>
        <p class="perm-ask"><b>${name}</b> ${t("settings.ai.controlWants")}</p>
      </div>
      <p class="control-line">${t("settings.ai.controlLine", { time: until })}</p>
      ${reason.length > 0 ? html`<p class="control-reason">${reason}</p>` : nothing}
      <div class="perm-actions">
        <button type="button" class="perm-choice primary" data-choice="allow" @click=${() => phoneControl.allow()}>${t("permissions.prompt.allow")}</button>
        <button type="button" class="perm-choice" data-choice="refuse" @click=${() => phoneControl.refuse()}>${t("permissions.prompt.refuse")}</button>
      </div>
    </carlos-sheet>`;
  }
}

View.register("carlos-control-prompt", ControlPrompt);
