import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const settings = defineModel("settings", {
  stepGoal: T.number({ defaultValue: 8000 }),
  maxHeartRate: T.number({ defaultValue: 190 }),
  lastKind: T.string({ defaultValue: "run" }),
  lastRoutine: T.string({ defaultValue: "" }),
});

/** @typedef {import("@lightstart/light/model").ModelRow<typeof settings>} Settings */

export default settings;
