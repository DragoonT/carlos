import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const workout = defineModel("workout", {
  $store: "device",
  id: T.string({ defaultValue: "" }),
  app: T.string({ defaultValue: "" }),
  /** "run", "walk", "ride", "strength" or "other". */
  kind: T.string({ defaultValue: "other" }),
  start: T.number({ defaultValue: 0 }),
  end: T.number({ defaultValue: 0 }),
  seconds: T.number({ defaultValue: 0 }),
  movingSeconds: T.number({ defaultValue: 0 }),
  meters: T.number({ defaultValue: 0 }),
  ascent: T.number({ defaultValue: 0 }),
  energy: T.number({ defaultValue: 0 }),
  avgBpm: T.number({ defaultValue: 0 }),
  maxBpm: T.number({ defaultValue: 0 }),
  /** A strength workout's summary: `[{ exercise, reps, kg }]`. */
  sets: T.array({ defaultValue: [] }),
  title: T.string({ defaultValue: "" }),
  notes: T.string({ defaultValue: "" }),
});

/** One workout an app saved into the shared fitness record (docs/fitness.md). */
export type WorkoutRow = ModelRow<typeof workout>;

export default workout;
