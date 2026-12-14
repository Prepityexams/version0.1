# AGENTS.md — Prepity

Rules for every coding agent (Codex, Claude Code) working in this repository. Read this first, then the spec you were given.

## What Prepity is

An AI-native certification prep app. Launch exam: **Microsoft AB-731 (AI Transformation Leader)**, then **AWS AIB-C01**, then other AI-leader and non-technical business exams. Sold to individuals first; web first, designed mobile-first, native apps later.

- Why and what: `docs/strategy.md`
- How and when: `docs/plan.md`
- Progress: `docs/status.md`
- Decisions log: `docs/decisions.md`
- Feature specs: `docs/specs/` — **build only what the spec you were given says**

## Stack

| Layer | Choice |
| --- | --- |
| Monorepo | pnpm + Turborepo |
| Web | Next.js (App Router), TypeScript (strict), Tailwind, shadcn/ui, on Vercel |
| API | Versioned route handlers under `/api/v1`, inputs validated with zod |
| Shared logic | `packages/core` (readiness, scoring, sessions, types) — no web-only code |
| Database | Supabase Postgres + row-level security; migrations in `supabase/migrations` via the Supabase CLI |
| Auth | Supabase Auth (email magic link, Google) |
| Content engine | Node CLI in `engine/` (Claude API generates, OpenAI API checks) |
| Payments | Stripe Checkout + webhooks → `entitlements` table |
| Email / analytics / errors | Resend / PostHog / Sentry |
| Mobile (Phase 2) | Expo in `apps/mobile`, reusing `packages/core` and `/api/v1` |

## Folder map

```
apps/web/          Next.js app (learner app + admin review screen)
apps/mobile/       Expo app (Phase 2, not yet)
packages/core/     Business logic shared by web and mobile
packages/db/       Generated Supabase types and query helpers
engine/            Content engine CLI and prompts
supabase/          Migrations, seed data, RLS policies
docs/              Strategy, plan, status, decisions, specs
```

## Commands

Fill these in when the monorepo is scaffolded (Week 1). Always run checks before opening a pull request.

```
pnpm install
pnpm dev          # run the web app
pnpm typecheck
pnpm lint
pnpm test         # Vitest
pnpm e2e          # Playwright at 390 px width
```

## Coding rules

1. Business logic lives in `packages/core` or `/api/v1`. Next.js server actions and components only call it.
2. Every API route validates input with zod and returns typed JSON. Version breaking changes (`/api/v2`).
3. Every table has row-level security on. Learners read and write only their own rows; only the admin role writes content tables.
4. Readiness and scoring maths must have unit tests in `packages/core`.
5. Never hard-code exam facts (question counts, pass marks, weights) in code; read them from the `exams`, `exam_versions` and `objectives` tables.
6. Small changes: one spec per branch, pull requests under about 400 changed lines.
7. Add or update tests with every change.

## Mobile-first rules

- Design for a 360 px wide screen first, then scale up.
- No hover-only controls; tap targets at least 44 px.
- Answers go through a retrying queue so a dropped connection loses nothing.
- Every session is resumable.
- Colours, type and spacing come from shared design tokens.

## Content rules

- Questions are original. Never use, request or accept "recalled" or "real" exam questions.
- Every correct answer and explanation cites a stored source chunk with its URL.
- Explanations summarise and link to vendor pages; never copy them at length.
- Use vendor and exam names only descriptively. Prepity is not affiliated with Microsoft, AWS or Google.

## Guardrails

- Work against the **dev** Supabase project only. Never use production keys, and never run migrations on production.
- Never commit `.env` files, keys or tokens.
- Don't add new services or paid dependencies without a spec that says so.
- If the spec is unclear, stop and list your questions instead of guessing.

## Review process

1. Codex builds the spec on a new branch, with tests.
2. Codex reviews its own pull request and fixes what it finds.
3. Claude Code gives the final review against the spec.
4. Changes to the schema, auth, payments or readiness maths always need Claude Code's review, checking:
   - Can a learner read or change another learner's rows?
   - Does every new table have row-level security on?
   - Can a payment, refund or failed webhook grant the wrong access?
   - Does the readiness maths still pass its tests?
5. The founder tests the Vercel preview on a phone and merges.

When a pull request finishes a checklist item, tick it in `docs/status.md`. When it changes a decision, add a dated line to `docs/decisions.md`.
