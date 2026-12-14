# Instagram in Posts

Posts publishes to Instagram through an account provider. The phone is not
reachable from the internet, so carlOS uses only the worker mode: the person
deploys a small Cloudflare Worker of their own, and it holds everything Meta
requires to stay secret. Posts holds the worker's address and a per-device key.

- The worker keeps the Meta app secret, does the OAuth code exchange, stores the
  connected accounts' access tokens in a KV namespace, refreshes them, proxies
  Graph calls and hosts media in an R2 bucket for Instagram to fetch.
- The phone never holds Meta's secret or an Instagram token. It sends the device
  key with each account, graph and upload call; media reads are public URLs with
  unguessable keys, as Instagram must fetch them without credentials.
- Scheduling stays in Posts. A scheduled post's media is uploaded to the worker
  when it is scheduled, and the job holds only the public URLs.

## Meta app prerequisites

Once per Meta app, in the developer dashboard:

1. Create an app of type **Business**.
2. Add the **Instagram** product and open **API setup with Instagram login**.
   The **Instagram App ID** there is the one the worker asks for. The Meta App
   ID at the top of the dashboard is a different number.
3. Add each professional account you publish to as an **Instagram tester**, then
   accept the invite from the Instagram app.
4. Under **Business login settings**, fill **Deauthorize callback URL** and
   **Data deletion request URL** with the worker's URLs (the deploy script
   prints them).
5. Under **OAuth redirect URIs**, add the worker's
   `https://<worker>/oauth/callback`. Meta compares it exactly, so it must be the
   deployed worker's own address, never the phone's.

Standard Access (Development mode) is enough for tester accounts. Advanced
Access, App Review and Business Verification are needed to act for accounts you
do not own. Reading and sending direct messages also needs
`instagram_business_manage_messages`; enable it from the account's page in Posts.

## Deploy the worker

You need a Cloudflare account and `npx` (Node is already needed for the app).
From the repository root:

```bash
scripts/instagram-worker
```

The script:

1. copies the worker's sources into a temporary folder and writes a
   `wrangler.toml` beside them;
2. creates the R2 bucket (`carlos-instagram-media`) and the KV namespace
   (`carlos-instagram-accounts`) unless they already exist;
3. runs `npx wrangler deploy`;
4. asks for `INSTAGRAM_APP_ID` and `INSTAGRAM_APP_SECRET` with
   `wrangler secret put`, so they are typed into wrangler and never read from a
   file by the script;
5. generates a fresh per-device key, stores it as `INSTAGRAM_DEVICE_KEY` and
   prints it once;
6. prints the three callback URLs for Meta's dashboard.

Useful flags: `--worker-name`, `--bucket`, `--kv-name`, `--kv-id` (to reuse an
existing namespace), `--origins` (CORS origins, `*` by default), `--ttl`,
`--skip-create` and `--dry-run`. Nothing is deployed by `--dry-run`.

To deploy again later, run the same command; it reuses the bucket and namespace
and replaces the secrets, including the device key, so paste the new key into
Posts afterwards.

## Connect in Posts

1. Open Posts › Accounts.
2. Paste the worker URL and the device key the script printed, then **Save**.
3. Tap **Connect an account**. A window opens the worker's OAuth start; Meta
   redirects back to the worker, which connects the account. Close the window
   when it says the account is connected; Posts lists it beneath the form.
4. Link the Instagram account to a profile (the account page creates one if
   needed), then publish or schedule as usual.

The device key is kept in Posts' own app storage, under the app's origin. It is
**not** in carlOS's password store: apps cannot call the password store's fixed
secret ids today, so this is a known gap. The key can read and use the connected
Instagram accounts on that worker; treat the app's storage like the rest of the
phone's data, and generate a new key (redeploy) if it is lost or shared.

## What reaches the internet

- **The worker's calls to Meta**, with the app secret and the account token:
  `api.instagram.com` for the code exchange, `graph.instagram.com` for the
  token refresh and every read, publish, comment, message and insight.
- **The phone's calls to the worker**, carrying the device key and the media it
  uploads; the worker answers with account rows, Graph results and public media
  URLs.
- **Instagram fetching hosted media** from the worker's `/media/...` URLs, and
  **Meta's deauthorize and data deletion callbacks** to the worker.

No request goes from the phone to Meta. Deleting a post's connection from Posts
removes the account from the worker; Meta's deauthorize callback also removes
the account and purges its hosted media.
