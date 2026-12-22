/** @file Where each film was left, one row per film under `providerId:filmId`. Not named `progress`: earlier versions left an object store of that name in this database (`carryOverProgress`). */
import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const watched = defineModel("watched", {
  id: T.string({ required: true }),
  providerId: T.string({ required: true }),
  filmId: T.string({ required: true }),
  title: T.string({ defaultValue: "" }),
  poster: T.string({ defaultValue: "" }),
  position: T.number({ defaultValue: 0 }),
  duration: T.number({ defaultValue: 0 }),
  part: T.number({ defaultValue: 0 }),
  updated: T.number({ index: true, defaultValue: 0 }),
});

export default watched;
