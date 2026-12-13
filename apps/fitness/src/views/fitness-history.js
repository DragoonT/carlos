/**
 * @file History: the week's moving time and how many workouts it held, then the weeks, newest
 * first. Each workout is a row; a day with counts is one Counts row and a day without adds is not
 * there at all.
 */
import View from "@lightstart/light";
import { html, key } from "@lightstart/light/html";
import { language, t } from "@lightstart/i18n";
import fitness from "../controllers/fitness.js";
import { longDuration, numberText, shortDate, weekdayDate } from "../lib/format.js";

/** @import { WeekGroup } from "../lib/week.js" */

class FitnessHistory extends View {
  static icons = ["list"];

  /** @param {WeekGroup} group @returns {string} */
  _weekLabel(group) {
    if (group.when === "this") return t("fitness.week.this");
    if (group.when === "last") return t("fitness.week.last");
    return t("fitness.week.of", { date: shortDate(group.start, language()) });
  }

  render() {
    const lang = language();
    const week = fitness.thisWeek();
    const weeks = fitness.historyWeeks();
    return html`
      <div class="fit-place">
        <div class="fit-body">
          <section class="fit-hero fit-history-hero">
            <div class="fit-week-time">${longDuration(week.movingSeconds)}</div>
            <div class="fit-week-count">${t("fitness.history.workouts", { count: week.workouts })}</div>
          </section>
          ${weeks.length === 0
            ? html`<p class="fit-quiet">${t("fitness.history.empty")}</p>`
            : weeks.map((group) => key(String(group.start), html`
                <section class="fit-section">
                  <h2 class="fit-label">${this._weekLabel(group)}</h2>
                  ${group.entries.map((entry) => entry.type === "workout"
                    ? key("w" + String(entry.workout.id), html`<fitness-session .workout=${entry.workout} when=${weekdayDate(entry.workout.start, lang)}></fitness-session>`)
                    : key("c" + entry.day, html`
                        <div class="fit-session fit-counts-row">
                          <span class="fit-session-glyph"><lc-icon name="list" size="20"></lc-icon></span>
                          <span class="fit-session-main">
                            <span class="fit-session-name">${t("fitness.kind.counts")}</span>
                            <span class="fit-session-when">${weekdayDate(entry.at, lang)}</span>
                          </span>
                          <span class="fit-session-figures">
                            <span class="fit-session-amount fit-counts-list">${entry.counts.map((count) => numberText(count.total, lang) + " " + count.exercise.name.toLocaleLowerCase()).join(" · ")}</span>
                          </span>
                        </div>`))}
                </section>
              `))}
        </div>
      </div>
    `;
  }
}

View.register("fitness-history", FitnessHistory);
