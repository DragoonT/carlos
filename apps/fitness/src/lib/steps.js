/**
 * @file The day by hour, as the bars under the steps: each hour's steps scaled against the day's
 * busiest hour, with the current hour drawn full even when it has none yet.
 */

/**
 * The twenty-four bars of a day. `level` is 0 to 1 of the busiest hour; the current hour's is 1.
 * @param {number[] | undefined} byHour
 * @param {number} [currentHour]
 * @returns {{ hour: number, steps: number, level: number, current: boolean }[]}
 */
export const hourBars = (byHour, currentHour = new Date().getHours()) => {
  const steps = Array.from({ length: 24 }, (_, hour) => {
    const value = byHour?.[hour];
    return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : 0;
  });
  const busiest = Math.max(1, ...steps);
  return steps.map((value, hour) => ({
    hour,
    steps: value,
    level: hour === currentHour ? 1 : value / busiest,
    current: hour === currentHour,
  }));
};
