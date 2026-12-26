/**
 * @file The icon names the app draws at run time, declared so the build writes a mask for each.
 */

export const icons = [
  "check",
  "chevron-down",
  "chevron-left",
  "chevron-right",
  "file-text",
  "folder",
  "info",
  "list-todo",
  "message-square",
  "rotate-cw",
  "search",
  "send",
  "terminal",
  "trash-2",
  "user",
  "x",
];

/** @param {string} verb @returns {string} */
export const verbIcon = (verb) => {
  const key = verb.toLowerCase();
  if (key === "search") return "search";
  if (key === "run" || key === "shell" || key === "bash") return "terminal";
  if (key === "edit" || key === "read" || key === "write") return "file-text";
  if (key === "plan") return "list-todo";
  if (key === "subagent") return "user";
  return "terminal";
};

/** @param {string} category @returns {string} */
export const categoryIcon = (category) => {
  if (category === "question" || category === "access") return "message-square";
  if (category === "plan") return "list-todo";
  if (category === "permission") return "terminal";
  return "message-square";
};
