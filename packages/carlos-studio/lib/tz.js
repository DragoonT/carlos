/**
 * Timezone helpers over Intl, available in browser and Node. Scheduling, the
 * calendar, and best-hour insights interpret wall-clock times in the AUDIENCE
 * timezone (where the viewers are), not the creator's browser zone: the caller
 * passes it (`audienceTz()`). A helper given no zone reads the
 * runtime's own.
 */

/** The runtime's own timezone. */
export const localTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
 * @param {Date} date
 * @param {string} tz
 */
const partsInTz = (date, tz) => {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  /** @type {Record<string, string>} */
  const out = {};
  for (const p of dtf.formatToParts(date)) out[p.type] = p.value;
  return out;
};

/**
 * @param {string} tz
 * @param {Date} date
 */
const tzOffsetMs = (tz, date) => {
  const p = partsInTz(date, tz);
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - date.getTime();
};

/**
 * Wall-clock date "YYYY-MM-DD" + time "HH:MM" read as `tz` → UTC ISO string.
 * @param {string} dateStr
 * @param {string} [timeStr]
 * @param {string} [tz]
 */
export const zonedTimeToUtcISO = (dateStr, timeStr, tz = localTz()) => {
  if (!dateStr) return null;
  const [y, mo, d] = dateStr.split("-").map(Number);
  const [h, mi] = String(timeStr || "12:00").split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h || 0, mi || 0);
  const offset = tzOffsetMs(tz, new Date(guess));
  return new Date(guess - offset).toISOString();
};

/**
 * UTC ISO → { date:"YYYY-MM-DD", time:"HH:MM" } as wall-clock in `tz`.
 * @param {string} iso
 * @param {string} [tz]
 */
export const utcISOToZoned = (iso, tz = localTz()) => {
  if (!iso) return { date: "", time: "" };
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return { date: "", time: "" };
  const p = partsInTz(d, tz);
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
};

/**
 * Calendar-day key "YYYY-MM-DD" of an instant in `tz`.
 * @param {string} iso
 * @param {string} [tz]
 */
export const dateKeyInTz = (iso, tz = localTz()) => utcISOToZoned(iso, tz).date || null;

/**
 * Hour (0-23) of an instant in `tz`.
 * @param {string} iso
 * @param {string} [tz]
 */
export const hourInTz = (iso, tz = localTz()) => Number(partsInTz(new Date(iso), tz).hour);

/**
 * Day of week (0=Sun) of an instant in `tz`.
 * @param {string} iso
 * @param {string} [tz]
 */
export const dayInTz = (iso, tz = localTz()) => {
  const [y, mo, d] = (utcISOToZoned(iso, tz).date || "1970-01-01").split("-").map(Number);
  return new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
};

/** Short label for `tz`, e.g. "EDT"; falls back to the IANA name. */
export const tzLabel = (tz = localTz()) => {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" }).formatToParts(new Date());
    return parts.find((p) => p.type === "timeZoneName")?.value || tz;
  } catch { return tz; }
};
