import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const workout = defineModel("workout", {
  kind: T.string({ required: true }),
  start: T.number({ required: true }),
  end: T.number({ defaultValue: 0 }),
  seconds: T.number({ defaultValue: 0 }),
  movingSeconds: T.number({ defaultValue: 0 }),
  meters: T.number({ defaultValue: 0 }),
  avgBpm: T.number({ defaultValue: 0 }),
  maxBpm: T.number({ defaultValue: 0 }),
  title: T.string({ defaultValue: "" }),
  notes: T.string({ defaultValue: "" }),
  splits: T.array({ defaultValue: [] }),
  zones: T.array({ defaultValue: [] }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof workout>} Workout */

export default workout;
