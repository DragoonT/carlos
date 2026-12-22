/**
 * The rows behind Studio's local `FilesBackend`: one row per file, its id the
 * full path, its content kept as given (a string or a Blob), its size and the
 * folders it lives in, indexed as a multi-entry array so a folder's files,
 * existence and deletion are one index lookup.
 */
import T from "@lightstart/light/types";
import { defineModel } from "@lightstart/light/model";

const file = defineModel("file", {
  id: T.string({ required: true }),
  content: T.any({ defaultValue: "" }),
  size: T.number({ defaultValue: 0 }),
  folders: T.array({ index: true, itemType: T.string(), defaultValue: [] }),
});

export default file;
