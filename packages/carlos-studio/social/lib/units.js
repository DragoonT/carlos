/**
 * The units Studio does not port (series, planning, crm) keep their empty
 * shapes so a view that checks for them draws its empty state.
 */

/** @import { SeriesForecastEntry } from "../../types.ts" */

export const series = {
  /** @returns {Array<{ id: string, title: string }>} */
  listSeries: () => [],
  /**
   * @param {string} _from @param {string} _to @param {Record<string, unknown>} [_options]
   * @returns {SeriesForecastEntry[]}
   */
  forecast: (_from, _to, _options) => [],
  /** @param {string} _id */
  uri: (_id) => "",
  $state: {
    /** @param {string} _key @param {(value: unknown) => void} _listener */
    subscribe: (_key, _listener) => () => {},
  },
};

export const planning = {
  ideasReady: () => [],
  /** @returns {Promise<{ hook?: string } | null>} */
  bestHook: async () => null,
  $state: {
    /** @param {string} _key @param {(value: unknown) => void} _listener */
    subscribe: (_key, _listener) => () => {},
  },
};

export const crm = {
  listContacts: () => [],
  /** @param {unknown} _input */
  upsertContactFromInteraction: async (_input) => null,
};
