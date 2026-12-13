import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const exercise = defineModel("exercise", {
  name: T.string({ required: true }),
  step: T.number({ defaultValue: 0 }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof exercise>} Exercise */

export default exercise;
