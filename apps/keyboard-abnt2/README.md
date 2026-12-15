# Português (ABNT2)

A layout keyboard ([ARCHITECTURE.md](../../docs/ARCHITECTURE.md#the-keyboard), "The keyboard"): the Brazilian ABNT2 layout, with ç on the
home row and Portuguese's accents on a long press (á â ã à, é ê, í, ó ô õ, ú ü). It has no code:
`bundle/layout.json` is its layout, which carlOS's keyboard reads (through the backend, checked by
`system/shell/src/lib/keyboard-layout.js`) and draws in the shell's page, as fast as carlOS's own.
Its suggestions are carlOS's Portuguese and English.

Change the layout, raise `version` in `app.json`, and run `python3 apps/catalogue.py`, which
writes `bundle/files.json` for this folder (it has no build); carlOS ships it as a system package.
Choose it in Settings › Keyboard.
