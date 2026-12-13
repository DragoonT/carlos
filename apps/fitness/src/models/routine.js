import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const routine = defineModel("routine", {
  name: T.string({ required: true }),
  exercises: T.array({ defaultValue: [] }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof routine>} Routine */

export default routine;
