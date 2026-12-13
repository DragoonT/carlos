import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";

const route = defineModel("route", {
  $store: "device",
  id: T.string({ defaultValue: "" }),
  workout: T.string({ defaultValue: "" }),
  app: T.string({ defaultValue: "" }),
  /** The track's points as `[at, lat, lon, alt]`. */
  points: T.array({ defaultValue: [] }),
});

/** A workout's track in the shared fitness record; GPX is the app's own (docs/fitness.md). */
export type RouteRow = ModelRow<typeof route>;

export default route;
