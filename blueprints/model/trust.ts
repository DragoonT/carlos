import { part } from "@lightstart/blueprint";

export default part({
  nodes: {
    state: {
      kind: "group",
      parent: "carlos",
      name: "State on disk",
      summary: "What carlOS writes under the person's home and /run: their data, the journal and the requests to carlos-root.",
    },
    "root-unlock": {
      kind: "component",
      parent: "carlos-root",
      name: "unlock command",
      summary: "The PIN check and the retry counter as a carlos-root verb, with unix_chkpwd runnable only by root, so nothing running as the person can guess past the limit.",
      status: "next",
      milestone: "lock-authority",
    },
    "sway-lock": {
      kind: "component",
      parent: "linux-system",
      name: "Lock enforced by sway",
      summary: "While the device is locked, no window other than the shell's can show above the lock.",
      status: "next",
      milestone: "lock-authority",
    },
    "identity-service": {
      kind: "component",
      parent: "carlos",
      name: "Identity service",
      summary: "A service running as its own account that owns the lock and holds the credentials, once untrusted native code runs on the device.",
      status: "later",
      milestone: "lock-authority",
    },
  },
  annotate: {
    "svc-auth": {
      status: "building",
      milestone: "lock-authority",
      summary: "Owns the lock state: checks the PIN through unix_chkpwd with a retry limit saved to disk, starts locked, and tells the page when it unlocks; the page cannot unlock itself.",
    },
  },
  links: [
    { from: "shell-controllers", to: "svc-auth", label: "submits the PIN, follows the lock", kind: "calls", via: "rpc", status: "building", milestone: "lock-authority" },
    { from: "svc-passwords", to: "svc-auth", label: "hands out logins only while unlocked", kind: "reads", status: "building", milestone: "lock-authority" },
    { from: "svc-auth", to: "root-unlock", label: "unlock request", kind: "writes", via: "request file", milestone: "lock-authority" },
    { from: "svc-auth", to: "sway-lock", label: "lock signal", kind: "sends", milestone: "lock-authority" },
  ],
  milestones: {
    "lock-authority": {
      title: "The lock's authority out of the shell (carlos#18)",
      order: 2.5,
      status: "active",
      summary:
        "1. The backend owns the lock state (in progress): auth starts locked, saved passwords and WebMCP calls are refused while locked, the retry counter survives a restart. 2. The PIN check and the counter move into carlos-root. 3. sway enforces the lock. 4. Disk encryption, a separate project. 5. Later, an identity service as its own account holding the credentials.",
    },
  },
  decisions: {
    "lock-below-shell": {
      title: "The lock's authority lives below the shell",
      status: "proposed",
      context: "The lock state is a signal in the page, and the page unlocks itself once the backend says the PIN is right; a saved password is handed out without checking the lock.",
      choice: "The shell draws the lock and submits the PIN; a service below it decides whether the device is locked, and other services refuse sensitive requests while it is.",
      consequences: "Native windows and the compositor follow a lock signal. Disk encryption stays a separate project: a short PIN alone cannot protect data offline without a secure element.",
      affects: ["svc-auth", "shell-controllers", "svc-passwords", "carlos-root"],
    },
  },
});
