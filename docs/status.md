# Build status

Tick each item in the pull request that finishes it. Weeks match `docs/plan.md`.

## Phase 1: launch AB-731 (target Tuesday 26 January 2027)

- [x] Week 1: Audit the old Prepity and save the domain, email list, UI pieces, prompts and CSM bank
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
- [ ] Week 5: Marketing site (Next.js) with the landing page and two marketing pages; PostHog, Sentry and the result-request email; point the domain's DNS at Vercel
- [ ] Week 6: Beta with 10–20 testers booked for AB-731
- [ ] Week 6: Approve 200–300 questions and finish the launch checklist
- [ ] Week 7: Launch AB-731 on Tuesday 26 January
- [ ] Weeks 7–9: Build the AIB-C01 bank and launch it on 15 February

## Launch checklist

- [ ] Every live question approved, with a working citation
- [ ] Terms, privacy policy and a "not affiliated with Microsoft, AWS or Google" note; a lawyer checks the trademark wording
- [ ] Stripe in live mode, the sales-tax decision made, a refund policy published
- [ ] Sign-up → diagnostic → payment → practice tested end to end in phone browsers on an iPhone and an Android phone
- [ ] Text selection, keyboard use and screen-reader labels checked on the app's web build
- [ ] PostHog funnel and Sentry alerts on
- [ ] Automatic email two days after each learner's exam date asking for their result
- [ ] 10–20 beta testers booked to sit AB-731 have used it for a week
