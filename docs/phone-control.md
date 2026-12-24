# The computer controls the phone

A person's own computer, already paired for Carlos, can run commands on the phone from anywhere:
on the home network or over the internet, mobile data included. The phone opens every connection.
Nothing listens on the phone, the firewall is unchanged and no SSH server is needed.

## The rules

1. **Off by default.** Settings › AI › "Control from your computer": Off, At home, Anywhere.
   With a computer paired, Quick settings has a "Remote control" button that goes through the three
   (behind the lock it only turns control off); holding it opens the setting.
2. **Anywhere ends by itself** an hour after it is chosen. A stored end more than an hour away (the
   clock moved) counts as over.
3. **The person allows it on the phone.** The first request shows "<computer> wants to control this
   phone", only while the phone is unlocked. Allow lasts at most an hour, and never past the end of
   Anywhere. Don't allow fails what was asked and turns nothing on.
4. **It shows.** While it is allowed, the status bar has a sign and a notice says so, with Stop.
   Stop ends the running commands and turns control off.
5. **What ran is listed** in Settings while the page runs: the command, when, and its exit code.
   The journal records that a command ran and its code, never its text: it may hold a secret.
6. **A command runs at most once.** The host hands a job over once and never again, whatever the
   connection does. A job whose answer is lost is reported as lost, not repeated.
7. **A forgotten phone or computer loses it at once.** The host checks the phone is still paired on
   every request, not only when the session opened.

## The path

```
phone.ts (the computer's command) → AI host, /v1/control/* (loopback, bearer token)
        → a job waits in the host → the phone's shell takes it over /v2/control (sealed, Noise KK)
        → the backend runs it → its output goes back the same way
```

The phone uses two `PairedSession`s per computer, one that only listens and one that only reports,
each strictly one request at a time: a Noise counter cannot take answers out of order.

"At home" uses the pairing's home address alone. "Anywhere" uses the route chooser
(`system/shell/src/lib/host-routes.js`).

## `/v2/control`, sealed

Listen, answered at once when there is news, else after 20 seconds:

```
→ { "op": "listen", "mode": "home" | "anywhere", "until": ms, "allowed": boolean, "asked": boolean }
← { "ok": true, "wants": boolean, "reason": string, "jobs": Job[], "cancel": string[] }
Job = { "id": string, "command": string, "stdin": base64, "timeoutMs": number }
```

`until` is when Anywhere ends, 0 for At home. `wants` is true when a job waits and the phone has not
allowed it; it is news only while `asked` is false. `jobs` is empty unless `allowed`. `cancel` names
jobs already handed over that the computer gave up on.

Report:

```
→ { "op": "report", "batch": string, "events": Event[] }  ← { "ok": true, "unknown": string[] }
Event = { "id": string, "kind": "start" | "out" | "err" | "exit", "data": base64, "code": number,
          "reason": "" | "timeout" | "stopped" | "too-much" | "failed" }
→ { "op": "refuse" }    the person said no: every waiting job fails       ← { "ok": true }
→ { "op": "stop" }      control was turned off: every job fails           ← { "ok": true }
```

`batch` is a fresh id for each report, kept when the same one is sent again because its answer never
came: the host answers a batch it has already taken without taking it twice.

`unknown` names jobs the host no longer has; the phone stops those.

A phone is *listening* while a listen is held or ended less than 10 seconds ago. A job handed over
with no event for 60 seconds, while its phone is not listening, is lost; so is one that is past its
time by that much, listening or not.

## `/v1/control`, loopback with the host's token

```
GET  /v1/control        → { "phones": [{ "id", "name", "mode", "until", "allowed" }] }  (listening ones)
POST /v1/control/run    { "phone"?: id, "command", "stdin"?: base64, "timeoutMs"?, "reason"? }
  → NDJSON: { "type": "waiting" }, { "type": "asking" }, { "type": "start" },
            { "type": "out" | "err", "data": base64 }, { "type": "exit", "code", "reason" },
            { "type": "error", "message" }
```

The last line is always `exit` or `error`. The client hanging up cancels the job. With no `phone`,
the only listening one is used; none or several is an error that says so. A job nobody allowed, or
no phone took, in two minutes fails.

## `phone.ts`

`node system/ai/host/phone.ts <command>`: `status`, `run [--timeout S] [--reason TEXT] -- CMD…`,
`push LOCAL REMOTE`, `pull REMOTE LOCAL`. The exit code is the command's, 124 when
its time ran out, 130 when it was stopped on the phone, 1 when it wrote too much, and 255 when it
never ran or its answer was lost, with why on stderr. Files go in 512 KB pieces over `run`, into a temporary name
renamed at the end, and are checked by size and SHA-256.

With `--ssh HOST[,HOST]` or `CARLOS_PHONE_HOSTS`, it first tries those ssh aliases (USB or Wi-Fi on a
development image) and uses the first that answers in two seconds.

## Limits

One MB a request; a job's stdin 512 KB; its output 4 MB, then it is stopped with `too-much`; its
time 10 minutes at most, 60 seconds by default; four jobs at once.

Stop ends the running commands with everything they started. What a command left running on purpose
after it ended (`nohup … &`) goes on: control is a shell as the person, and Stop is not an undo.

## Later

Asking again before a command that deletes or changes the system; screenshots and the DevTools of
the shell; keeping the list of what ran.
