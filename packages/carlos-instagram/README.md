# @carlos/instagram

Instagram professional accounts for carlOS's Posts. The phone is not reachable
from the internet, so carlOS uses the worker mode only: the person's own
Cloudflare Worker holds the Meta app secret and the accounts' access tokens,
does the OAuth exchange, proxies Graph calls and hosts media on R2. Posts holds
only the worker's URL and a per-device key.

- **The client** (`client.js`, `publish.js`, `lib/`) is the Graph client and the
  publish pipeline, pure over fetch.
- **The worker** (`worker/`) is plain Cloudflare Workers code. Deploy it with
  [`scripts/instagram-worker`](../../scripts/instagram-worker/README.md).
- **The provider** (`provider.js`) is what Posts gives the host as
  `configureHost({ social: { providers: { instagram } } })`: accounts from the
  worker, publishing through it, scheduling in Posts' own queue, and the reads.

The per-device key is kept in Posts' own app storage, not carlOS's password
store: apps cannot call the password store's fixed secret ids today
(`docs/instagram.md`).

```bash
node --test test/*.test.*
tsc -p tsconfig.json
```
