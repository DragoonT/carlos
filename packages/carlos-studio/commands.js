/**
 * Studio's own commands: a small registry the views and controllers name, and
 * the palette fills the extension reads when Studio starts.
 */

/** @param {string} id */
const titleOf = (id) => id.split(".").pop()?.replace(/-/g, " ") ?? id;

/** @type {Map<string, { id: string, title: string, icon?: string, palette: boolean, run: (args?: unknown) => unknown }>} */
const registry = new Map();

/**
 * Register a command under `id`; answers a function that removes it.
 * @param {string} id
 * @param {(args?: unknown) => unknown} run
 * @param {{ title?: string, icon?: string, palette?: boolean }} [options]
 * @returns {() => boolean}
 */
export const registerCommand = (id, run, options = {}) => {
  registry.set(id, {
    id,
    title: options.title ?? titleOf(id),
    ...(options.icon === undefined ? {} : { icon: options.icon }),
    palette: options.palette === true,
    run,
  });
  return () => registry.delete(id);
};

/**
 * Run the command `id`, handing it `args`; answers what it answers, or
 * undefined when no command holds that id.
 * @param {string} id
 * @param {unknown} [args]
 * @returns {unknown}
 */
export const run = (id, args) => {
  const command = registry.get(id);
  if (command === undefined) return undefined;
  return command.run(args);
};

/** Every registered command, in registration order. */
export const commands = () => [...registry.values()];
