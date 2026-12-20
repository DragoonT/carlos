# Shell page

`system/shell/` is one Light app following Light's conventions: models hold the data, controllers hold state and behaviour without touching the page, and views draw with Light components and the theme. The same build runs on carlOS, in a browser tab on the demo backend and in the tests.

The page is a Light worker app. On carlOS the backend opens the model stores (JSON Lines files in its state folder) and serves them over the rpc channel through the CDP bridge; in a tab a demo worker keeps the data. `carlos-root` is the one view that binds the document: size class, zoom, theme, appearance, long-press menu and document events.

Shell apps and settings pages fill Light slots (`apps` and `settings-pages`). The host API gives each frame one session with methods checked by API level and capability, mirrored system values and relayed events. The permission broker answers every app capability and web permission by one rule, keeping grants on the installed app or the setting row and asking only while the app is in front and the screen is unlocked. The lock, home and keyboard are components in their own confined frames, with built-in fallbacks in the shell.
