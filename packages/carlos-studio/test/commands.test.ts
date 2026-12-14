import { done, eq, ok } from "@lightstart/test/assert.ts";
import { commands, registerCommand, run } from "../commands.js";

const main = (): void => {
  const off = registerCommand("studio.say", (args) => `said ${String(args)}`, { title: "Say", icon: "message", palette: true });
  eq("a command runs with its arguments", String(run("studio.say", "hi")), "said hi");
  const entry = commands().find((command) => command.id === "studio.say");
  ok("the command is listed", entry !== undefined);
  eq("its title is the one given", entry?.title ?? "", "Say");
  eq("its icon is the one given", entry?.icon ?? "", "message");
  eq("it asks for a palette place", String(entry?.palette), "true");
  eq("an unknown command answers undefined", String(run("studio.missing")), "undefined");
  ok("removing it takes it away", off());
  eq("and it no longer runs", String(run("studio.say", "hi")), "undefined");

  registerCommand("studio.plain", () => "plain");
  const plain = commands().find((command) => command.id === "studio.plain");
  eq("a command without a title is named from its id", plain?.title ?? "", "plain");
  eq("and does not ask for the palette", String(plain?.palette), "false");
  done();
};

main();
