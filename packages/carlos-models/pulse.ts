import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const pulse = defineModel("pulse", {
  $store: "device",
  id: T.string({ defaultValue: "" }),
  app: T.string({ defaultValue: "" }),
  /** The workout it belongs to, or "" outside one. */
  workout: T.string({ defaultValue: "" }),
  at: T.number({ defaultValue: 0 }),
  bpm: T.number({ defaultValue: 0 }),
});

/** One heart-rate reading (a pulse) an app wrote into the shared fitness record (docs/fitness.md). */
export type PulseRow = ModelRow<typeof pulse>;

export default pulse;
