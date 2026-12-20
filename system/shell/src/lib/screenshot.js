/**
 * @file Where a screenshot's notice says it went, from the path the backend reports: the path is
 * relative to the home under Pictures, and Gallery opens the
 * picture by its name relative to Pictures.
 */

/**
 * The screenshot's path relative to Pictures, from the backend's path relative to the home.
 * @param {string} path
 * @returns {string}
 */
export const screenshotName = (path) => path.trim().replace(/^Pictures\//, "");

/**
 * The folder and file the notice names: "Pictures › Screenshots · <file name>", or "In Pictures"
 * when it names no file.
 * @param {string} name the screenshot's path relative to Pictures
 * @returns {string}
 */
export const screenshotPlace = (name) => {
  const parts = name.split("/").filter((part) => part.length > 0);
  const file = parts.pop() ?? "";
  if (file.length === 0) return "In Pictures";
  return ["Pictures", ...parts].join(" › ") + " · " + file;
};
