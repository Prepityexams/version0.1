# AGENTS.md — Prepity

Rules for every coding agent (Codex, Claude Code) working in this repository. Read this first, then the spec you were given.

## What Prepity is

An AI-native certification prep app. Launch exam: **Microsoft AB-731 (AI Transformation Leader)**, then **AWS AIB-C01**, then other AI-leader and non-technical business exams. Sold to individuals first. One Expo app serves the web at launch and iOS and Android later, designed mobile-first.

- Why and what: `docs/strategy.md`
- How and when: `docs/plan.md`
- Tech choices, and why: `docs/tech.md` — **never add a library or service that isn't listed there; ask instead**
- Progress: `docs/status.md`
- Decisions log: `docs/decisions.md`
- Feature specs: `docs/specs/` — **build only what the spec you were given says**

## Stack

Full detail, reasons and rejected options: `docs/tech.md`.

| Layer | Choice |
| --- | --- |
| Monorepo | pnpm + Turborepo, TypeScript (strict) everywhere |
| Learner app | Expo + Expo Router in `apps/app`: web (static export on Vercel) now, iOS and Android later, same code |
| Styling and components | NativeWind, tokens in `packages/tokens`, own kit in `packages/ui`. **No shadcn/ui** (web-only) |
| Animation and feel | Reanimated, Gesture Handler, expo-haptics |
| Data fetching | TanStack Query + typed client in `packages/api-client`; Zustand only for UI state |
| Marketing site | Next.js (App Router) + Tailwind in `apps/site`, static pages only |
| API | Hono + zod in `apps/api`, on Vercel, under `/api/v1`; contracts in `packages/core/contracts` |
| Shared logic | `packages/core` (readiness, scoring, sessions, answer queue, contracts) — no platform-specific code |
| Database | Supabase Postgres + row-level security; migrations in `supabase/migrations` via the Supabase CLI |
| Auth | Supabase Auth (email magic link, Google; Apple before iOS release); expo-secure-store for tokens on native |
| Content engine | Node CLI in `engine/` (Claude API generates, OpenAI API checks) |
| AI streaming | Vercel AI SDK, from `apps/api` |
| Payments | Stripe Checkout + webhooks → `entitlements`; RevenueCat for app stores in Phase 2 |
| Email / push / analytics / errors | Resend / expo-notifications / PostHog / Sentry |
| Tests | Vitest for `packages/*` and `apps/api`; Playwright at 390 px on the app's web build and the site |

## Folder map

```
apps/app/          Expo app: learner app + admin review screen (web, iOS, Android)
apps/site/         Next.js marketing site (landing and SEO pages)
apps/api/          Hono API under /api/v1
packages/core/     Business logic and zod contracts shared by every app
packages/api-client/  Typed client for /api/v1
packages/tokens/   Design tokens (colours, type, spacing, radius, motion)
packages/ui/       Component kit on NativeWind
packages/db/       Generated Supabase types and query helpers
engine/            Content engine CLI and prompts
supabase/          Migrations, seed data, RLS policies
docs/              Strategy, plan, tech, status, decisions, specs
```

## Commands

Always run checks before opening a pull request.

```
pnpm install --frozen-lockfile
pnpm format
pnpm format:check
pnpm typecheck
pnpm lint
pnpm test         # Vitest
pnpm dev          # Expo app in a browser
pnpm build        # Expo web export
pnpm e2e          # Playwright against the web export
```

## Coding rules

1. Business logic lives in `packages/core` or `/api/v1`. Screens, components and the marketing site only call it; the app never talks to Supabase tables directly except for sign-in.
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
- Colours, type and spacing come from shared design tokens; dark mode from day one.
- Answer feedback appears in under 100 ms; skeletons, not spinners; AI text streams.
- Test text selection, keyboard use and screen-reader labels on the web build.
- Use React Native primitives (`View`, `Text`, `Pressable`), never raw HTML elements, in `apps/app` and `packages/ui`.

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
