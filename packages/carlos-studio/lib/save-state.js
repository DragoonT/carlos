/**
 * The words under a document's name that say where its bytes stand: saving,
 * unsaved, or saved and how long ago. Pure, so the header and a test agree.
 */

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * @param {{ saving: boolean, dirty: boolean, savedAt: number, now?: number }} state
 * @returns {string} empty until the document has been saved once this session
 */
export const saveStateLabel = ({ saving, dirty, savedAt, now = Date.now() }) => {
  if (saving) return "Saving…";
  if (dirty) return "Unsaved changes";
  if (!savedAt) return "";
  const ago = Math.max(0, now - savedAt);
  if (ago < 10_000) return "Saved just now";
  if (ago < MINUTE) return `Saved ${Math.floor(ago / 1000)} s ago`;
  if (ago < HOUR) return `Saved ${Math.floor(ago / MINUTE)} min ago`;
  if (ago < DAY) return `Saved ${Math.floor(ago / HOUR)} h ago`;
  return "Saved earlier";
};
