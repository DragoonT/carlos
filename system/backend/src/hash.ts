/**
 * @file The content hash the library and the converted copies name their items by: SHA-256 hex cut
 * to 24 characters, computed by streaming the file.
 */
import { createHash } from "node:crypto";
import { closeSync, openSync, readSync } from "node:fs";

/** The hash name: SHA-256 hex cut to 24 characters, computed by streaming the file. */
export const hashFile = (path: string): string => {
  const hash = createHash("sha256");
  const buffer = Buffer.alloc(1024 * 1024);
  const fd = openSync(path, "r");
  try {
    for (;;) {
      const read = readSync(fd, buffer, 0, buffer.length, null);
      if (read <= 0) break;
      hash.update(buffer.subarray(0, read));
    }
  } finally {
    closeSync(fd);
  }
  return hash.digest("hex").slice(0, 24);
};
