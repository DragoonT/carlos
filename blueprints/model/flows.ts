import { part } from "@lightstart/blueprint";

export default part({
  flows: {
    "install-app": {
      title: "Installing an app from the Store",
      summary: "The Store asks the store service to install an app from the signed catalogue and keeps the bundle only when its signature and every file check out.",
      steps: [
        { from: "person", to: "shell-store", text: "choose an app and its permissions, tap Install" },
        { from: "shell-store", to: "svc-store", text: "install the app with the chosen grants", via: "rpc" },
        { from: "svc-store", to: "catalogue-host", text: "fetch the catalogue and the app's record, adapter and bundle files", via: "HTTPS" },
        {
          frame: "alt",
          branches: [
            {
              label: "signature and every file match",
              steps: [
                { from: "svc-store", to: "store-signature", text: "verify the catalogue signature against carlos-packages.rsa.pub and files.json's sha256 for every file" },
                { from: "store-signature", to: "svc-store", text: "signature and every byte match", reply: true },
                { from: "svc-store", to: "state-dir", text: "keep the bundle version and adapter, and write the installed row with its grants" },
                { from: "svc-store", to: "shell-store", text: "installed with its grants, tile and version", reply: true },
                { from: "shell-store", to: "frames", text: "open the app in its own window and partition" },
              ],
            },
            {
              label: "signature or bytes fail",
              steps: [
                { from: "svc-store", to: "shell-store", text: "plain reason, nothing installed", reply: true },
                { from: "shell-store", to: "person", text: "show the reason" },
              ],
            },
          ],
        },
        {
          note: "A developer's own bundle skips the catalogue signature and stays marked Developer; its uses still go through the permission broker. Camera, microphone and location are never granted at install.",
          over: ["svc-store", "store-signature", "shell-store"],
        },
      ],
    },
    "frame-api-call": {
      title: "A frame app calls the carlOS API with a permission ask",
      summary: "An installed app asks for a capability through the page's host API; the permission broker decides and, only when allowed, the backend's service runs the call.",
      steps: [
        { from: "frames", to: "shell-host-api", text: "window.carlos.request(method, args)", via: "rpc" },
        { from: "shell-host-api", to: "shell-permissions", text: "check API level, capability and grant" },
        {
          frame: "opt",
          label: "the permission has not been granted or refused yet",
          steps: [
            { from: "shell-permissions", to: "person", text: "prompt over the app: While using the app · Only this time · Don't allow" },
            { from: "person", to: "shell-permissions", text: "choice", reply: true },
          ],
        },
        {
          frame: "alt",
          branches: [
            {
              label: "allowed",
              steps: [
                { from: "shell-permissions", to: "shell-host-api", text: "allowed", reply: true },
                { from: "shell-permissions", to: "backend", text: "framePermission(origin, permission, granted)", via: "rpc" },
                { from: "shell-host-api", to: "backend", text: "call(method, args)", via: "rpc" },
                { from: "backend", to: "svc-photos", text: "dispatch with checked argument kinds" },
                { from: "svc-photos", to: "state-dir", text: "read photo rows or files" },
                { from: "state-dir", to: "svc-photos", text: "data", reply: true },
                { from: "svc-photos", to: "shell-host-api", text: "result", reply: true },
                { from: "shell-host-api", to: "frames", text: "result", reply: true },
              ],
            },
            {
              label: "refused",
              steps: [
                { from: "shell-permissions", to: "shell-host-api", text: "refused", reply: true },
                { from: "shell-host-api", to: "frames", text: "plain reason", reply: true },
              ],
            },
          ],
        },
        {
          note: "A permission carlOS does not offer, a component asking for an app capability, another origin inside a frame, or an app not declaring it in uses is refused before any prompt; Chromium still enforces its own check after an allowed ask.",
          over: ["shell-permissions", "backend"],
        },
      ],
    },
    "boot-session": {
      title: "Boot and session start",
      summary: "The login manager starts the session, which puts sway on the seat, starts the backend and lets it start Chromium and serve the page.",
      steps: [
        { from: "linux-greetd", to: "session", text: "start carlos-session (autologin, or carlOS chosen on the login screen)" },
        { from: "session", to: "linux-sway", text: "start sway on the seat", via: "Wayland" },
        { from: "session", to: "journal", text: "record this boot's start and count recent starts for safe mode" },
        { from: "session", to: "backend", text: "run carlos-shell with the person's paths" },
        { from: "backend", to: "native-helpers", text: "launch Chromium through chromium-launch with the DevTools pipe on its stdio" },
        { from: "backend", to: "chromium", text: "start Chromium and drive it", via: "CDP" },
        { from: "chromium", to: "shell", text: "install the page as an Isolated Web App and open it full screen" },
        { from: "shell", to: "backend", text: "connect the page's rpc channel", via: "rpc" },
        {
          note: "The third start within two minutes starts the backend with CARLOS_SAFE=1; the page then uses carlOS's own lock, home and keyboard and says why. An erase marker from Settings is removed before anything opens its folders.",
          over: ["session", "backend"],
        },
      ],
    },
    "incoming-sms": {
      title: "An incoming SMS",
      summary: "The modem's SMS signal enters the messages service, which writes the row and the page's live models follow the change.",
      steps: [
        { from: "linux-modemmanager", to: "svc-messages", text: "new SMS signal from the modem" },
        { from: "svc-messages", to: "state-dir", text: "append the message to its conversation rows" },
        { from: "svc-messages", to: "backend", text: "store change and message event for the page" },
        { from: "backend", to: "shell", text: "relay the store change and message event", via: "rpc" },
        { from: "shell", to: "shell-models", text: "update the worker store rows, and liveRows follow" },
        {
          note: "Messages is a broker over providers, SMS first; no frame reaches the backend directly, so the page receives the event over the same rpc channel as every service.",
          over: ["svc-messages", "shell"],
        },
      ],
    },
  },
});
