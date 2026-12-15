# Spec: Monorepo foundation and CI

Status: ready
Checklist item: Week 1: Create the monorepo with `AGENTS.md`, `CLAUDE.md` and CI checks (part 1 of 2; part 2 is the Expo app shell)

## Goal
Give every later feature a place to live and an automatic safety net: a pnpm + Turborepo workspace, the first shared package, the first API route, and CI that type-checks, lints and tests every pull request.

## User story
As the founder, I want every pull request checked automatically, so that broken code shows a red mark before anyone reviews or merges it.

## Scope
- In:
  - Root workspace: `package.json` (with `packageManager` pinning pnpm and `engines` for Node 24), `pnpm-workspace.yaml` (`apps/*`, `packages/*`, `engine`), `turbo.json`, `.nvmrc` (24), `tsconfig.base.json` (strict, `noUncheckedIndexedAccess`), ESLint flat config with typescript-eslint, Prettier config, `.editorconfig`.
  - Root scripts: `typecheck`, `lint`, `test`, `format`, `format:check`, each running through Turborepo across all workspaces.
  - `packages/core`: TypeScript library with `src/contracts/health.ts` exporting a zod schema `HealthResponse` (`{ status: "ok"; service: string; version: string }`) and its type, plus `src/index.ts` re-exporting it. One Vitest test that accepts a valid object and rejects an invalid one.
  - `apps/api`: Hono app in `src/app.ts` with `GET /api/v1/health` returning a body that matches `HealthResponse` from `packages/core`. Export the app so it can later be deployed to Vercel, but don't add deploy config. A Vitest test calls the route with `app.request()` and checks the status and that the body parses with `HealthResponse`. A test that an unknown route under `/api/v1` returns 404 JSON.
  - `engine/`: add a minimal `package.json` so it is part of the workspace (no code yet). Keep `engine/AGENTS.md`.
  - `.github/workflows/ci.yml`: on `pull_request` and on `push` to `main`. Steps: checkout, set up pnpm, set up Node from `.nvmrc` with pnpm caching, `pnpm install --frozen-lockfile`, `pnpm format:check`, `pnpm typecheck`, `pnpm lint`, `pnpm test`. One job named `checks`.
  - Update `AGENTS.md` "Commands" with the real commands, and remove the "Fill these in" line. Note that `pnpm e2e` arrives with the Expo app.
  - Fill the exact installed versions in the `docs/tech.md` Versions table (Node.js, pnpm, Turborepo, TypeScript, zod, Vitest, Hono).
- Out (not in this spec):
  - The Expo app (`apps/app`), NativeWind, `packages/tokens`, `packages/ui`, `packages/api-client`, Playwright (part 2).
  - The Next.js site (`apps/site`) — week 5.
  - Supabase, environment variables, Vercel deploy config, Turborepo remote caching.
  - Any library not listed in `docs/tech.md`.

## Data
None. No database, no migrations, no environment variables.

## API
`GET /api/v1/health`
- 200: `{ "status": "ok", "service": "api", "version": "<package.json version>" }`
- Unknown paths under `/api/v1`: 404 with `{ "error": "not_found" }`.

## Screens
None.

## Acceptance tests
- [ ] On a clean clone, `pnpm install --frozen-lockfile` succeeds with Node 24.
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm format:check` all pass from the root.
- [ ] `packages/core` test: a valid health object parses; one with `status: "down"` is rejected.
- [ ] `apps/api` test: `GET /api/v1/health` returns 200 and a body that parses with `HealthResponse`; `GET /api/v1/nope` returns 404 with `{ "error": "not_found" }`.
- [ ] The pull request shows the `checks` job passing on GitHub Actions.
- [ ] Breaking a type on purpose makes `pnpm typecheck` fail locally (checked by Codex during self-review, not committed).
- [ ] No `.env` files, keys or tokens in the diff.
- [ ] Row-level security: not applicable (no data in this spec).

## Mobile note
The health contract lives in `packages/core`, so the Expo app and any future native build use the same type. Keep `packages/core` free of Node-only or web-only imports.

## Open questions
None. Hand-written changes should stay under about 400 lines; `pnpm-lock.yaml` doesn't count.
