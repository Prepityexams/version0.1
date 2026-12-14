# Prepity build plan

This file is the master copy of the plan; change it through a pull request. Reading copies: [Claude doc](https://claude.ai/artifact/YJ6pNaCbbWtnQ9xeC3kbk9) · [strategy board](https://claude.ai/artifact/UVnnD27SyJcEMJoeyqmTxR). Progress is tracked in `docs/status.md`, not here.

Last updated: 14 December 2026

## Summary

Rebuild Prepity in a fresh repository and launch AB-731 to paying individuals in the week of 25 January 2027, then ship AWS AIB-C01 on 15 February 2027. That gives six weeks to the first launch, with the Christmas break inside them, so the plan cuts everything that does not serve the first paying learner.

What ships at launch:

- **Content engine v1:** scripts that turn the 11 January 2027 AB-731 guide into about 300 cited, checked questions, plus a small review screen for you.
- **User product v1:** one Expo app, live on the web at launch (iOS and Android builds come from the same code), with sign-up, a 20-minute diagnostic, practice, 45-minute mocks, explanations, a readiness score and a study plan.
- **Learning data v1:** every answer logged, mastery per objective, and real exam results collected from day one.
- **Payments v1:** Stripe Checkout and an entitlements table.
- **Marketing v1:** a landing page, the free diagnostic as the front door, and two pages you approve: "What changed in AB-731" and "AB-730 or AB-731?".

Five rules hold the whole build together:

1. **The engine runs as scripts first.** It is a command-line tool you run, not a web service, until the second exam proves the steps.
2. **One app and one API for every platform.** A single Expo app serves the web, iOS and Android, and every feature goes through `/api/v1`. Tech choices and their reasons live in `docs/tech.md`.
3. **Nothing reaches learners unchecked.** Two AI models check each question, and you approve every one before it goes live.
4. **Measure from the first user.** Answer logs, analytics and real exam results are part of v1, not an add-on.
5. **AI agents write the code; you own the specs and reviews.** Codex, on your ChatGPT plan, builds everything and reviews its own work first. Claude Code, on the Pro plan, gives every change its final review. Nothing merges without passing checks, both reviews and your sign-off.

### Build checklist

Tick each step as it's done. They run in order, and the week matches the plan further down.

- [ ] Week 1: Audit the old Prepity and save the domain, email list, UI pieces, prompts and CSM bank
- [ ] Week 1: Create the monorepo with `AGENTS.md`, `CLAUDE.md` and CI checks
- [ ] Week 1: Create the Supabase dev and prod projects and the Vercel project
- [ ] Week 1: Write the schema v1 migration with row-level security
- [ ] Week 1: Import today's AB-731 guide and collect its sources
- [ ] Week 2: Build question generation, code checks and second-model checks
- [ ] Week 2: Approve 30 gold questions and tune the prompts against them
- [ ] Week 3: Design tokens and the starter component kit (button, card, answer option, progress ring, bottom sheet)
- [ ] Week 3: Sign-in and onboarding (role, industry, exam date)
- [ ] Week 3: Diagnostic and practice, with every answer logged
- [ ] Week 3: Admin review screen
- [ ] Week 4: Mock exams, explanations for every option, readiness score, study plan
- [ ] Week 5: Rerun the engine on the 11 January guide and update affected questions
- [ ] Week 5: Stripe Checkout, webhooks, entitlements and the paywall
- [ ] Week 5: Marketing site (Next.js) with the landing page and two marketing pages; PostHog, Sentry and the result-request email
- [ ] Week 6: Beta with 10–20 testers booked for AB-731
- [ ] Week 6: Approve 200–300 questions and finish the launch checklist
- [ ] Week 7: Launch AB-731 on Tuesday 26 January
- [ ] Weeks 7–9: Build the AIB-C01 bank and launch it on 15 February

## Rebuild, and salvage four things

Start a new repository and a new Supabase project rather than reworking the old app. The new focus changes the core data model (exam versions, objectives, citations, answer logs), and retrofitting that costs more than writing it fresh with AI agents.

Spend half a day on the old version before archiving it, and keep only these:

| Keep | Why |
| --- | --- |
| Domain name, brand and any email list | Hard to rebuild; launch announcements need the list |
| UI pieces you like (components, colours, logo) | Copy them into the new design system as a starting point |
| Prompts and lessons from generating questions | They seed the content engine's prompts and checker rules |
| The CSM question bank and its objective mapping | A second exam to test that the engine works beyond AB-731 |

Archive the old repository read-only; don't delete it. Move the old live site to a holding page once the new landing page is ready in week 4.

## Tech stack and architecture

One TypeScript monorepo holds the Expo app, the marketing site, the API, the shared packages and the content engine. The full list of choices, with reasons, rejected options and when to revisit each, is in `docs/tech.md`.

*Architecture:* One Expo app (`apps/app`) serves learners on the web now and on iOS and Android later, plus the admin review screen. A small Next.js site (`apps/site`) holds the landing and SEO pages. Both call one API (`apps/api`, Hono on Vercel, `/api/v1`), which uses `packages/core` and reads and writes Supabase (Postgres with row-level security, Auth, Storage and pgvector). The content engine CLI calls the AI models (Claude generates, OpenAI checks) and writes approved questions to Supabase. Stripe (web) and RevenueCat (app stores, Phase 2) send webhooks to the API; the API sends events, errors and email to PostHog, Sentry and Resend.

| Layer | Choice | Notes |
| --- | --- | --- |
| Repository | pnpm + Turborepo monorepo | `apps/app`, `apps/site`, `apps/api`, `packages/*`, `engine/` |
| Learner app | Expo + Expo Router | One codebase for web, iOS and Android; web build hosted on Vercel |
| Marketing site | Next.js (App Router) + Tailwind | Static, search-friendly pages on Vercel |
| API | Hono + zod under `/api/v1` | Its own Vercel project; contracts shared through `packages/core` |
| Styling and components | NativeWind, `packages/tokens`, `packages/ui` | Own component kit for web and native; no shadcn/ui |
| Animation and feel | Reanimated, Gesture Handler, expo-haptics | Native gestures and haptics; Motion on the site |
| Data fetching | TanStack Query + `packages/api-client` | Caching, retries and optimistic updates |
| Database | Supabase Postgres with row-level security | Separate dev and prod projects; migrations via the Supabase CLI |
| Sign-in | Supabase Auth: email magic link and Google | Sign in with Apple before the iOS release |
| Question generation and checking | Claude API, OpenAI API | Billed per use, separately from your Claude Pro and ChatGPT plans |
| AI streaming | Vercel AI SDK | Explanations and coach replies stream on web and native |
| Payments | Stripe on the web; RevenueCat for app stores in Phase 2 | Both write the `entitlements` table |
| Email, push, analytics, errors | Resend, expo-notifications, PostHog, Sentry | All have web and React Native support |
| Native releases (Phase 2) | EAS Build, Submit and Update | Over-the-air fixes without a store review |

### Rules that keep the app feeling great on every platform

- Design for a 360 px wide screen first, then scale up.
- Put business logic in `packages/core` and `/api/v1`; screens only call it.
- Send answers through a small queue that retries, so a dropped connection never loses a response.
- Make every session resumable: closing the app mid-drill loses nothing.
- Answer feedback appears in under 100 ms; skeletons, not spinners; AI text streams word by word.
- No hover-only controls; tap targets at least 44 px; dark mode from day one.
- Test text selection, keyboard use and screen-reader labels on the web build, where React Native apps are weakest.

## Data model v1

Write these tables as the first migration, before any screen. Every question points to an exam version and an objective, and every answer is logged, so the readiness score and the moat start with user one.

| Group | Table | Holds |
| --- | --- | --- |
| Exams | `exams` | AB-731, AIB-C01: name, vendor, price, minutes, pass mark |
| Exams | `exam_versions` | One row per official guide (AB-731 11 Jan 2027), with status `draft`, `live` or `retired` |
| Exams | `objectives` | The guide's domains and objectives, with their weight ranges |
| Exams | `concepts`, `objective_concepts` | Shared ideas (ROI, responsible AI, change management) linked to every exam that tests them |
| Sources | `sources`, `source_chunks` | Vendor pages: URL, date fetched, text chunks with embeddings |
| Content | `questions` | Stem, options, correct answer(s), type, difficulty, status, the version and objective it belongs to |
| Content | `question_explanations` | Why each option is right or wrong, each with a cited chunk |
| Content | `question_checks` | Every checker verdict: which model, which rule, pass or fail, notes |
| Content | `question_reviews`, `question_flags` | Your approve or edit decisions; learner "report a problem" flags |
| Learners | `profiles` | Role, industry, target exam, booked exam date |
| Learners | `sessions`, `attempts` | Each diagnostic, drill or mock, and each answer with confidence and seconds taken |
| Learners | `mastery` | Current estimate per learner per objective, updated after each answer |
| Learners | `study_plans` | Day-by-day plan counted back from the exam date |
| Learners | `exam_results` | Pass or fail, score, date, and the Credly link if given |
| Money | `entitlements` | Who (user, later organisation) can use which exam until when; the only place product access is decided |
| Money | `stripe_events` | Raw webhook log, so payment problems can be replayed |

Turn on row-level security for every table on day one: learners read only their own rows, and only your admin role can write content tables.

## Content engine: quality without paid reviewers

The engine is a command-line tool in `engine/` that you run from your laptop. With no budget for expert review, quality comes from three layers: code checks, a second AI model, and your approval of every question. At about 2 minutes a question, approving 300 AB-731 questions takes about 10 hours.

1. **Import the guide.** Save the official AB-731 study guide (the 11 January 2027 version), and have the model extract its domains, objectives and weights as JSON. You check and fix the list once.
2. **Collect sources.** For each objective, list the Microsoft Learn pages that cover it. The engine fetches them, splits them into chunks, stores them with their URL and fetch date, and embeds them for search.
3. **Tag concepts.** Link each objective to shared concepts (ROI, adoption, governance, responsible AI). AIB-C01 and Google reuse these later.
4. **Plan the bank.** Set questions per objective from the guide's weights, about 300 in all, with a mix of difficulty and of single-answer, multi-answer and scenario questions.
5. **Generate.** Claude writes each question and an explanation for every option, and cites the source chunks it used. Questions are always original: never "recalled" exam content.
6. **Check with code.** Each cited quote must appear in its chunk. Each question must match the schema and must not repeat an existing one, measured by embedding similarity. Options need similar lengths, and outdated product names are blocked (for example, "Microsoft 365 Copilot" is now "Microsoft Copilot").
7. **Check with a second model.** An OpenAI model answers each question without seeing the key. If it picks a different answer or argues two answers are defensible, the question fails. A second prompt grades clarity and fit with the objective.
8. **Regenerate or drop.** A failed question is rewritten up to twice with the checker's notes, then dropped.
9. **Your review.** A simple admin screen shows the question, citations and checker notes. One key approves, edits or rejects.
10. **Publish.** Approved questions go live, tied to their exam version.

After launch, two more signals feed the same review queue: learner "report a problem" flags, and answer statistics that spot questions almost everyone gets right or that strong learners keep missing. When a guide changes, the engine compares old and new objectives and marks every affected question "needs review".

Explanations summarise and link to Microsoft's pages rather than copying them. Use exam and product names only to describe what the exam covers, with a note that Prepity is not affiliated with Microsoft, AWS or Google.

## Working with Claude Code and Codex

You write the specs and review the work; the agents write the code. Codex builds everything and does the first review. Claude Code does the final review of every change, because reading a change uses far less of Claude Pro's limits than building it. Small specs and small pull requests keep both accurate.

### Set up the repository for agents (day 1)

- `AGENTS.md` at the root: stack, folder map, commands, coding rules, the mobile rules above, and "never touch production". Codex reads this file.
- `CLAUDE.md` that points Claude Code to the same `AGENTS.md`, so both agents follow one set of rules.
- `docs/specs/`: one page per feature with the goal, the user story, tables touched, API shape, acceptance tests and a mobile note.
- `engine/prompts/`: every generation and checker prompt, versioned, with a fixed set of 30 approved "gold" questions to test prompt changes against.

### Who does what

| Work | Tool | Why |
| --- | --- | --- |
| Building from a spec: schema, screens, endpoints, engine scripts, Stripe, pages, tests | Codex | Your larger plan; run several cloud tasks in parallel |
| First review of every pull request | Codex | Fixes obvious problems before Claude's capacity is spent |
| Final review of every pull request | Claude Code | A second model family checks everything before it merges |
| Hard bugs Codex can't solve after two tries | Claude Code | A fresh model often spots what the first one missed |
| Specs and planning | Claude chat in this project | Keeps the plan, the board and the specs in one place |

To make Claude Pro last, give Claude Code only the change and its spec, keep pull requests under about 400 lines, review several in one session, and clear the conversation between reviews. If Claude's limit is reached, routine changes can merge on Codex's review alone. Changes to the schema, sign-in, payments or readiness maths always wait for Claude.

For those risky changes, Claude reviews against a checklist:

- Can a learner read or change another learner's rows?
- Does every new table have row-level security turned on?
- Can a payment, refund or failed webhook grant the wrong access?
- Does the readiness maths still pass its tests?

### The loop for every feature

1. Write or update the spec in `docs/specs/`.
2. Give it to Codex on a new branch: implement it, with tests.
3. Checks run on every pull request: type-check, lint, Vitest for `packages/core`, and a Playwright run at a 390 px phone width.
4. Codex reviews its own pull request and fixes what it finds; Claude Code then gives the final review.
5. Open the Vercel preview on your phone and try it.
6. Merge. Keep pull requests under about 400 changed lines.

### Guardrails

- Agents work against the dev Supabase project only; production keys live only in Vercel's production settings.
- No `.env` files in git. You apply production migrations yourself, after the preview passes.
- Readiness and scoring maths live in `packages/core` with tests, because a wrong pass probability damages trust more than any UI bug.

## Week-by-week plan

*Timeline (chart in the live doc):* Repo, database, CI 14–20 Dec · Content engine and review 14 Dec–24 Jan · User product v1 28 Dec–17 Jan · New AB-731 guide 11 Jan · Stripe, landing, pages 11–17 Jan · Beta and fixes 18–24 Jan · **AB-731 launch 26 Jan** · AIB-C01 questions 25 Jan–14 Feb · AIB-C01 launch 15 Feb.

The content engine runs through the whole stretch, because your review of questions is the longest task. The product is built around it, and the new 11 January guide is regenerated mid-way.

1. **14–20 Dec · Foundations.** Archive the old app. Set up the monorepo, `AGENTS.md`, CI, the dev and prod Supabase projects, the Vercel project, and schema v1 with row-level security. Engine: import today's AB-731 guide and collect sources.
2. **21–27 Dec · Engine (light holiday week).** Generation, code checks and second-model checks on today's guide. Approve 30 gold questions and tune the prompts against them.
3. **28 Dec–3 Jan · Product core.** Design tokens and the starter component kit, then sign-in, onboarding (role, industry, exam date), the diagnostic, practice, answer logging with the retry queue, mastery updates, and your admin review screen.
4. **4–10 Jan · Learning loop.** 45-minute mocks, explanations for every option, readiness score v1, and the study plan.
5. **11–17 Jan · New guide, payments, pages.** Import the 11 January guide, compare it with the old one and regenerate affected questions. Add Stripe Checkout, webhooks, entitlements and the paywall. Ship the Next.js marketing site with the landing page and the two marketing pages, plus PostHog, Sentry and the result-request email.
6. **18–24 Jan · Beta.** 10–20 testers booked for AB-731. Fix what they find, add the legal pages, work through the launch checklist, and finish reviewing 200–300 questions.
7. **25–31 Jan · Launch AB-731 on Tuesday 26 January.** Watch the funnel daily. Start AIB-C01: import its guide, collect AWS sources, and reuse the shared leader concepts.
8. **1–14 Feb · AIB-C01.** Generate, check and review its questions; add the exam picker and the AI Leader Pass in Stripe.
9. **15 Feb · Launch AIB-C01.** Then Phase 2: coach modes, the iOS and Android store releases of the same Expo app, and Google Generative AI Leader in March–April.

## Launch checklist

- [ ] Every live question approved by you, with a working citation
- [ ] Terms, privacy policy and a "not affiliated with Microsoft, AWS or Google" note; a lawyer checks the trademark wording
- [ ] Stripe in live mode, the sales-tax decision made, a refund policy published
- [ ] Sign-up → diagnostic → payment → practice tested end to end in phone browsers on an iPhone and an Android phone
- [ ] Text selection, keyboard use and screen-reader labels checked on the app's web build
- [ ] PostHog funnel and Sentry alerts on
- [ ] Automatic email two days after each learner's exam date asking for their result
- [ ] 10–20 beta testers who are booked to sit AB-731 have used it for a week

## Metrics to watch from day one

| Metric | Why it matters |
| --- | --- |
| Diagnostic completion rate | Shows whether the free front door works |
| Diagnostic to paid conversion | The study warns paying demand per exam is unproven; watch it closely for 60 days |
| Returned within 7 days | Shows whether the study plan and sessions bring people back |
| Share of learners who report a real result | The moat depends on it |
| Predicted vs actual pass rate | Whether the readiness score can be trusted |
| Flags per 100 questions answered | Early warning on question quality without paid reviewers |
| AI cost per approved question | Keeps the engine affordable as exams are added |

## Risks and fallbacks

| Risk | Fallback |
| --- | --- |
| Agents are less fluent in React Native than in web code | Build the component kit first, keep React Native rules in `AGENTS.md`, and expect more review fixes in weeks 3–4 |
| Christmas eats a week of the six | Weeks 1–2 carry slack; cut the mock exam to one fixed mock if needed |
| Your review time becomes the bottleneck | Launch with 200 approved questions, not 300, and keep reviewing after launch |
| The 11 January guide changes more than expected | Build the pipeline on today's guide, then rerun it on 11 January; the engine was built for this |
| AIB-C01's final format isn't published before 15 February | Label the bank "beta blueprint" and update mocks within weeks of release |
| Low paid demand for AB-731 alone | Bring AIB-C01 and Google forward and sell the AI Leader Pass sooner |

## Open questions

- How many hours a week can you give the build and the question review?
- What monthly budget is there for AI API usage and tools (Supabase, Vercel, PostHog, Resend)?
- What stack is the old Prepity built on, and is any of its UI worth carrying over?
