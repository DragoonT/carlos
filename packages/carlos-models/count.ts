import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const count = defineModel("count", {
  $store: "device",
  id: T.string({ defaultValue: "" }),
  app: T.string({ defaultValue: "" }),
  exercise: T.string({ defaultValue: "" }),
  reps: T.number({ defaultValue: 0 }),
  at: T.number({ defaultValue: 0 }),
});

/** One add of an exercise the person counted, outside a workout (docs/fitness.md). */
export type CountRow = ModelRow<typeof count>;

export default count;
