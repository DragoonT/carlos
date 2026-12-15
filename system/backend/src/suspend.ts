/**
 * @file A hold on suspend, so the phone stays awake while something the person started is running.
 * The session's auto-suspend loop suspends only when nothing holds it; a logind sleep inhibitor is
 * one of the things it honours (`platforms/phone/session.sh`, "elogind's sleep inhibitors, which loginctl
 * itself honours"). A workout holds one from its start to its end. A machine without logind's
 * inhibitor (a test, a desktop) gets a hold that does nothing.
 */
import { spawn } from "node:child_process";
import type { ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";

export interface SuspendHold {
  /** Let the machine suspend again; doing it twice changes nothing. */
  release(): void;
}

export interface SuspendOptions {
  /** Where elogind's and systemd's inhibitor live, in the order to try them. */
  tools?: string[];
  log?: (text: string) => void;
}

class LogindHold implements SuspendHold {
  private child: ChildProcess | null;

  constructor(child: ChildProcess) {
    this.child = child;
  }

  release(): void {
    const child = this.child;
    if (child === null) return;
    this.child = null;
    try {
      child.kill("SIGTERM");
    } catch {
      // The child went on its own; the inhibitor is gone with it.
    }
  }
}

class NoHold implements SuspendHold {
  release(): void {
    // Nothing to let go.
  }
}

const DEFAULT_TOOLS = [
  "/usr/bin/elogind-inhibit",
  "/bin/elogind-inhibit",
  "/usr/local/bin/elogind-inhibit",
  "/usr/bin/systemd-inhibit",
  "/bin/systemd-inhibit",
];

/** Holds suspend through logind while the returned hold is not released; a no-op without it. @param why @param options */
export const holdSuspend = (why: string, options: SuspendOptions = {}): SuspendHold => {
  const log = options.log ?? ((text) => process.stderr.write("carlos-shell: " + text + "\n"));
  const tools = options.tools ?? DEFAULT_TOOLS;
  const tool = tools.find((path) => existsSync(path));
  if (tool === undefined) return new NoHold();
  try {
    const child = spawn(tool, ["--what=sleep", "--who=carlos", "--why=" + why, "--mode=block", "sleep", "31536000"], {
      stdio: ["ignore", "ignore", "ignore"],
    });
    child.on("error", (error: Error) => log("could not hold suspend: " + error.message));
    return new LogindHold(child);
  } catch (error) {
    log("could not hold suspend: " + (error instanceof Error ? error.message : String(error)));
    return new NoHold();
  }
};
