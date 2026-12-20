import { part } from "@lightstart/blueprint";

/**
 * The app model the team converged on (Discord, 2026-12-19): Light for presentation, WebAssembly
 * for an app's computation, native services for the OS's capabilities, identity for authority.
 * Apps never leave Chromium's sandbox; what they need from the machine comes through system
 * service interfaces the OS owns.
 */
export default part({
  nodes: {
    "native-services": {
      kind: "group",
      parent: "carlos",
      name: "Native services",
      status: "building",
      milestone: "app-model",
      summary:
        "OS capabilities (identity, networking, media, telephony) as native processes behind well-defined system service interfaces, so apps use them without leaving Chromium's sandbox and privileged execution and authorization stay with the OS.",
    },
    "native-interfaces": {
      kind: "component",
      parent: "native-services",
      name: "System service interfaces",
      status: "building",
      milestone: "app-model",
      summary: "The documented contracts native services expose, which the page answers for an app through the host API and Settings draws however it likes.",
    },
    "svc-dns-filter": {
      kind: "component",
      parent: "native-services",
      name: "DNS filter service",
      status: "building",
      milestone: "app-model",
      summary: "Filters name lookups for the whole system from lists the person adds and individual entries, so no app needs its own ad blocking; the identity service's first consumer.",
    },
    "native-container": {
      kind: "component",
      parent: "native-services",
      name: "Containers for native code",
      status: "later",
      milestone: "app-model",
      summary: "The last resort for app code that must run natively: a container with only the capabilities its record grants, never the person's account.",
    },
    "app-wasm": {
      kind: "component",
      parent: "frames",
      name: "App computation (WebAssembly)",
      status: "decided",
      milestone: "app-model",
      zone: "zone-web",
      summary: "An app's heavy work compiled to WebAssembly and run inside its frame: sophisticated processing with no direct reach into the machine.",
    },
  },
  annotate: {
    "identity-service": {
      status: "building",
      summary:
        "Owns the lock, the session state and the authorization other services ask for, so a native service gets the compositor's lock enforcement without its own lock security; holds the credentials once untrusted native code runs.",
    },
  },
  links: [
    { from: "app-wasm", to: "shell-host-api", label: "asks for a capability", kind: "calls", via: "carlOS API", status: "decided", milestone: "app-model" },
    { from: "shell-host-api", to: "native-interfaces", label: "a granted call", kind: "calls", via: "rpc", milestone: "app-model" },
    { from: "native-interfaces", to: "identity-service", label: "who asks, is the device unlocked", kind: "reads", milestone: "app-model" },
    { from: "svc-dns-filter", to: "identity-service", label: "authorizes list changes", kind: "reads", milestone: "app-model" },
    { from: "shell-settings", to: "svc-dns-filter", label: "lists and entries", kind: "writes", via: "rpc", milestone: "app-model" },
    { from: "identity-service", to: "sway-lock", label: "lock signal", kind: "sends", milestone: "lock-authority" },
  ],
  flows: {
    "native-capability": {
      title: "An app uses a native capability",
      summary: "An app computing in WebAssembly asks for something only the OS can do; the page checks the grant, the native service checks identity, and the app never leaves its frame.",
      status: "next",
      milestone: "app-model",
      steps: [
        { from: "app-wasm", to: "shell-host-api", text: "window.carlos.request(capability, args)", via: "carlOS API" },
        { from: "shell-host-api", to: "shell-permissions", text: "check the app's grant for the capability" },
        {
          frame: "alt",
          branches: [
            {
              label: "granted",
              steps: [
                { from: "shell-host-api", to: "native-interfaces", text: "call the service's interface", via: "rpc" },
                { from: "native-interfaces", to: "identity-service", text: "authorize the caller and check the lock" },
                { from: "identity-service", to: "native-interfaces", text: "allowed", reply: true },
                { from: "native-interfaces", to: "linux-system", text: "privileged work, owned by the OS" },
                { from: "native-interfaces", to: "app-wasm", text: "result", reply: true },
              ],
            },
            { label: "refused", steps: [{ from: "shell-host-api", to: "app-wasm", text: "plain reason", reply: true }] },
          ],
        },
      ],
    },
  },
  milestones: {
    "app-model": {
      title: "The app model: presentation, computation, capabilities, identity",
      order: 2.6,
      status: "next",
      summary:
        "Light draws an app, WebAssembly computes, native services hold the OS's capabilities behind system interfaces, and identity owns authority and session state. Freeze those boundaries now; write the app-building guide an agent follows; check the existing apps against it.",
    },
  },
  decisions: {
    "apps-stay-sandboxed": {
      title: "Apps never leave Chromium's sandbox",
      date: "2026-12-19",
      status: "accepted",
      context:
        "Installable web apps are safe as they are; running app code outside Chromium's sandbox is where it gets dangerous.",
      choice:
        "Native capabilities are exposed through well-defined system service interfaces that apps consume from inside the sandbox; privileged execution and authorization stay with the OS. Containers are the last resort for code that must run natively.",
      consequences:
        "Each capability is a service with a documented interface, the identity service's authority and the compositor's lock enforcement apply to all of them, and the person limits capabilities outside the apps, on a wider API than Android's or iOS's.",
      affects: ["native-services", "native-interfaces", "identity-service", "shell-host-api", "frames"],
    },
    "wasm-computation": {
      title: "App computation runs in WebAssembly",
      date: "2026-12-19",
      status: "proposed",
      context: "An app that needs sophisticated processing would otherwise ask to run natively.",
      choice: "Heavy app work compiles to WebAssembly inside the app's frame; WebAssembly separates computation from authority.",
      consequences: "Apps stay lightweight and sandboxed while doing native-speed work; the machine is reached only through native services.",
      affects: ["app-wasm", "frames", "native-services"],
    },
  },
});
