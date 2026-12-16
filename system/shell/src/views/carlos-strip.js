/**
 * @file Carlos at work: the strip above the bar while a turn runs. It says what he is doing now,
 * where, which step, and offers Pause, Take over, Stop, or Continue while paused or taken over.
 */
import View from "@lightstart/light";
import { html } from "@lightstart/light/html";
import carlos from "../controllers/carlos.js";
import { label, say, stripSummary, toolWord } from "../lib/carlos-work.js";

class CarlosStrip extends View {
  render() {
    const steps = carlos.steps.value;
    const paused = carlos.paused.value;
    const over = carlos.over.value;
    const where = carlos.where.value;
    const note = carlos.note.value;
    const summary = stripSummary(steps, { paused, over });
    const running = [...steps].reverse().find((step) => step.status === "running");
    const now = over
      ? say("carlos.takeOverHeadline", "You have {where}", { where: where.length > 0 ? where : label("carlos.theApp", "the app") })
      : paused
        ? label("carlos.paused", "Paused")
        : running !== undefined
          ? toolWord(running.tool)
          : label("carlos.working", "Working");
    let sub = "";
    if (over) sub = label("carlos.takeOverSub", "Continue, and Carlos reads what you changed.");
    else if (paused) {
      const head = summary.stepNumber > 0 ? say("carlos.afterStep", "After step {n}", { n: summary.stepNumber }) : "";
      const outcome = summary.outcome.length > 0 ? summary.outcome : "";
      sub = [head, outcome, label("carlos.tellHint", "Hold the mustache to tell him something.")].filter((part) => part.length > 0).join(" · ");
    } else if (summary.stepNumber > 0) {
      const head = say("carlos.step", "Step {n}", { n: summary.stepNumber });
      sub = [head, summary.previous].filter((part) => part.length > 0).join(" · ");
    }
    const actions = over
      ? html`<button type="button" class="strip-act" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button><button type="button" class="strip-act commit" @click=${() => carlos.continueTurn()}>${label("carlos.continue", "Continue")}</button>`
      : paused
        ? html`<button type="button" class="strip-act" @click=${() => carlos.takeOver()}>${label("carlos.takeOver", "Take over")}</button><button type="button" class="strip-act" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button><button type="button" class="strip-act commit" @click=${() => carlos.continueTurn()}>${label("carlos.continue", "Continue")}</button>`
        : html`<button type="button" class="strip-act" @click=${() => carlos.pause()}>${label("carlos.pause", "Pause")}</button><button type="button" class="strip-act" @click=${() => carlos.takeOver()}>${label("carlos.takeOver", "Take over")}</button><button type="button" class="strip-act end" @click=${() => carlos.cancel()}>${label("carlos.stop", "Stop")}</button>`;
    return html`<div class="strip">
      <div class="eyebrow">${label("carlos.eyebrow", "Carlos")}${where.length > 0 ? " · " + where : ""}</div>
      <div class="now">${now}</div>
      ${sub.length > 0 ? html`<div class="sub">${sub}</div>` : null}
      ${note.length > 0 ? html`<div class="note">${say("carlos.noteSpoken", "You said “{note}”", { note })}</div>` : null}
      <div class="acts">${actions}</div>
    </div>`;
  }
}

View.register("carlos-strip", CarlosStrip);
