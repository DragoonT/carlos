/**
 * Studio asks through `dialogs`; this draws the open confirm or prompt in
 * carlOS's sheet (`lc-modal`, `lc-button`) at the end of the page. Subscribing
 * to `activeDialog` at module level keeps it independent of a re-render, and a
 * prompt reads what was typed when it is accepted.
 */
import { activeDialog, dialogs } from "@carlos/studio/host/index.js";

/** @returns {HTMLElement} */
const host = () => {
  let element = document.getElementById("video-dialogs");
  if (element === null) {
    element = document.createElement("div");
    element.id = "video-dialogs";
    document.body.append(element);
  }
  return element;
};

const draw = () => {
  const dialog = activeDialog.value;
  const element = host();
  if (dialog === null) {
    element.replaceChildren();
    return;
  }
  const isConfirm = dialog.kind === "confirm";
  element.innerHTML = `
    <lc-modal variant="sheet" size="sm">
      <h2 slot="header" class="video-dialog-title">${isConfirm ? "Confirm" : "Enter a value"}</h2>
      <p class="video-dialog-text"></p>
      ${isConfirm ? "" : '<input class="video-dialog-input" type="text" />'}
      <div slot="footer" class="video-dialog-actions">
        <lc-button class="video-dialog-cancel">Cancel</lc-button>
        <lc-button class="video-dialog-confirm" variant="${isConfirm && dialog.danger ? "danger" : "primary"}">${isConfirm ? dialog.confirmLabel : "OK"}</lc-button>
      </div>
    </lc-modal>`;
  const text = /** @type {HTMLElement | null} */ (element.querySelector(".video-dialog-text"));
  if (text !== null) text.textContent = dialog.text;
  const input = /** @type {HTMLInputElement | null} */ (element.querySelector(".video-dialog-input"));
  if (input !== null && dialog.kind === "prompt") {
    input.value = dialog.value;
    input.placeholder = dialog.placeholder;
  }

  const modal = /** @type {{ open?: boolean } | null} */ (element.querySelector("lc-modal"));
  if (modal !== null) modal.open = true;

  const accept = () => {
    if (isConfirm) dialogs.settle(true);
    else dialogs.settle(input === null ? dialog.value : input.value);
  };
  const cancel = () => dialogs.settle(isConfirm ? false : null);
  element.querySelector(".video-dialog-cancel")?.addEventListener("click", cancel);
  element.querySelector(".video-dialog-confirm")?.addEventListener("click", accept);
  element.querySelector("lc-modal")?.addEventListener("modal-close", cancel);
  if (input !== null) input.addEventListener("keydown", (event) => { if (event.key === "Enter") accept(); });
  input?.focus();
};

let installed = false;

/** Draw the open dialog now and on every change. Answers once. */
export const installDialogs = () => {
  if (installed) return;
  installed = true;
  activeDialog.subscribe(draw);
  draw();
};
