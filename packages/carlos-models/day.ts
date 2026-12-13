import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const day = defineModel("day", {
  $store: "device",
  /** YYYY-MM-DD. */
  date: T.string({ defaultValue: "" }),
  steps: T.number({ defaultValue: 0 }),
  activeMinutes: T.number({ defaultValue: 0 }),
  /** The day's steps in each of the 24 hours, from midnight. */
  byHour: T.array({ defaultValue: [] }),
});

/** A day the system's step counter kept; apps may read it and never write it (docs/fitness.md). */
export type DayRow = ModelRow<typeof day>;

export default day;
