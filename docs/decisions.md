# Decisions log

One dated line per decision, newest first. Change a decision by adding a new line, never by editing an old one.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-14 | Learner app is one Expo app (`apps/app`) for web, iOS and Android, replacing the planned Next.js web app plus a later Expo app | Mobile is where traction will come from; each screen is built once; native gestures and haptics |
| 2026-12-14 | Keep a small Next.js marketing site (`apps/site`) for landing and SEO pages | Search-indexed pages still work best in Next.js; fold into the app later if Expo static output catches up |
| 2026-12-14 | API moves to its own Hono app (`apps/api`) on Vercel | One API for app, site and engine, independent of either front end |
| 2026-12-14 | Own component kit (`packages/ui`) on NativeWind, with shared tokens (`packages/tokens`); no shadcn/ui | shadcn/ui is web-only; the kit must work on web and native |
| 2026-12-14 | Full stack and reasons recorded in `docs/tech.md` | One reference for agents before they add libraries |
| 2026-12-14 | Codex builds and does the first review; Claude Code does the final review of every pull request | ChatGPT plan gives Codex the most capacity; a second model family checks everything |
| 2026-12-14 | Web first, designed mobile-first; native iOS and Android apps follow in Phase 2 | Mobile drives traction, but web ships fastest |
| 2026-12-14 | No paid expert reviewers yet: founder approves every question, backed by AI checkers and learner reports | No review budget at launch |
| 2026-12-14 | Individuals pay first; the team console waits until Phase 3 | Simplest path to first revenue |
| 2026-12-14 | Start with AB-731, then AI-leader and other non-technical business exams | Leader-first strategy from the Dec 2026 market study |
| 2026-12-14 | Rebuild in a fresh repository rather than rework the old Prepity | The new data model (versions, objectives, citations, answer logs) is cheaper to build fresh |
| 2026-12-14 | Stack: Next.js on Vercel, Supabase, Stripe, one `/api/v1` for web and mobile (learner app later changed to Expo, see above) | Fast to build with AI agents; the native app reuses the same API |
