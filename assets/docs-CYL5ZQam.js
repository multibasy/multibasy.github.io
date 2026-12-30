var e=[{id:`start`,label:`Start`,items:[`overview`,`self-hosting`,`local-development`,`authentication`]},{id:`supabase`,label:`Supabase engine`,items:[`supabase-engine`]},{id:`pocketbase`,label:`PocketBase engine`,items:[`pocketbase-engine`]},{id:`backups`,label:`Backups and moving`,items:[`backups`,`move`]},{id:`agents`,label:`For agents`,items:[`agent-access`]},{id:`reference`,label:`Reference`,items:[`adding-an-engine`,`parity-gap`,`contributing`,`security`]}],t=[{slug:`overview`,group:`start`,title:`Overview`,description:`A self-hosted panel that makes Supabase and PocketBase projects on your own server.`,content:`![MultiBasy](/logo/multibasy-mark.svg)

# MultiBasy

A self-hosted panel that makes Supabase and PocketBase projects on your own server.

MultiBasy is made by [WebBoxes](https://webboxes.ai). MIT licence.

![The New project dialog with two kinds of project, Supabase and PocketBase](/docs/images/create-project.png)

Each project gets its own containers, database and address. Organizations, members, roles, backups and logs are the same for both kinds.

## Who it is for

People and teams who run several small and larger back ends and want them on one server they control. It suits one server. It does not spread across several.

## Install

On a fresh Linux server with ports 80 and 443 free:

\`\`\`bash
git clone https://github.com/multibasy/multibasy.git && sudo multibasy/install.sh
\`\`\`

The script installs Docker if it is missing, builds the panel from your clone, generates its secrets and prints the address. Open it and register: the first account is the administrator. Do that at once.

| Tested on | Ubuntu 24.04, 4 CPUs, 4 GB RAM |
|---|---|
| Install time | about 4 minutes, plus under a minute if Docker is missing |
| Memory with one project of each kind | 1.5 GB |
| Disk with one project of each kind | 14 GB including the system |

Without a domain the panel is at \`https://panel.<server address>.sslip.io\`. For your own domain and other settings see [self-hosting](/docs/self-hosting).

## What works

| | Supabase | PocketBase |
|---|---|---|
| Create, open its admin, delete | yes (Studio) | yes (PocketBase admin) |
| Backup and restore | yes | yes |
| Daily backups | yes | yes |
| Pause and resume | yes | yes |
| Sleeps when idle, wakes on a request | no | yes |
| Custom domain | built, not proven here | built, not proven |
| Engine upgrade from the panel | no | no |
| Encrypted copy of backups off the server (restic: sftp, S3, B2) | built, off by default, not proven with a real provider | built, off by default, not proven |

Not proven by us: certificates on a public address with this installer (our test machine had a private one), ARM and other Linux distributions. Upgrading was tried once, from the first version of the installer, with data in a project of each kind, which all survived. Upgrading from supabase-multitenant 1.1.0 or older is not proven.

Where Supabase differs from the hosted product is listed feature by feature in [the parity list](/docs/parity-gap).

## How it is built

See the drawing under [How it works](https://multibasy.github.io/#how-it-works).

The panel creates and removes containers through the Docker socket, so whoever controls the panel controls the server. The wake proxy, which faces visitors, does not hold that socket.

## Read more

- [Screenshots](https://github.com/multibasy/multibasy/blob/main/docs/screenshots.md)
- [PocketBase projects](/docs/pocketbase-engine)
- [Supabase projects](/docs/supabase-engine)
- [Self-hosting](/docs/self-hosting)
- [Local development](/docs/local-development)
- [Add another engine](/docs/adding-an-engine)
- [Contributing](/docs/contributing) and [security](/docs/security)

## Thanks

MultiBasy runs [Supabase](https://github.com/supabase/supabase) (Apache-2.0) and [PocketBase](https://github.com/pocketbase/pocketbase) (MIT). Details are in [third party notices](https://github.com/multibasy/multibasy/blob/main/THIRD_PARTY_NOTICES.md). It is an independent project, not affiliated with or endorsed by Supabase or PocketBase.

The code and its history began as [supabase-multitenant](https://github.com/supabase-multitenant/supabase-multitenant).

## Licence

[MIT](https://github.com/multibasy/multibasy/blob/main/LICENSE). MultiBasy is made by [WebBoxes](https://webboxes.ai).
`,rawPath:`/docs/raw/overview.md`},{slug:`self-hosting`,group:`start`,title:`Self-hosting`,description:`Install MultiBasy on your own Linux server with one script.`,content:"# Self-hosting\n\nInstall MultiBasy on your own Linux server with one script.\n\n## What you need\n\nA Linux server with ports 80 and 443 free and reachable. We tested Ubuntu 24.04 with 4 CPUs and 4 GB RAM. Plan 20 GB of free disk or more.\n\n## Install\n\n```bash\ngit clone https://github.com/multibasy/multibasy.git\nsudo multibasy/install.sh\n```\n\n## Settings\n\nGive them before the command on the first run, for example `sudo PANEL_DOMAIN=panel.example.com PROJECT_DOMAIN=example.com multibasy/install.sh`. They are kept in `/data/install.env`; a value you add or change there goes in single quotes.\n\n| Setting | Meaning |\n|---|---|\n| `PROJECT_DOMAIN` | projects get `<name>.<domain>`. Point `*.<domain>` at the server. Default `<server address>.sslip.io` |\n| `PANEL_DOMAIN` | the panel's name. Default `panel.<project domain>` |\n| `ACME_EMAIL` | for certificate notices |\n| `SERVER_ADDRESS` | if the script picks the wrong address |\n| `INTERNAL_ADDRESS` | an unused private address for project gateways, if `10.0.2.1` is taken |\n| `BACKUP_VAULT_REPOSITORY` | a restic repository for the encrypted vault, with `BACKUP_VAULT_KEY` and `AWS_*` or `B2_*` as it needs |\n| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` (and the `AUTH_GITHUB_` pair) | optional sign-in buttons, see [authentication](/docs/authentication). May be added to `/data/install.env` later |\n| `PLATFORM_SMTP_HOST`, `_PORT`, `_USER`, `_PASS`, `_FROM`, `_SENDER_NAME` | the panel's mail. All but the sender name are needed before people can register by email. In `/data/install.env` write the value in single quotes |\n| `PRIVACY_URL` | the address of your privacy page. When set, pages show a small \"Privacy\" link, sign-in and register included |\n| `SUPABASE=no` | only PocketBase projects, no 500 MB download |\n\n`sslip.io` is a public DNS service that answers with the address written in the name. Use your own domain for anything that matters.\n\nThe panel is served over HTTPS only. On a server without a public address no certificate can be issued and your browser will warn.\n\n## What gets installed\n\nContainers for the panel, its database, Traefik and the shared gateway. Everything they keep is under `/data`. The panel has the Docker socket, so treat its administrator account like root on the server.\n\n## Back up\n\nBy default every copy stays on the server, so copy `/data`, including `/data/install.env`, to another machine. The panel can instead keep its encrypted vault elsewhere (`BACKUP_VAULT_REPOSITORY`); we have tried that only against a test S3 server. See [backups](/docs/backups).\n\n## Upgrade\n\n```bash\ncd multibasy && git pull && sudo ./install.sh\n```\n\nIf you installed a release (`git clone --branch v0.1.0 ...`), `git pull` does not work, because a release is not a branch. Go to the newer release instead:\n\n```bash\ncd multibasy && git fetch --tags && git checkout v0.1.1 && sudo ./install.sh\n```\n\nWe tried this once, from the first version of the installer to the current one, with data in a project of each kind. The data survived and both answered. Take a backup first all the same.\n\n## Remove\n\nFirst delete every project in the panel, which removes its containers and data. Then:\n\n```bash\nsudo docker rm -f multibasy-pb-proxy multibasy-pb-controller smbt-shared-gateway\nsudo docker compose -f /data/docker-compose.yml --env-file /data/install.env down\nsudo docker network rm multibasy-internal multibasy-pb-front multibasy-pb-ctl\nsudo rm -rf /data\n```\n\nThe last command deletes the panel's database and every backup on the server.\n\n## Coolify\n\nSee [the Coolify notes](https://github.com/multibasy/multibasy/blob/main/deploy/coolify/README.md).\n",rawPath:`/docs/raw/self-hosting.md`},{slug:`local-development`,group:`start`,title:`Local development`,description:`Run the panel on your own computer, with PocketBase projects that answer on .localhost addresses.`,content:`# Local development

Run the panel on your own computer, with PocketBase projects that answer on \`.localhost\` addresses.

You need Docker, Node.js 22 and git. Run these from the repository folder.

\`\`\`bash
docker run -d --name multibasy-dev-db -e POSTGRES_PASSWORD=dev -p 127.0.0.1:55432:5432 postgres:16-alpine

export DATABASE_URL=postgresql://postgres:dev@127.0.0.1:55432/postgres
export AUTH_URL=http://localhost:3000
export NEXTAUTH_SECRET=$(openssl rand -hex 32)
export AUTH_TRUST_HOST=true

npm ci
npx prisma generate
npx prisma db push
npm run dev
\`\`\`

Open \`http://localhost:3000\` and register: the first account is the administrator.

## Sample data

1. Create an organization.
2. In it, create a project of the kind PocketBase. The first one takes longer, while its image is built.
3. Keep the admin address and password it shows, open the admin page and add a collection with a few records.

The project answers at \`http://<name>.localhost:11150\`, with its admin page at \`/_/\`.

## Settings for a second panel on one computer

Two panels on one Docker host must not share the PocketBase containers. Give the second one its own:

\`\`\`bash
export POCKETBASE_PREFIX=my-pocketbase
export POCKETBASE_PROXY_BIND=127.0.0.1:11250
\`\`\`

Supabase projects need the shared gateway and are best tried on a server installed with \`install.sh\`.

## Tests

\`\`\`bash
npm test
node --test 'engines/pocketbase/test/*.test.mjs'
DATABASE_URL=<a throwaway database> POCKETBASE_INTEGRATION=1 npx vitest run tests/pocketbase-engine
\`\`\`

Remove the database when you are done: \`docker rm -f multibasy-dev-db\`.
`,rawPath:`/docs/raw/local-development.md`},{slug:`authentication`,group:`start`,title:`Authentication`,description:`Three ways in: email + password, Google, and GitHub. The last two are optional and appear on the sign-in screen only when they are configured.`,content:`# Authentication

Three ways in: **email + password**, **Google**, and **GitHub**. The last two are
optional and appear on the sign-in screen only when they are configured.

## Who may register

The panel owner chooses it under **System administration → Who may register**:

| Setting | A stranger who signs up |
|---|---|
| Invited only (default) | is refused |
| Anyone, after approval | gets an account that waits until the owner approves it |
| Anyone | gets an account and an organization, with a project limit (default 2) |

A stranger's address has to be proven first: Google has to report it verified, or, for email and
password, the link the panel mails has to be opened and the same password given there. Email
registration for strangers is therefore offered only when the panel can send mail
(\`PLATFORM_SMTP_*\`). When a provider proves the address of an account somebody else typed in, that
account's password, links and tokens are removed. A waiting or declined account has no access to
pages, API or Studio. An invitation from somebody who registered themselves does not lift the limit
or the wait.

GitHub does not report verification, so a stranger cannot register with it yet.

### Testing it

\`tests/signin-walk.mjs\` runs every case against a panel with an empty database, with
\`tests/signin-stand-in.mjs\` in place of Google and the mail server. Start the panel with
\`AUTH_GOOGLE_ISSUER=http://127.0.0.1:3112\`, \`AUTH_GOOGLE_ID=stand-in-client\` and any \`AUTH_GOOGLE_SECRET\`,
\`PLATFORM_SMTP_HOST=127.0.0.1\`, \`PLATFORM_SMTP_PORT=3113\`, any \`PLATFORM_SMTP_USER\` and \`_PASS\`, \`PLATFORM_SMTP_FROM=panel@example.com\` and \`DOCKER_HOST=tcp://127.0.0.1:1\`
(so it cannot touch containers), then run the script with \`PANEL\` and \`PSQL\` set, as its first
lines show. Never set \`AUTH_GOOGLE_ISSUER\` on a real panel.

## While it is "invited only"

Registration is closed after the first (bootstrapping) account. New people arrive
by invitation:

- **Email + password** - someone can only register if a live invitation exists for
  their exact address (\`POST /api/auth/register\`, which needs the token of the invitation link as \`invite\`).
- **OAuth** - a Google or GitHub sign-in is **refused unless the address already
  has an account here or holds a live invitation** (\`src/lib/oauth.ts\`, enforced in
  the \`signIn\` callback).

This gate is not optional decoration. Without it, a bare OAuth provider would turn
an invite-only panel into a public one: Auth.js and its Prisma adapter create an
account for anyone who completes the provider's flow.

### Why the gate also checks verification

The providers are configured with email-matching account linking enabled, so that
an existing user can sign in with Google or GitHub instead of a password. That is
only safe if the provider vouches for the address - otherwise someone could
register an unverified address equal to a real user's and attach their OAuth
identity to that account.

| Provider | Reports \`email_verified\`? | How the gate decides |
|---|---|---|
| Google | Yes | \`true\` required. An explicit \`false\` is always refused. |
| GitHub | No | Falls back to our own record: the address must exist here *and* be verified in the panel, or carry a live invitation. |

"Not reported" is never treated as "verified".

## Enabling Google

1. **Google Cloud Console** → *APIs & Services* → *OAuth consent screen*. Fill it in
   and publish it (an app in "Testing" only accepts listed test users).
2. *Credentials* → **Create credentials** → *OAuth client ID* → *Web application*.
3. **Authorised redirect URI** - this must match exactly:

   \`\`\`
   https://<your-panel-domain>/api/auth/callback/google
   \`\`\`

4. Copy the client ID and secret into the panel's environment and restart:

   \`\`\`bash
   AUTH_GOOGLE_ID="....apps.googleusercontent.com"
   AUTH_GOOGLE_SECRET="GOCSPX-..."
   \`\`\`

That is the whole setup. The "Continue with Google" button appears as soon as both
values are present, and disappears if either is removed.

## Enabling GitHub

Same shape. GitHub → *Settings* → *Developer settings* → *OAuth Apps* →
*New OAuth App*, with the callback URL:

\`\`\`
https://<your-panel-domain>/api/auth/callback/github
\`\`\`

\`\`\`bash
AUTH_GITHUB_ID="..."
AUTH_GITHUB_SECRET="..."
\`\`\`

## Refusals are explained, not silent

A refused OAuth sign-in redirects back to the sign-in screen with a reason, taken
from a fixed set of codes (\`no_email\`, \`email_unverified\`, \`invite_only\`,
\`provider_unverified\`) that map to sentences in the login page. The server never
sends free text.

## Password reset

\`/auth/forgot-password\` issues a single-use, one-hour token; only its sha256 hash is
stored, and redeeming one invalidates every other outstanding token for that
account. The request endpoint answers with one neutral sentence whatever happens, so
it cannot be used to discover which addresses exist.

**While no mail transport is configured** the API returns the link instead of
emailing it, and the screen labels it "shown once". That trades away enumeration
resistance - a link coming back reveals the address exists. Setting \`PLATFORM_SMTP_HOST\`, \`_PORT\`,
\`_USER\`, \`_PASS\` and \`_FROM\` flips the response to \`delivery: "email"\` and stops returning
links, with no other change.

## Known limitation

Sessions are JWTs, so a password reset does **not** sign other devices out. Closing
that needs a session version on the user, tracked in issue #76. The reset screen
says so plainly rather than implying otherwise.
`,rawPath:`/docs/raw/authentication.md`},{slug:`supabase-engine`,group:`supabase`,title:`Supabase projects`,description:`A Supabase project is its own set of containers, with Postgres, sign-in, a data API and Studio.`,content:`# Supabase projects

A Supabase project is its own set of containers, with Postgres, sign-in, a data API and Studio.

## Create

In an organization choose New project, then Supabase, then a name. Leave the database password empty to have one generated. The project page shows progress while it starts. The first one downloads the container images and takes a few minutes.

## Use

The project page shows the API address and keys, and opens Studio. Studio is served on its own address and is closed to people who are not signed in.

The API, sign-in, storage and realtime are reached through one shared gateway. Realtime, storage and functions containers are added when a project needs them.

## Backup and restore

The Backups page takes a database copy, lists copies and restores one. Point-in-time recovery and the encrypted vault are described in [backups](/docs/backups).

## What differs from the hosted product

See the [parity list](/docs/parity-gap): every feature is marked as working, partly working, missing or not checked.
`,rawPath:`/docs/raw/supabase-engine.md`},{slug:`pocketbase-engine`,group:`pocketbase`,title:`PocketBase projects`,description:`A PocketBase project is one small container with its own data, made in seconds and asleep when nobody uses it.`,content:`# PocketBase projects

A PocketBase project is one small container with its own data, made in seconds and asleep when nobody uses it.

## Create

In an organization choose New project, then PocketBase, then a name. The panel shows the admin page, your email as the first administrator and a password. The password is shown once.

The project gets \`<name>.<your project domain>\`. The first project on a server takes about 20 seconds while the image is built, later ones a few seconds.

## Admin page

The project page has an Open admin page button. It is PocketBase's own admin at \`/_/\`, where you manage collections, records, files, sign-in methods and mail. PocketBase documents these in its [own documentation](https://pocketbase.io/docs/).

## Sleep and wake

A project with no requests for its idle time is stopped and uses no memory. The next request starts it and waits until it answers: under half a second in our tests. An open realtime connection keeps a project awake.

## Idle time

In Project settings choose after 1 minute, 15 minutes, 1 hour, 4 hours or never. The default is 1 hour.

## Backup and restore

A copy is taken every day, and you can take one at any time with Back up now. Taking a copy pauses the project for a few seconds. The Backups page offers Download, Restore and Delete. A restore first copies the current data, and puts it back if the restored data does not start.

Copies stay on the same server. Download the ones you cannot lose. Deleting a project keeps its backup files on the server.

## Upgrade

One PocketBase version is offered, now 0.44.0, pinned with its checksum in \`engines/pocketbase/versions.json\`. The panel has no upgrade button yet. The engine can upgrade with a copy first and go back if the new version does not start, which our tests run against an older release.

## Custom domain

Set it in Project settings after pointing the name at your server. The generated address keeps working. **Not proven:** we have not run a custom domain from end to end.

## Limits

Each project may use 256 MB of memory, half a CPU and 128 processes. There is no disk limit. Hooks and migration files cannot yet be uploaded from the panel.

## What runs where

| Part | Job | Access |
|---|---|---|
| Project container | PocketBase for one project | its own data volume and network, no access to other projects |
| Wake proxy | receives requests, starts and stops projects | published on one internal address, no Docker access |
| Controller | starts and stops project containers | holds the Docker socket, reachable only by the proxy |
| Panel | creates, backs up and deletes projects | holds the Docker socket |

The proxy and controller keep waking projects while the panel is down, and after a server reboot. More detail: [the engine's own notes](https://github.com/multibasy/multibasy/blob/main/engines/pocketbase/README.md).
`,rawPath:`/docs/raw/pocketbase-engine.md`},{slug:`backups`,group:`backups`,title:`Project backups, restore and retention`,description:`Self-hosting means owning the durability story. These are the primitives that make a self-hosted stack safe to put real data in - and that the cloud → self-hosted migration...`,content:`# Project backups, restore and retention

Self-hosting means owning the durability story. These are the primitives that make a
self-hosted stack safe to put real data in - and that the cloud → self-hosted migration
rides on.

## What is backed up

| Kind | Mechanism | Artifact |
| --- | --- | --- |
| \`database\` | \`pg_dump -Fc\` streamed out of the project's \`<slug>-db\` container | \`<slug>_database_<stamp>.dump\` |
| \`storage\` | \`tar czf\` of the project's storage volume | \`<slug>_storage_<stamp>.tar.gz\` |

Artifacts live in \`<DATA_PATH>/backups/<slug>/\` - deliberately **outside** \`projects/\`, so a
backup survives its project being deleted or re-provisioned. That is also what lets a dump be
restored into a *new* project.

Every artifact records its size and a sha256 in the panel database (\`project_backups\`).

### Dump scope

By default a dump holds the \`public\`, \`auth\` and \`storage\` schemas (\`src/lib/backup.ts\`). A restore
replays \`public\`, and only the data of users and identities (\`auth\`) and of buckets and objects
(\`storage\`): the project's own init scripts create those tables. Other schemas are opt-in through the
\`schemas\` option.

## Retention

Default policy: **keep the 7 most recent backups per kind**.

\`\`\`ts
DEFAULT_RETENTION = { keep: 7 }            // optionally add maxAgeDays
\`\`\`

Two rules, either of which prunes: the oldest beyond \`keep\` are removed, and (if
\`maxAgeDays\` is set) nothing older than that survives. Retention is applied immediately after
every backup, so a schedule cannot grow without bound.

## Taking a backup

\`\`\`bash
# the caller must be able to access the project (owner, or org owner/member)
curl -b cookies.txt -X POST \\
  https://<panel>/api/projects/<projectId>/backups \\
  -H 'Content-Type: application/json' \\
  -d '{"kind":"database"}'
\`\`\`

\`kind\` is \`database\` or \`storage\`. Responses include the file name, size and sha256, plus how
many old backups retention pruned.

Other endpoints:

| Method + path | Purpose |
| --- | --- |
| \`GET /api/projects/<id>/backups\` | list backups + total footprint |
| \`GET /api/projects/<id>/backups/<backupId>\` | one backup |
| \`DELETE /api/projects/<id>/backups/<backupId>\` | remove artifact + record |
| \`POST /api/projects/<id>/backups/<backupId>/restore\` | restore (see below) |
| \`POST /api/system/backups/run\` | back up **all** active projects (cron entry point) |

## Restoring

\`\`\`bash
# restore into a DIFFERENT (fresh) project - the migration path
curl -b cookies.txt -X POST \\
  https://<panel>/api/projects/<sourceProjectId>/backups/<backupId>/restore \\
  -H 'Content-Type: application/json' \\
  -d '{"targetProjectId":"<freshProjectId>"}'
\`\`\`

Guards (a rejected guard is a \`409\`, not a server error):

- the backup must be \`completed\`;
- the target project must be \`active\`;
- restoring over a target that already has tables in \`public\` requires \`"overwrite": true\`;
- a \`storage\` archive cannot be restored as a database.

Pass \`"targetProjectId"\` omitted to restore a project **into itself** (disaster recovery);
that needs \`overwrite\` once the project has data.

## Scheduling

\`POST /api/system/backups/run\` backs up every \`active\` project and applies retention. It
accepts either an authenticated panel session or a shared token for unattended callers:

\`\`\`bash
# on the host, e.g. /etc/cron.d/supabase-multitenant-backups
0 3 * * *  curl -fsS -X POST -H "x-backup-token: $BACKUP_CRON_TOKEN" \\
             https://<panel>/api/system/backups/run \\
             -H 'Content-Type: application/json' -d '{"includeStorage":true}'
\`\`\`

Set \`BACKUP_CRON_TOKEN\` in the panel's environment. Both the token and \`includeStorage\` are
opt-in - with neither set the endpoint requires a session and backs up databases only.

Failures are isolated per project: one broken project cannot stop the others, and the
response lists the outcome for each (\`207\` when any failed).

## Restore drill - executed 2026-09-10

Per the ticket, the restore was not assumed but **executed once end to end**, against a
running deployment.

| Step | Result |
| --- | --- |
| Seed the source database | \`drill_items\`, 250 rows, index, jsonb payload - fingerprint \`edf23aa1a1f55c1229550fa3f644e26c\` |
| Back up via the API | \`playgroundsb1-1788963289601_database_20260910T144247Z.dump\`, 6 037 bytes, sha256 recorded |
| Provision a **fresh** project | \`drill-restore-164259-1789051379623\` - 11 containers, all healthy, all slug-namespaced |
| Confirm the target is empty | \`public\` tables: **0** |
| Restore via the API | HTTP 200, \`tables now: 1\`, \`restoreCount\` incremented, \`lastRestoredAt\` stamped |
| Verify the data | target fingerprint \`edf23aa1a1f55c1229550fa3f644e26c\` - **identical**; 250 rows |
| Verify schema objects | \`drill_items_label_idx\` present |
| Verify sequence state | next insert returned id **251** (not 1) - sequence values survived the restore |

The same run proved two projects can run side by side, which is the precondition for the
migration dry run (#99).

Storage was verified separately: an object placed in the source volume
(\`drill-bucket/probe.txt\` → \`hello-from-drill\`) came back out of the archive
\`playgroundsb1-…_storage_…tar.gz\` byte-identical.

## The platform vault

The per-project dumps above are for undoing a mistake inside a project. They hold the \`public\`,
\`auth\` and \`storage\` schemas and no grants. To rebuild after losing the machine, use the vault
(\`src/lib/vault.ts\`): one encrypted [restic](https://restic.net) repository, a snapshot every
\`BACKUP_INTERVAL_HOURS\`, keeping 14 daily and 8 weekly. It holds, for every project, a physical
database copy (\`pg_basebackup\`) and the database's own keys, the project directory with its secrets
and stored files (with extended attributes), and the panel's database and secrets.

| Setting | Meaning |
| --- | --- |
| \`BACKUP_VAULT_REPOSITORY\` | any restic repository; default \`/data/backup-vault\` |
| \`BACKUP_VAULT_KEY\` | the key; generated into \`/data/shared/backup-vault.key\` when empty |
| \`AWS_*\`, \`B2_*\` | credentials for an S3 or Backblaze repository |

**Keep a copy of the key somewhere else.** It is not inside the vault.

Run one now: \`POST /api/system/backups/run\` with \`{"vault": true}\` (panel owner).

### Rebuilding

    restic -r <repository> restore latest --tag platform --target /restore
    scripts/vault-restore-project.sh /restore <slug> /data/projects/<slug>

The panel: create the database named in \`vault-staging/panel/panel.env\`, then
\`pg_restore --no-owner\` \`vault-staging/panel/panel.dump\` into it and start the panel with those
secrets.

### Changes the vault makes inside a running database

To take a physical copy it adds one line to \`/etc/postgresql/pg_hba.conf\` (local socket only) and
reloads the configuration; no restart. Undo, per project:

    docker exec <slug>-db sed -i '/^local replication supabase_admin trust$/d' /etc/postgresql/pg_hba.conf
    docker exec <slug>-db psql -U supabase_admin -d postgres -c 'select pg_reload_conf'

The next snapshot adds it again, so set \`BACKUP_SCHEDULER_DISABLED=1\` first to make the undo stick.
The line is also gone after the container is recreated.

### Point-in-time recovery

Off until switched on per project:
\`POST /api/system/backups/run\` with \`{"pitr": "<slug>", "enabled": true}\` (panel owner). A
\`<slug>-walreceiver\` container streams the write-ahead log out of the running database; it is
shipped to the vault every \`BACKUP_CHECK_MINUTES\` (default 15), which is how much can be lost with
the machine. Needs one vault snapshot taken after it was switched on.

It adds a loopback-only replication rule, the slot \`smbt_wal\` and a 2 GB cap on the log the slot may
hold back. \`{"enabled": false}\` removes all of them and the container.

To restore to a moment, restore the platform snapshot **and** the newest log snapshot, then run the
script with \`RECOVER_TO\`:

    restic -r <repository> restore latest --tag platform --target /restore
    restic -r <repository> restore latest --tag wal --target /restore
    RECOVER_TO='2026-01-31 14:05:00+00' scripts/vault-restore-project.sh /restore <slug> <new dir>

### Drills of point-in-time recovery and a remote repository, 2026-12-28

A new project had it switched on, a row written, the time noted, the row deleted and another
written. The copy built from the vault at that time held the first row only. Switching it off left
no rule, slot or container.

Against a throwaway S3-compatible server: snapshot copy and a direct backup, \`restic check
--read-data\` clean, and the restored platform snapshot identical file for file to the local one.

### Rebuilding the whole platform on a new machine

Needs Docker with compose, GNU tar, restic, a checkout of this repository, the repository address
and the vault key:

    restic -r <repository> restore latest --tag platform --target /restore
    sudo scripts/vault-restore-platform.sh /restore

It brings up each project's database and core services, the panel with its data and secrets, and
the shared gateway, on the machine's own Docker. Then sign in to the panel, call
\`POST /api/gateway/sync\`, and deploy each project to start its optional services. Public host names,
TLS and DNS are the reverse proxy's job and are not part of it.

### Restore drill, 2026-12-28

A copy of a scratch project was built from the vault alone and run next to the original.

| Check | Result |
| --- | --- |
| Sign in with an existing password | token issued |
| Open a stored file | same bytes, \`text/csv\` |
| A custom schema, a revoked grant, a publication | all as in the original |
| Users, roles, tables, grants, pgsodium key | identical counts and key |
| Panel database into an empty Postgres | users, organizations, projects, settings counts identical; the only errors were grants to the panel's database role, which the empty server lacked |

## Not covered yet

- **Off-host copy.** The repository is a setting; it has been tried against a test S3 server, not with a real provider.
- **Point-in-time recovery after a database restart** is handled by code but not yet exercised.
- **A whole-platform rebuild on a second machine** has a script, which has not been run on a second machine.
- **Alerts** for a failed or missing backup are a script you schedule yourself (\`scripts/alerts/alert-check.py\`), not part of the panel.
`,rawPath:`/docs/raw/backups.md`},{slug:`move`,group:`backups`,title:`Moving an application to this platform, and back`,description:`scripts/move/move.py moves one application's database and files between two Supabase-shaped projects, for example from a hosted project to one here. Run it with --help for the...`,content:`# Moving an application to this platform, and back

\`scripts/move/move.py\` moves one application's database and files between two Supabase-shaped projects,
for example from a hosted project to one here. Run it with \`--help\` for the config format.

| Step | Command |
|---|---|
| Look before touching anything | \`preflight\` |
| Stop writes on the old side | \`freeze\` |
| Copy | \`copy\` |
| Compare rows and files | \`verify\` |
| Way back | \`freeze --reverse\`, \`copy --reverse\`, \`verify --reverse\`, \`unfreeze\` |

\`copy\` replaces what is on the receiving side. It carries: your schemas, row rules, functions, grants,
triggers and policies on the sign-in and storage tables, users with password hashes, identities and
sessions, files, realtime publications and vault secrets.

Not carried, set up by hand: sign-in providers and their secrets, SMTP and email templates, redirect
addresses, edge functions, scheduled jobs.

Things an application has to handle:

- The new project has new API keys, and a new address unless you keep a hostname of your own.
- supabase-js names the stored session after the first label of the host. Before the switch, pin it to
  **today's** name, \`sb-<first label of the old host>-auth-token\` (\`storageKey\`, and \`cookieOptions.name\`
  for server clients). A new name of your own signs everyone out just the same.
- Access tokens already issued are refused until refreshed.
- Set \`"rewrite_urls": true\` if your tables hold full file addresses.

## Rehearse first

\`scripts/move/rehearse.py\` fills a throwaway project with invented data (\`seed\`) and then uses either
side the way an application would (\`check\`): old passwords and sessions, row rules, revoked tables,
files, triggers, vault, stored addresses. Never point it at real data.

A rehearsal with a **copy of real data** (only with the data owner's yes) goes into a project that cannot
send mail or call out: SMTP emptied (new projects get the platform's), no auth hooks, no edge functions,
no \`pg_net\`, no sign-in providers.
`,rawPath:`/docs/raw/move.md`},{slug:`agent-access`,group:`agents`,title:`Programmatic access: API tokens`,description:`A person uses the panel in a browser. An agent or a script has no browser, so it needs a credential of its own - that is what an API token is. A token acts as the platform,...`,content:'# Programmatic access: API tokens\n\nA person uses the panel in a browser. An agent or a script has no browser, so it needs a credential\nof its own - that is what an API token is. A token acts **as the platform**, with the rights of the\naccount that minted it, without carrying a password or a cookie.\n\n## Creating one\n\nSign in to the panel (or send an existing `admin` token) and:\n\n```bash\ncurl -sS -X POST https://<panel-host>/api/tokens \\\n  -H \'Content-Type: application/json\' \\\n  -H "Authorization: Bearer <your-token>" \\\n  -d \'{"name":"coding-agent","scope":"admin"}\'\n```\n\nThe response contains `token` **once**. It is not stored in readable form anywhere - a lost token is\nreplaced, not recovered. Then use it on every call:\n\n```bash\ncurl -sS https://<panel-host>/api/tokens -H "Authorization: Bearer smbt_..."\n```\n\n## Scopes\n\n`read` < `write` < `admin`. `admin` is required for anything that reaches into a project\'s data\n(SQL, user creation, credentials). A weaker token is refused with 403, not silently downgraded.\n\nA token is **not** a frozen permission: the minting account\'s `users.role` is re-read on every\nrequest, so demoting an account immediately disables the tokens it minted.\n\n## Endpoints\n\n| Purpose | Call |\n| --- | --- |\n| List your tokens (no secrets) | `GET /api/tokens` |\n| Create a token | `POST /api/tokens` `{"name":"…","scope":"admin","expiresInDays":30}` |\n| Revoke a token | `DELETE /api/tokens/<id>` |\n| Everything a client needs for a project | `GET /api/projects/<slug>/credentials` |\n| Run SQL as the platform | `POST /api/projects/<slug>/sql` `{"sql":"select 1","format":"unaligned"}` |\n| Create an end user in a project\'s Auth | `POST /api/projects/<slug>/auth/users` `{"email":"…","password":"…"}` |\n| Organizations (create, list, delete) | `POST`/`GET /api/platform/organizations`, `DELETE /api/platform/organizations/<id>` |\n| Projects (create, list, get, delete) | `POST`/`GET /api/platform/projects`, `GET`/`DELETE /api/platform/projects/<id>` |\n| Deploy a project | `POST /api/platform/projects/<id>/deploy` |\n| Backups (create, list) | `POST`/`GET /api/platform/projects/<id>/backups` `{"kind":"database"}` |\n\n`<slug>` and `<id>` are interchangeable everywhere: the path segment is looked up as a slug first,\nthen as an id. `format: "unaligned"` returns one value per line (`psql -tA`) - use it in scripts, so\nyou never have to parse a human-readable table (and never mistake its header row for the value).\n\n## Verifying the platform after a change\n\n```bash\nexport PANEL_URL=https://panel.example.com PLATFORM_TOKEN_FILE=/path/to/your/token-file\npython3 scripts/e2e-platform.py            # add --keep to leave the project for inspection\n```\n\nThat is the whole lifecycle with nothing but a superadmin token: create an organization, create a\nproject inside it, deploy, create a table and write rows through SQL, read and write through the\nREST API with the anon and service_role keys, create an end user and sign that user in for a real\naccess token, take a database backup, then delete the project and the organization - asserting every\nstep, and cleaning up after itself if one fails. Run it after every deploy; it is the\ndifference between "the tests pass" and "the platform works".\n\n`GET /credentials` returns the API URL with `anon`/`service_role` keys, the Studio URL, and the\ndatabase connection facts, so nothing has to be copied out of a container by hand. The database\naddress is the **in-network** one (`db:<port>`); the port is not published on the host, and the SQL\nendpoint means most work does not need it:\n\n```bash\ndocker run --rm --network <slug>_default postgres:16-alpine psql "postgresql://postgres:…@db:13120/supabase_multitenant"\n```\n\nEvery SQL statement and user creation is written to the audit log with the project and the account\nbehind it, and whether a session or a token was used. An unreviewable path to arbitrary SQL is not a feature.\n\n## Tokens in the panel\n\nSystem administrators create, list and revoke tokens under Account, Access tokens. A new token is shown once.\n',rawPath:`/docs/raw/agent-access.md`},{slug:`adding-an-engine`,group:`reference`,title:`Adding an engine`,description:`An engine is one kind of project; the panel talks to every kind through one interface.`,content:"# Adding an engine\n\nAn engine is one kind of project; the panel talks to every kind through one interface.\n\nThe interface is `Engine` in [`src/lib/engines/types.ts`](https://github.com/multibasy/multibasy/blob/main/src/lib/engines/types.ts). PocketBase, in [`src/lib/engines/pocketbase`](https://github.com/multibasy/multibasy/tree/main/src/lib/engines/pocketbase), is the smaller of the two to read.\n\n## Steps\n\n1. Add the id to `ENGINE_IDS` in `types.ts`.\n2. Write the engine in `src/lib/engines/<id>/` and register it in `src/lib/engines/index.ts`.\n3. Keep `available: false` until a person can create, open and delete a project in a browser.\n\n## What the engine must do\n\n| Member | Promise |\n|---|---|\n| `versions` | the versions offered for new projects |\n| `create` | make a running project, or leave nothing behind and throw |\n| `start`, `stop` | resume and pause it |\n| `delete` | remove its containers, data, routes and row |\n| `status` | running, starting, sleeping, paused, stopped or failed |\n| `upgrade` | copy first, return to the old version if the new one is not healthy |\n| `backup`, `restore` | make and put back a copy recorded as a `ProjectBackup` |\n| `logs`, `usage` | recent log lines; CPU, memory and disk |\n| `adminUrl`, `connection` | where its own admin is and what a client needs |\n| `domainChanged`, `settingsChanged` | apply a custom domain or a changed idle time |\n\n`capabilities` says what a project of this kind can do, such as `sql` or `sleep`. Pages ask for a capability and never test the engine's name.\n\nThe caller has already checked permission and holds the project lock. Throw errors with a message a person can act on.\n\n## Isolation\n\nGive each project its own network and volume, limits on memory, CPU and processes, and no access to the Docker socket.\n",rawPath:`/docs/raw/adding-an-engine.md`},{slug:`parity-gap`,group:`reference`,title:`Parity with Supabase Cloud - feature list`,description:`Cloud features as documented at <https://supabase.com/docs> on 2026-12-29, against this deployment.`,content:`# Parity with Supabase Cloud - feature list

Cloud features as documented at <https://supabase.com/docs> on 2026-12-29, against this deployment.

**Works** = run against the deployed panel on 2026-12-29 on a throwaway project unless a date or spec says
otherwise. **Partly** = some of it works. **Missing** = not there. **Not checked** = believed present,
not run, so it does not count yet.

A gap is closed only when the panel does it and the result is observable from a browser. Today's run was
through APIs and containers; the browser walk is a separate step.

## Auth

New projects run gotrue 2.200.0, on which the sign-in settings were proven; older projects keep 2.196.0.

| Feature | State | What was run or seen |
|---|---|---|
| Email + password, admin create user | Works | sign-in 200 |
| Magic link, email OTP | Works | link generated and its code verified (no mail sent) |
| SMTP per project | Works | own server from Configure. New projects use the platform's mail only as Cloud's built-in mail ([source](https://supabase.com/docs/guides/auth/auth-smtp)): to members of the organization, 2 an hour, both lifted by an own server (test VM, 2026-12-29). Projects set up earlier are as they were |
| Email templates and subjects | Works | all six sign-in mails seen arriving in the test VM 2026-12-29, in Configure and by API. Bodies are served by a small server inside the project, so mail does not depend on the panel |
| Social providers in the panel | Works | every provider the auth service knows, with callback URL and copy button; walked in a browser 2026-12-29. No real provider round trip (needs the app owner's own provider apps) |
| Sign in with Claude | Works | a custom OIDC preset, as Cloud's own guide does it; reaches Anthropic's sign-in page. No round trip without the owner's Claude OAuth app |
| Custom OAuth / OIDC providers | Works | add, edit, turn off and on, remove; Claude preset; sign-in proven against a throwaway OIDC server, same user after an edit |
| Redirect URL allow list | Works | URL configuration card; listed address accepted, foreign one falls back to the site URL |
| Anonymous sign-in | Works | switch in Configure → Sign-in settings; anonymous sign-up 200 in the test VM |
| Phone sign-in, SMS providers | Partly | five providers settable; sign-in and number change proven with test numbers. No SMS was ever sent through a real provider |
| MFA: TOTP | Works | factor enrolled |
| MFA: phone | Works | enrol, challenge and verify to a two-factor session in the test VM; the code was captured by the send-SMS hook. Real SMS delivery not proven |
| Passkeys (experimental on Cloud) | Missing | \`passkey_disabled\`; upstream has a self-hosted setup |
| SAML SSO | Missing | \`saml_enabled: false\`; upstream has a self-hosted setup |
| Supabase as an OAuth 2.1 server | Missing | \`feature_disabled\`; upstream has a self-hosted setup |
| Web3 sign-in | Missing | \`web3_provider_disabled\` |
| Third-party auth (Clerk, Firebase, Auth0, Cognito, WorkOS) | Missing | no settings; empty key set |
| Auth hooks | Partly | all six run as database functions in the test VM (the MFA one ends the session when it rejects). HTTPS hooks not run |
| Password rules, session lifetimes, stop sign-ups | Works | weak and short passwords refused, a 60 s session expired, sign-up refused (test VM). The leaked-password check was not run: it asks an outside service |
| Rate limits | Works | new projects are born with Cloud's defaults on ([source](https://supabase.com/docs/guides/auth/rate-limits)); older projects have none until switched on. Proven on the live route 2026-12-29: outside addresses counted apart from a refused one, forged address headers no help. Everything calling from the server itself or its LAN shares one address, unless the app names its visitor: \`Sb-Forwarded-For\`, a switch per project, off by default as on Cloud, honoured only with the secret key ([source](https://supabase.com/docs/guides/auth/rate-limits/ip-forwarding)); two visitors counted apart, other keys ignored (live, 2026-12-29) |
| CAPTCHA | Partly | hCaptcha and Turnstile settable; a call without a token is refused. No real token tried: needs a provider account |
| Security notification mails | Works | all seven switchable with own text; each seen arriving in the test VM |

## API keys and data API

| Feature | State | What was run or seen |
|---|---|---|
| REST API | Works | read through the gateway |
| \`anon\` / \`service_role\` keys, rotation | Partly | keys work; rotation route exists, not run today |
| \`sb_publishable_…\` / \`sb_secret_…\` keys (Cloud deprecates the old ones early 2027) | Works | new projects start with them; existing ones turn them on in Configure; replace, remove, create. One of each per project (Cloud allows several). Proven in the test VM 2026-12-29; no live project switched yet |
| JWT signing keys (asymmetric, JWKS) | Partly | ES256, published at the JWKS URL; sessions from before stay valid. Turn on for an existing live project: proven in the VM only |
| Rotate the signing key without signing everyone out (standby, rotate, revoke) | Missing | real apps use it on Cloud; with step 8 |
| Several secret keys per project | Missing | one of each kind today; with step 8 |
| GraphQL | Partly | endpoint answers; \`pg_graphql\` must be enabled per project; no query run after enabling |

## Database

| Feature | State | What was run or seen |
|---|---|---|
| Table editor, SQL editor, roles, row rules (Studio) | Not checked | Studio is served per project; browser walk pending |
| Advisors (security, performance) | Not checked | Studio |
| Extensions | Works | 24 of Cloud's common ones install; \`plv8\`, \`timescaledb\` are not in the Postgres 17 image |
| Cron (\`pg_cron\`) | Works | new projects; older ones turn it on in Configure (database restarts). Job created and run from Studio in the test VM 2026-12-29. No live project switched |
| Queues (\`pgmq\`) | Partly | create and send work in SQL; exposing them over the API not run |
| Database webhooks | Works | delivery seen on a new project 2026-12-29. Projects created earlier queue calls and never send them until scheduled jobs are turned on for them |
| Vault | Works | secret created as \`postgres\` |
| Migrations with the official CLI | Works | \`supabase db push\` and \`migration list --db-url\`, CLI 3.8.0, from this host |
| Pooler, session and transaction mode | Partly | TLS, on this host only (owner's limit); named prepared statements fail in transaction mode |
| Direct connection from outside | Missing | no public port (owner's decision), #164 |
| Postgres settings, network restrictions, SSL enforcement | Missing | #157 |

## Storage

| Feature | State | What was run or seen |
|---|---|---|
| Buckets, upload, public and signed URLs, row rules | Works | upload and signed URL 200; rules proven in spec 014 |
| Image transformations | Works | resized PNG returned |
| Resumable upload (TUS) | Partly | upload created (201); not completed |
| S3 protocol | Missing | no S3 access keys configured |
| Object versioning, lifecycle rules | Not checked | |
| Vector and analytics buckets (alpha on Cloud) | Missing | |
| CDN | Not possible | one server, no edge network; a third-party CDN in front would be an outside account |

## Realtime

| Feature | State | What was run or seen |
|---|---|---|
| Database changes, broadcast, presence | Works | all three received by supabase-js |
| Private channels (authorization), limits settings | Not checked | |

## Edge Functions

| Feature | State | What was run or seen |
|---|---|---|
| Invoke | **Partly** | the default function of a new project answers 401: it wants the new keys, which are empty |
| Deploy and edit in the panel, secrets | Not checked | page exists |
| Logs | Works | panel logs, per service (issue #151) |
| Deploy with the official CLI | Missing | needs the Management API |
| Schedules | Works | \`pg_cron\` + \`pg_net\` calling a function, set up with SQL or Studio → Cron |
| Regional invocation | Not possible | one region |

## Platform

| Feature | State | What was run or seen |
|---|---|---|
| Organizations, members, roles, custom roles | Works | in the panel; role matrix in tests |
| Access tokens | Works | platform API used for this run |
| Backups: daily, now, download, restore, import | Works | issue #127 acceptance run |
| Point-in-time recovery | Works | from the Backups page: restore in place to a moment, both back and forward again; the replaced data directory is kept. Stored files are not restored, as on Cloud (test VM, 2026-12-30) |
| Copy of backups outside the host | Postponed | owner, 2026-12-29 |
| Pause and resume | Partly | works; a paused host does not say it is paused, #126 |
| Logs explorer | Partly | panel page with service, severity, search; no Studio explorer, no log drains |
| Usage and reports | Partly | panel usage page; no history graphs, no metrics endpoint |
| Compute size per project | Missing | fixed caps at creation; upgrade route changes them, no page |
| Version upgrade | Partly | route with automatic rollback, no page |
| Custom domains | Not checked | page exists; needs a real domain |
| Audit log | Partly | recorded, shown in the panel and served by API, #159 |
| Panel sign-in: MFA, SAML | Missing | password, Google, GitHub |
| Management API (\`api.supabase.com\` compatible) | Missing | our \`/api/platform\` has its own shape |
| MCP server | Partly | Studio's \`/api/mcp\` lists tools inside the project network; no way in from outside |
| Branching | Missing | #158 |
| Read replicas | Missing | on one server a replica shares the same disk and CPUs: no protection, little speed |
| Billing, plans, multiple regions | Out of scope | self-hosted, one host |

## Order of work

1. OAuth: every provider settable, redirect URL list, callback shown, custom OIDC proven end to end.
2. New API keys and JWT signing keys (also repairs the default function).
3. \`pg_cron\`, then function schedules.
4. Auth settings: anonymous, phone and SMS, templates, hooks, rate limits, sessions, passwords, CAPTCHA.
5. Panel pages: point-in-time restore, compute size per project, usage against caps, log search gaps.
6. Database settings; webhooks, queues and GraphQL proven or fixed.
7. Storage S3 keys, resumable upload completed.
8. Passkeys, OAuth server, SAML, third-party auth, signing key rotation without sign-out, several secret keys.
9. CLI and MCP: the part of the Management API they need.
10. Branching.

## Moving from a hosted project

\`scripts/move/move.py\` moves database, users, sessions and files, see [move.md](/docs/move). Proven with invented data only. Still open there: no export
bundle with a manifest (#90), sign-in providers and the JWT secret are not carried (#92), a signed URL on
a moved file not run (#93), edge functions not carried (#94), no row event on a moved table (#96).
`,rawPath:`/docs/raw/parity-gap.md`},{slug:`contributing`,group:`reference`,title:`Contributing`,description:`Small, focused changes with a test are welcome.`,content:`# Contributing

Small, focused changes with a test are welcome.

1. Open an issue first for anything large.
2. Set up a panel with [local development](/docs/local-development).
3. Before a pull request run \`npm run lint\`, \`npx tsc --noEmit\`, \`npm test\` and \`node --test 'engines/pocketbase/test/*.test.mjs'\`.
4. Say in the pull request what you ran and what you did not.

Some internal names still carry the project's earlier name, such as container and database names. Running installations depend on them, so do not rename them in passing.

Contributions are under the [MIT licence](https://github.com/multibasy/multibasy/blob/main/LICENSE).
`,rawPath:`/docs/raw/contributing.md`},{slug:`security`,group:`reference`,title:`Security`,description:`Please report a vulnerability privately, not in a public issue.`,content:`# Security

Please report a vulnerability privately, not in a public issue.

On the repository page open Security, then Report a vulnerability. This uses GitHub's private reporting.

Say what you found, how to repeat it and what it lets someone do. Please do not test against installations that are not yours.

The panel holds the Docker socket, so a flaw that gives access to it gives access to the server.
`,rawPath:`/docs/raw/security.md`}],n=e,r=t,i=new Map(r.map(e=>[e.slug,e])),a=n[0]?.items[0]??`overview`;function o(e){return n.find(t=>t.id===e)?.label??e}function s(){let e=[];for(let t of n)for(let n of t.items){let r=i.get(n);r&&e.push({slug:n,title:r.title,group:r.group,groupLabel:t.label})}return e}export{s as a,i,n,o,r,a as t};