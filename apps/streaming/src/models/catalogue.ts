import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const catalogue = defineModel("catalogue", {
  id: T.string({ required: true }),
  catalogue: T.any({ required: true }),
  fetchedAt: T.number({ required: true }),
});

export default catalogue;
