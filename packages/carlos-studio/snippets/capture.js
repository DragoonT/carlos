/**
 * Capture snippets: instead of placing pre-built clips, they trigger
 * an interactive flow (e.g. screen recording) that produces a clip on the
 * timeline. Handled by the snippet browser via the `action` field.
 */

/**
 * The studio document surface a capture starts on. The admin phase wires
 * `openScreenRecorder` to the studio controller.
 * @typedef {{ openScreenRecorder: () => void }} CaptureHost
 */
/** @type {CaptureHost | null} */
let host = null;

/**
 * Give capture snippets the studio that records a screen.
 * @param {CaptureHost} next
 */
export const configureCapture = (next) => { host = next; };

/**
 * Give capture snippets a recorder only when the host has not given one, so a
 * host's own recorder (an app on carlOS's capture service) survives the
 * core's default. Studio's admin wiring calls this.
 * @param {CaptureHost} next
 */
export const configureCaptureDefault = (next) => { if (host === null) host = next; };

export const recordScreen = {
  id: "capture-screen",
  name: "Record screen",
  category: "capture",
  icon: "monitor-dot",
  description: "Capture a screen / window / tab. The recording lands on the timeline at the playhead.",
  action: () => {
    if (!host) throw new Error("recordScreen needs a host; call configureCapture first");
    host.openScreenRecorder();
  },
};

export default [recordScreen];
