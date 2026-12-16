/**
 * @file When Streaming shows its No connection panel: the catalogue is being read from the copy
 * saved on the device and the browser says there is no network. The shelves stay browsable but
 * dim, and Try again asks for a fresh copy.
 */

/** What the offline state depends on. */
export interface ConnectionInput {
  /** Whether the catalogue in use came from the stored copy rather than a fresh fetch. */
  storedCopy: boolean;
  /** The browser's `navigator.onLine` reading; null or undefined counts as unknown (online). */
  online: boolean | null | undefined;
}

/**
 * Whether to show the No connection panel and dim the shelves.
 * @param {ConnectionInput} input
 * @returns {boolean}
 */
export const isOffline = (input: ConnectionInput): boolean => input.storedCopy === true && input.online === false;

/**
 * Read `navigator.onLine`, treating a browser without it as online.
 * @returns {boolean}
 */
export const browserOnline = (): boolean => {
  if (typeof navigator === "undefined" || typeof navigator.onLine !== "boolean") return true;
  return navigator.onLine;
};
