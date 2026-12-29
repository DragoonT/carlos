import View from "@lightstart/light";
import T from "@lightstart/light/types";
import { html, nothing } from "@lightstart/light/html";
import { t } from "@lightstart/i18n";
import settings from "../controllers/settings.js";
import weather from "../controllers/weather.js";

/** @import { HomeTile } from "../lib/home.js" */

const ICONS = ["sun", "cloud", "rain", "snow", "storm"];

class WeatherTile extends View.props({
  entry: /** @type {import("@lightstart/light/types").TypeDefinition<HomeTile | null>} */ (T.object({ attribute: false, defaultValue: null })),
}) {
  connected() {
    this.classList.add("tile", "weather");
    this.dataset.role = "live";
    this.style.setProperty("--carlos-tile", "var(--color-raised)");
    this.setAttribute("role", "button");
    this.setAttribute("tabindex", "0");
    this.addEventListener("click", () => settings.openPage("weather"));
  }

  render() {
    const current = weather.current.value;
    const small = (this.entry?.cols ?? 2) === 1;
    this.classList.toggle("small", small);
    this.setAttribute("aria-label", t("home.add.weather"));
    if (current === null) {
      return html`<carlos-tile class="weather-tile" .role=${"content"}><span class="weather-none">${t("home.live.noWeather")}</span></carlos-tile>`;
    }
    const degree = t("home.live.now", { temp: Math.round(current.temp) });
    const temp = degree === "home.live.now" ? Math.round(current.temp) + "°" : degree;
    const skyKey = "lock.lines.sky." + current.icon;
    const sky = t(skyKey);
    const skyText = sky === skyKey ? current.icon : sky;
    const line = [skyText, current.place].filter((part) => part.length > 0).join(" · ");
    const glyph = ICONS.includes(current.icon) ? current.icon : "sun";
    return html`
      <carlos-tile class="weather-tile" .role=${"content"}>
        <span class="weather-glyph" aria-hidden="true"><lc-icon name=${"os-" + glyph}></lc-icon></span>
        <span class="weather-temp">${temp}</span>
        ${small || line.length === 0 ? nothing : html`<span class="weather-line">${line}</span>`}
      </carlos-tile>
    `;
  }
}

View.register("carlos-tile-weather", WeatherTile);
