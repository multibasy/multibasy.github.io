![MultiBasy](/logo/multibasy-mark.svg)

# MultiBasy

A self-hosted panel that makes Supabase and PocketBase projects on your own server.

MultiBasy is made by [WebBoxes](https://webboxes.ai). MIT licence.

![The New project dialog with two kinds of project, Supabase and PocketBase](/docs/images/create-project.png)

Each project gets its own containers, database and address. Organizations, members, roles, backups and logs are the same for both kinds.

## Who it is for

People and teams who run several small and larger back ends and want them on one server they control. It suits one server. It does not spread across several.

## Install

On a fresh Linux server with ports 80 and 443 free:

```bash
git clone https://github.com/multibasy/multibasy.git && sudo multibasy/install.sh
```

The script installs Docker if it is missing, builds the panel from your clone, generates its secrets and prints the address. Open it and register: the first account is the administrator. Do that at once.

| Tested on | Ubuntu 24.04, 4 CPUs, 4 GB RAM |
|---|---|
| Install time | about 4 minutes, plus under a minute if Docker is missing |
| Memory with one project of each kind | 1.5 GB |
| Disk with one project of each kind | 14 GB including the system |

Without a domain the panel is at `https://panel.<server address>.sslip.io`. For your own domain and other settings see [self-hosting](/docs/self-hosting).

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

