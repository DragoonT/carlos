import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";
import type { ModelRow } from "@lightstart/light/model";
import type { Row } from "@lightstart/light/model/types.ts";
import { clipped, createdOf } from "./rules.ts";

/** An ISO date or date-time: a day, or a day and a time with an optional zone. */
const ISO = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})?)?$/;

/** `value` as an ISO date or date-time, or null when it is neither. */
const dueValue = (value: unknown): string | null => (typeof value === "string" && ISO.test(value) && !Number.isNaN(Date.parse(value)) ? value : null);

/** A contributed task's fields, trimmed to what the model keeps. */
const prepared = (data: Row): Row => ({
  ...data,
  app: clipped(data["app"], 40),
  ref: clipped(data["ref"], 80),
  title: clipped(data["title"], 120),
  due: dueValue(data["due"]),
  note: clipped(data["note"], 280) || null,
  route: clipped(data["route"], 200) || null,
  done: data["done"] === true,
  created: createdOf(data),
});

const contributed = defineModel("contributed", {
  $store: "device",
  $hooks: {
    /** An app's task: its own id and title trimmed, its due a real date or date-time, its note and route short, and it is made now. */
    beforeAdd: (data: Row): Row => prepared(data),
    /** A change keeps the same rules. */
    beforeEdit: (data: Row): Row => {
      const next: Row = { ...data };
      if ("app" in next) next["app"] = clipped(next["app"], 40);
      if ("ref" in next) next["ref"] = clipped(next["ref"], 80);
      if ("title" in next) next["title"] = clipped(next["title"], 120);
      if ("due" in next) next["due"] = dueValue(next["due"]);
      if ("note" in next) next["note"] = clipped(next["note"], 280) || null;
      if ("route" in next) next["route"] = clipped(next["route"], 200) || null;
      if ("done" in next) next["done"] = next["done"] === true;
      return next;
    },
  },
  app: T.string({ required: true }),
  ref: T.string({ required: true }),
  title: T.string({ required: true }),
  due: T.string({ defaultValue: null, nullable: true }),
  note: T.string({ defaultValue: null, nullable: true }),
  route: T.string({ defaultValue: null, nullable: true }),
  done: T.boolean({ defaultValue: false }),
  created: T.number({ defaultValue: 0 }),
});

/** A task an app contributes to Tasks, kept by the backend. */
export type Contributed = ModelRow<typeof contributed>;

export default contributed;
