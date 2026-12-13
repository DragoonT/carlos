import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const count = defineModel("count", {
  exercise: T.string({ required: true }),
  reps: T.number({ required: true }),
  at: T.number({ required: true }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof count>} Count */

export default count;
