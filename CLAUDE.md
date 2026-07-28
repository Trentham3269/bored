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
```

There is no lint or test tooling configured yet.

`NUXT_SESSION_PASSWORD` (32+ chars) must be set in `.env` for sessions to work — see `.env.example`. `server/database/app.db` (the local SQLite file) is gitignored; migrations under `server/database/migrations/` are committed and are the source of truth for schema history.

## Architecture

This is a Nuxt 4 app (uses the `app/` srcDir convention — pages, layouts, middleware, and composables live under `app/`, not the project root). UI is Vuetify (`vuetify-nuxt-module`), auth/sessions are `nuxt-auth-utils`, and the database is SQLite via `@libsql/client` + Drizzle ORM (chosen over `better-sqlite3` because it needs no native compilation).

### Three-tier access model

The app has three permission tiers, each enforced in two independent places:

1. **Public** (`/`, `/summary/**`) — no auth required, shows redacted "summary" data.
2. **Authenticated** (`/app/**`) — any logged-in user, shows full "record" detail.
3. **Admin** (`/admin/**`) — only `role: 'admin'` users, can create/update/delete records.

Summaries and records are **deliberately separate resources** (`server/api/summaries/**` vs `server/api/records/**`), not one endpoint that conditionally redacts fields — both read from the same `records` table (`server/database/schema.ts`) but each route selects a fixed, distinct shape. Don't collapse these into a single field-redacting endpoint.

Access is enforced twice, and the two layers are not redundant:
- **Route middleware** (`app/middleware/auth.ts`, `app/middleware/admin.ts`) is UX only — it redirects unauthenticated/unauthorized users client-side. It is not a security boundary and can be bypassed.
- **`server/utils/requireRole.ts`** is the actual security boundary. Every session- or admin-gated `server/api/**` handler calls `requireRole(event, 'user' | 'admin')` (or `requireUserSession` directly for user-tier). Role checks use an ordinal hierarchy (`{ user: 1, admin: 2 }`) since admin is a strict superset of user — don't introduce a permissions-matrix/ACL system unless a non-nested exception actually shows up.

There is no row-level/ownership access control anywhere in the app — authenticated data is not scoped per-user, so don't add owner checks unless that requirement changes.

### Rendering strategy (`nuxt.config.ts` routeRules)

Rendering is chosen per tier, not uniformly:
- `/` is prerendered; `/summary/**` is cached (`swr: 3600`) — safe because this data is public and non-personal.
- `/app/**` and `/admin/**` are `ssr: false` (client-rendered) **on purpose** — SSR-ing authenticated pages means forwarding session cookies through SSR and risking a CDN/cache leaking one user's rendered HTML to another. Logged-in users don't need the fast-first-paint benefit SSR gives anonymous visitors, so this sidesteps that whole problem. Don't turn SSR on for these routes without re-solving that.

### Server conventions

- `server/utils/*.ts` exports (`db`, `requireRole`) are auto-imported throughout `server/api/**` — don't re-import them manually.
- `server/database/schema.ts` (Drizzle table defs) is **not** auto-imported; import it explicitly using the `~~/server/...` alias (resolves to project root, works from any depth under `server/api/`).
- Auth: `server/api/login.post.ts` is the only custom auth endpoint — it verifies credentials against the `users` table and calls `setUserSession`. Logout is handled entirely by `nuxt-auth-utils`'s built-in session endpoint via `useUserSession().clear()` on the client — there is no `logout.post.ts`.
- The `User` session type (`id`, `email`, `role`) is augmented in `types/auth.d.ts` via `declare module '#auth-utils'`.
- `scripts/seed-admin.ts` runs standalone via `tsx`, outside the Nitro runtime — it can't use `nuxt-auth-utils`'s auto-imported `hashPassword` (which depends on Nitro's `#imports`/`useRuntimeConfig`), so it hashes passwords by calling `@adonisjs/hash`'s `Scrypt` driver directly with the same default options nuxt-auth-utils uses internally, to stay compatible with `server/api/login.post.ts`'s `verifyPassword`.

### Known cosmetic warning

`vuetify-nuxt-module` overrides Nuxt's built-in `useLayout` auto-import, which logs a `NUXT_B6002`/duplicate-import warning on every dev server start. This is a known upstream collision between the two, harmless, and not something introduced by app code — don't try to "fix" it.

### `app.vue`

Must render `<NuxtLayout><NuxtPage /></NuxtLayout>` (it doesn't by default in Nuxt's minimal template). Without this, every route silently fails to mount and `/` returns a 503 — this has happened before in this repo.
