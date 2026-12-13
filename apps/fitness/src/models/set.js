import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const set = defineModel("set", {
  workout: T.string({ required: true }),
  exercise: T.string({ required: true }),
  index: T.number({ defaultValue: 0 }),
  kg: T.number({ defaultValue: 0 }),
  reps: T.number({ defaultValue: 0 }),
  done: T.boolean({ defaultValue: false }),
  at: T.number({ defaultValue: 0 }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof set>} Set */

export default set;
