# Decisions log

One dated line per decision, newest first. Change a decision by adding a new line, never by editing an old one.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-15 | App name "Prepity", app ID `com.prepity.app`; the store name is checked before the Phase 2 release | Built from prepity.com; another app may already use the name "Prepity" in the stores |
| 2026-12-15 | Repository is public; CI runs on GitHub Actions with ESLint, Prettier, Vitest and TypeScript checks | Free CI minutes; no secrets are ever committed |
| 2026-12-15 | The monorepo is built in two pull requests (foundation + CI, then the Expo app); the Next.js site waits until week 5 | Keeps each pull request reviewable and under about 400 lines |
| 2026-12-14 | Domain stays registered at Hostinger; its DNS is pointed at Vercel when the new site is live (week 5) | No need to move the registration |
| 2026-12-14 | Nothing carried over from the old Prepity (no UI, prompts, email list or CSM bank); old repository archived read-only | Founder's audit found nothing worth keeping; AIB-C01 becomes the engine's second-exam test |
| 2026-12-14 | Own component kit in `packages/ui` on NativeWind; no shadcn/ui | shadcn/ui is web-only and can't render in React Native |
| 2026-12-14 | One Expo app (`apps/app`) for web, iOS and Android; Next.js only for the marketing site (`apps/site`); Hono API in `apps/api`. Full stack in `docs/tech.md` | Build every screen once; mobile drives traction. Replaces the Next.js web app + later Expo app decision below |
| 2026-12-14 | Codex builds and does the first review; Claude Code does the final review of every pull request | ChatGPT plan gives Codex the most capacity; a second model family checks everything |
| 2026-12-14 | Web first, designed mobile-first; native iOS and Android apps follow in Phase 2 | Mobile drives traction, but web ships fastest |
| 2026-12-14 | No paid expert reviewers yet: founder approves every question, backed by AI checkers and learner reports | No review budget at launch |
| 2026-12-14 | Individuals pay first; the team console waits until Phase 3 | Simplest path to first revenue |
| 2026-12-14 | Start with AB-731, then AI-leader and other non-technical business exams | Leader-first strategy from the Dec 2026 market study |
| 2026-12-14 | Rebuild in a fresh repository rather than rework the old Prepity | The new data model (versions, objectives, citations, answer logs) is cheaper to build fresh |
| 2026-12-14 | Stack: Next.js on Vercel, Supabase, Stripe, one `/api/v1` for web and mobile | Fast to build with AI agents; the native app reuses the same API |
