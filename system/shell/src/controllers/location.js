/**
 * @file The system's Location switch and source: `on` follows the setting row's `locationOn` (on
 * by default), `source` and `place` follow `locationSource` and `locationPlace`, and the backend is
 * told the saved choices once at start and on every change. `status` reads the backend's answer
 * for whether the machine has a GPS source. While the switch is off the broker refuses location
 * asks and stops current uses (`docs/permissions.md`).
 */
import { Controller } from "@lightstart/light/controller/class";
import { resource } from "@lightstart/light/controller/resource";
import { computed, effect } from "@lightstart/light/signals";
import { backend } from "../lib/backend/index.js";
import { placeOf, sourceOf } from "../lib/location.js";
import preferences from "./preferences.js";

/** @import { LocationPlace, LocationSource } from "../../../backend/contract.ts" */

/** @type {{ ready: false }} */
const NOW = { ready: false };

class LocationController extends Controller {
  /** The person's Location switch, on by default. @type {import("@lightstart/light/signals").Computed<boolean>} */
  on = computed(() => preferences.saved.value?.locationOn !== false);

  /** The source the person chose: the modem's GPS or a fixed place. @type {import("@lightstart/light/signals").Computed<LocationSource>} */
  source = computed(() => sourceOf(preferences.saved.value?.locationSource));

  /** The fixed place saved for the "place" source, or null. @type {import("@lightstart/light/signals").Computed<LocationPlace | null>} */
  place = computed(() => placeOf(preferences.saved.value?.locationPlace));

  /** The backend's Location status: switch, source mode, whether a GPS source exists and whether it is powered. */
  status = resource(() => backend().call.locationStatus(), { ...NOW, name: "location.status" });

  /** Whether the backend reports a GPS source; true until the status arrives. @type {import("@lightstart/light/signals").Computed<boolean>} */
  gpsAvailable = computed(() => this.status.value.value?.source !== false);

  /** The last switch value the backend was told; null before the first. @type {boolean | null} */
  _sentSwitch = null;
  /** The last source and place the backend was told. @type {string} */
  _sentSource = "";

  constructor() {
    super("location");
  }

  connected() {
    const follow = effect(() => {
      if (!preferences.carried.value) return;
      void this._tellSwitch(this.on.value);
      void this._tellSource(this.source.value, this.place.value);
    });
    this.$own(() => follow.dispose());
    void this.status.refresh().catch(() => undefined);
    return null;
  }

  /**
   * Save the switch and tell the backend. Turning it off stops the GPS at once; turning it on
   * lets a counted use power it again.
   * @param {boolean} on
   * @returns {Promise<void>}
   */
  async setOn(on) {
    await preferences.save({ locationOn: on });
    await this._tellSwitch(on);
  }

  /**
   * Save the position source and tell the backend.
   * @param {LocationSource} source
   * @returns {Promise<void>}
   */
  async setSource(source) {
    const next = sourceOf(source);
    await preferences.save({ locationSource: next });
    await this._tellSource(next, this.place.value);
  }

  /**
   * Save the fixed place (null clears it) and tell the backend.
   * @param {LocationPlace | null} place
   * @returns {Promise<void>}
   */
  async setPlace(place) {
    const next = placeOf(place);
    await preferences.save({ locationPlace: /** @type {Record<string, unknown> | null} */ (/** @type {unknown} */ (next)) });
    await this._tellSource(this.source.value, next);
  }

  /** @param {boolean} on @returns {Promise<void>} */
  async _tellSwitch(on) {
    if (this._sentSwitch === on) return;
    this._sentSwitch = on;
    try {
      await backend().call.setLocation(on);
    } catch (error) {
      this._sentSwitch = null;
      void backend().log("warn", "location: could not tell the backend: " + String(error));
    }
  }

  /** @param {LocationSource} source @param {LocationPlace | null} place @returns {Promise<void>} */
  async _tellSource(source, place) {
    const key = JSON.stringify([source, place]);
    if (this._sentSource === key) return;
    this._sentSource = key;
    try {
      await backend().call.setLocationSource({ source, place });
    } catch (error) {
      this._sentSource = "";
      void backend().log("warn", "location: could not tell the backend the source: " + String(error));
    }
  }
}

export default new LocationController();
