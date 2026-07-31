# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # dev server at http://localhost:3000 (or pass --port)
npm run build         # production build
npm run generate        # static generation
npm run preview          # preview a production build locally

npm run db:generate       # generate a Drizzle migration from server/database/schema.ts
npm run db:migrate         # apply pending migrations to the local SQLite db

npm run seed:admin -- <email> <password>   # create/promote a user to admin (or SEED_ADMIN_EMAIL/SEED_ADMIN_PASSWORD env vars)

python3 scripts/normalise_data.py   # (re-)import data/honour-board.csv into the db — run after db:migrate
```

There is no lint or test tooling configured yet.

`npm run db:generate` can require an interactive TTY: when drizzle-kit can't unambiguously tell a dropped+created table pair apart from a rename, it prompts (arrow-key select, not typed y/n). It will hang forever under a piped/non-interactive shell rather than fail fast — you'll see `Reading config file '...'` and then nothing. If that happens, it's waiting on the "is X renamed from Y?" prompt; run it from a real terminal.

`NUXT_SESSION_PASSWORD` (32+ chars) must be set in `.env` for sessions to work — see `.env.example`. `server/database/app.db` (the local SQLite file) is gitignored; migrations under `server/database/migrations/` are committed and are the source of truth for schema history.

## Architecture

This is a Nuxt 4 app (uses the `app/` srcDir convention — pages, layouts, middleware, and composables live under `app/`, not the project root). UI is Vuetify (`vuetify-nuxt-module`), auth/sessions are `nuxt-auth-utils`, and the database is SQLite via `@libsql/client` + Drizzle ORM (chosen over `better-sqlite3` because it needs no native compilation).

### Three-tier access model

The app has three permission tiers, each enforced in two independent places:

1. **Public** (`/`, `/honour-boards/[id]`, `/athletes/**`) — no auth required, browse *categories and names only*: honour boards, championships, athlete names. No actual result/achievement data.
2. **Authenticated** (`/app/**`) — any logged-in user, full drill-down: the actual events under a championship, results under an event, an athlete's full result history.
3. **Admin** (`/admin/**`) — only `role: 'admin'` users, full CRUD on all five entities.

The public tier genuinely *stops* at browsing categories/names — there's no redacted "detail" view for this domain, unlike a generic resource. `/honour-boards/[id]` is just a scoped view of the same category/name data already on `/` (championships under one board, for breadcrumb navigation) — it does not show events or results either. `/`, `/honour-boards/[id]`, and `/athletes` link straight into `/app/championships/[id]`, `/app/events/[id]`, `/app/athletes/[id]` even for anonymous users; clicking through as anonymous just triggers the existing `auth` middleware redirect to `/login?redirect=...`. There's no separate authenticated copy of the browse UI — don't add one.

`/api/athletes/index.get.ts` (public list) and `/api/athletes/[id].get.ts` (authenticated detail) sharing a path prefix is normal REST (list vs. member, different auth), **not** the field-redaction anti-pattern this doc warns against elsewhere — admin endpoints never reuse these authenticated-tier detail endpoints for edit-form prefill either (they carry large nested arrays an edit form doesn't need); every admin entity has its own standalone `[id].get.ts` for that.

Access is enforced twice, and the two layers are not redundant:
- **Route middleware** (`app/middleware/auth.ts`, `app/middleware/admin.ts`) is UX only — it redirects unauthenticated/unauthorized users client-side. It is not a security boundary and can be bypassed.
- **`server/utils/requireRole.ts`** is the actual security boundary. Every session- or admin-gated `server/api/**` handler calls `requireRole(event, 'user' | 'admin')` (or `requireUserSession` directly for user-tier). Role checks use an ordinal hierarchy (`{ user: 1, admin: 2 }`) since admin is a strict superset of user — don't introduce a permissions-matrix/ACL system unless a non-nested exception actually shows up.

There is no row-level/ownership access control anywhere in the app — authenticated data is not scoped per-user, so don't add owner checks unless that requirement changes.

**Public/authenticated browsing is currently narrowed to the Kings/Queens honour board only** — a deliberate, reversible UI-layer decision ("focus on Kings/Queens for now"), not a data or schema change. `data/honour-board.csv`, the database, the schema, and `server/api/admin/**` all still hold/serve all 4 boards unfiltered; only `app/pages/index.vue` (finds the Kings/Queens entry client-side instead of listing all boards), `server/api/athletes/index.get.ts` (joins through to `honour_boards` and filters by name), and `server/api/athletes/[id].get.ts` (post-fetch filters `results` to Kings/Queens only) are narrowed. `/honour-boards/[id]` and `/api/honour-boards` stay general-purpose and still work for any board if visited directly — nothing links to a non-Kings/Queens board anymore, but nothing blocks one either. If this needs to be reversed later, these are the three files to revert.

### Rendering strategy (`nuxt.config.ts` routeRules)

Rendering is chosen per tier, not uniformly:
- `/`, `/honour-boards/**`, and `/athletes/**` are cached (`swr: 3600`), not prerendered — this content is admin-editable (championships/honour boards/athletes can be created, renamed, deleted), so a hard prerender would go stale until the next full deploy and would require a populated DB at build time. `swr` avoids both.
- `/app/**` and `/admin/**` are `ssr: false` (client-rendered) **on purpose** — SSR-ing authenticated pages means forwarding session cookies through SSR and risking a CDN/cache leaking one user's rendered HTML to another. Logged-in users don't need the fast-first-paint benefit SSR gives anonymous visitors, so this sidesteps that whole problem. Don't turn SSR on for these routes without re-solving that.

### Data schema

The real content data is a lawn bowls "honour board" — historical competition
results per athlete — normalized into five tables in
`server/database/schema.ts`: `athletes` (name only — this is the sole
identifying field in the source data, so two different real people sharing an
exact name would incorrectly merge into one athlete; no such collision exists
currently but it's a real fragility, not a solved problem), `honourBoards` (4
rows, e.g. "Commonwealth Games", "Kings/Queens"), `championships` (28 rows,
FK'd to exactly one honour board each — confirmed no championship spans
boards), `events` (985 rows, one per distinct (championship, year), holding
`location`/`country` — confirmed 100% consistent within every such pair in the
source data), and `results` (997 rows, FK'd to event + athlete, holding
`type` — lowercased `'individual'|'pairs'` — and `place` as free text).

`place` is deliberately **not** a fixed enum: the vocabulary genuinely differs
by honour board (Gold/Silver/Bronze vs. just `1st` vs. `1st`/`2nd` depending on
the competition), not inconsistent data entry — don't try to unify it.
`decade` was deliberately dropped rather than carried over from the source CSV
— it's fully derivable from `year` and the source had a confirmed typo in it.

Source data lives at `data/honour-board.csv` (committed, so the import is
reproducible from a fresh clone) and is loaded via `scripts/normalise_data.py`
— Python stdlib only (`csv` + `sqlite3`, no pip installs), run standalone
*after* `npm run db:migrate` has created the schema (the script only inserts,
it doesn't create tables). It's an idempotent full-refresh: every run wipes
and reloads all five tables in one transaction, so re-running after editing
the CSV is always safe. Table/column names in its raw SQL are **not**
type-checked against `schema.ts` — there's no shared source of truth across
the Python and TypeScript sides, so keep them in sync by hand if the schema
changes.

**Reads use Drizzle's relational query API, not manual joins.** `schema.ts`
has `relations()` exports for all five tables specifically so
`db.query.<table>.findMany/findFirst({ with: {...} })` can return nested
shapes directly (e.g. an athlete with all their results, each with its event,
championship, and honour board — a 4-table chain). A manual `.leftJoin()`
chain for that returns a flat cross-product that has to be grouped by hand;
don't do that here, follow the `with` pattern already used throughout
`server/api/**`. Writes stay plain `db.insert/update/delete` — the relational
query API is read-only.

**Deletes on entities with children check for dependents first.**
SQLite/libSQL doesn't enforce foreign keys per-connection by default;
`server/utils/db.ts` explicitly runs `PRAGMA foreign_keys = ON` as
defense-in-depth, but every admin `[id].delete.ts` for athletes,
honour-boards, championships, and events *also* does an explicit
dependent-row check and returns `409 Conflict` with a clear message before
deleting — don't rely on the pragma alone, and don't skip the check when
adding a new entity with children later.

### Server conventions

- `server/utils/*.ts` exports (`db`, `requireRole`) are auto-imported throughout `server/api/**` — don't re-import them manually.
- `server/database/schema.ts` (Drizzle table defs) is **not** auto-imported; import it explicitly using the `~~/server/...` alias (resolves to project root, works from any depth under `server/api/`).
- Auth: `server/api/login.post.ts` is the only custom auth endpoint — it verifies credentials against the `users` table and calls `setUserSession`. Logout is handled entirely by `nuxt-auth-utils`'s built-in session endpoint via `useUserSession().clear()` on the client — there is no `logout.post.ts`.
- The `User` session type (`id`, `email`, `role`) is augmented in `types/auth.d.ts` via `declare module '#auth-utils'`.
- `scripts/seed-admin.ts` runs standalone via `tsx`, outside the Nitro runtime — it can't use `nuxt-auth-utils`'s auto-imported `hashPassword` (which depends on Nitro's `#imports`/`useRuntimeConfig`), so it hashes passwords by calling `@adonisjs/hash`'s `Scrypt` driver directly with the same default options nuxt-auth-utils uses internally, to stay compatible with `server/api/login.post.ts`'s `verifyPassword`.
- Admin CRUD (`server/api/admin/**`) is one standalone 5-file set per entity (`index.get`/`index.post`/`[id].get`/`[id].put`/`[id].delete`), all independently `requireRole(event, 'admin')` — not shared with the public/authenticated read endpoints. Follow this shape for any new admin-managed entity rather than reusing a public/authenticated GET for edit-form prefill.

### Known cosmetic warning

`vuetify-nuxt-module` overrides Nuxt's built-in `useLayout` auto-import, which logs a `NUXT_B6002`/duplicate-import warning on every dev server start. This is a known upstream collision between the two, harmless, and not something introduced by app code — don't try to "fix" it.

### `app.vue`

Must render `<NuxtLayout><NuxtPage /></NuxtLayout>` (it doesn't by default in Nuxt's minimal template). Without this, every route silently fails to mount and `/` returns a 503 — this has happened before in this repo.
