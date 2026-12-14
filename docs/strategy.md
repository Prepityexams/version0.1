# Prepity strategy board

This file is the master copy of the strategy; change it through a pull request. Reading copy: [strategy board](https://claude.ai/artifact/UVnnD27SyJcEMJoeyqmTxR).

Last updated: 14 December 2026

Five systems, one source of truth. The **content engine** turns any official exam guide into cited, versioned questions. The **learning data** system links practice to real exam results; that link is the advantage competitors can't copy (features marked *Moat*). Phase 1 builds the engine, one Expo app (live on the web at launch) and bought-in payments to launch AB-731 on its 11 Jan 2027 guide in late January, sold to individuals first. Phase 2 is first to market on AWS AIB-C01 (GA 15 Feb 2027), adds the AI coaching layer and the iOS and Android store releases. Phase 3 adds other non-technical business exams, teams and automated marketing on the same engine. With no paid expert reviewers yet, quality rests on the founder's review, AI checkers and learner reports.

## 1. How the five systems connect

- **Content engine**: Any exam guide → cited, versioned questions
- **Learning data**: Practice linked to real exam results: our moat
- **User product**: Diagnostic, practice, coach, readiness, plan
- **Payments**: Stripe plus our own entitlements table
- **Marketing**: AI drafts from engine data; a human approves

Data flows:

- Content engine → Marketing: exam changes, facts
- Content engine → User product: cited questions
- User product ↔ Payments: entitlements
- Learning data → Content engine: quality flags, difficulty
- Learning data ↔ User product: answers & results ↔ readiness
- Learning data → Marketing: verified pass rates
- Marketing → User product: sign-ups via free diagnostic

## 2. What we build, in order

Features marked **Moat** are the advantage competitors can't easily copy.

### Content engine · the single source of truth

**Phase 1 · Now → launch (late Jan 2027, AB-731 on its 11 Jan guide)**

- Blueprint → objective and concept graph (AB-731 Jan guide)
- Grounded question generation, a citation on every answer
- AI checkers: ambiguity, two right answers, stale names
- Founder review queue and version history (no paid experts yet)
- Question schema: exam, version, objective, source, reviewer
- Learner 'report a problem' flags feed the review queue

**Phase 2 · Feb–Apr 2027 (first on AWS AIB-C01 from 15 Feb, then Google Gen AI Leader)**

- **Moat:** guide-diff flags affected questions when a guide changes
- **Moat:** new exam to launch quality in days (AIB-C01)
- Shared leader layer reused across AB-731, AIB-C01, Google
- Real-exam style: long scenarios, 'why not the others'

**Phase 3 · Mid-2027 on (IAPP AIGP and other non-technical business exams; teams at scale)**

- **Moat:** misconception library for each exam
- Other non-technical business exams on the same engine
- Questions in 13 languages
- Paid expert review before high-stakes exams (AIGP)

### Learning data · links practice to real exam results

**Phase 1 · Now → launch (late Jan 2027, AB-731 on its 11 Jan guide)**

- Event log: every answer, confidence and time
- Mastery per objective, not one overall score
- **Moat:** capture real exam results (free month if verified)
- Readiness score v1: starting estimates, honest wide range

**Phase 2 · Feb–Apr 2027 (first on AWS AIB-C01 from 15 Feb, then Google Gen AI Leader)**

- **Moat:** calibrated pass odds, 'book now or wait 4 days'
- Difficulty and quality signals sent back to the engine
- Tag each wrong answer with its misconception

**Phase 3 · Mid-2027 on (IAPP AIGP and other non-technical business exams; teams at scale)**

- Carry-over: 'you're 60% ready for Google Gen AI Leader'
- Publish accuracy: 'learners we called ready passed X%'
- Cohort readiness forecasts for team buyers

### User product · what learners see

**Phase 1 · Now → launch (late Jan 2027, AB-731 on its 11 Jan guide)**

- 20-min diagnostic that skips what you already know
- Practice sets and 45-min timed mock exams
- Explanations aimed at the option you chose
- Readiness dashboard per domain (80% target)
- Study plan counted back from the exam date
- Exam picker: AB-730 or AB-731?
- Cheat sheets: which Copilot or Foundry option and licence
- One Expo app: live on the web at launch, same code for iOS and Android

**Phase 2 · Feb–Apr 2027 (first on AWS AIB-C01 from 15 Feb, then Google Gen AI Leader)**

- Coach: 'defend your answer' mode
- Explain-back, graded by AI
- Session composer: most score gain per minute
- Planner agent re-plans missed days and nudges
- Mobile short sessions and spaced repetition
- iOS and Android store releases of the same Expo app

**Phase 3 · Mid-2027 on (IAPP AIGP and other non-technical business exams; teams at scale)**

- Team console: enrolled, practising, ready
- Scenarios set in the learner's own industry
- Audio mode for the commute
- Renewal prep and next-exam suggestions

### Payments · buy, don't build

**Phase 1 · Now → launch (late Jan 2027, AB-731 on its 11 Jan guide)**

- Stripe Checkout and Billing (bought, not built)
- Entitlements table, designed for organisations from day one
- Single-exam pass, ~$19–29 (under the $99 exam fee)

**Phase 2 · Feb–Apr 2027 (first on AWS AIB-C01 from 15 Feb, then Google Gen AI Leader)**

- AI Leader Pass for three vendor exams, ~$49–69
- Sales tax and VAT: merchant of record or Stripe Tax
- Self-serve customer portal
- App-store in-app purchases for the native apps

**Phase 3 · Mid-2027 on (IAPP AIGP and other non-technical business exams; teams at scale)**

- Team seats, invoices and purchase orders

### Marketing · AI drafts, a human approves

**Phase 1 · Now → launch (late Jan 2027, AB-731 on its 11 Jan guide)**

- Free readiness diagnostic as the front door
- 'What changed in AB-731 on 11 Jan 2027' page
- 'AB-730 or AB-731?' picker page
- Rule: a human approves everything before it goes live

**Phase 2 · Feb–Apr 2027 (first on AWS AIB-C01 from 15 Feb, then Google Gen AI Leader)**

- AI drafts pages from engine data (changes, comparisons)
- Shareable readiness and pass cards for LinkedIn
- Track which content brings paying users

**Phase 3 · Mid-2027 on (IAPP AIGP and other non-technical business exams; teams at scale)**

- Auto-publish low-risk pages once errors are near zero
- Content for Microsoft and AWS partner channels
- Claims backed by verified pass data

## Decisions (14 Dec 2026)

- **Is 'all certifications' a launch goal or a year-three goal?** Start with AB-731, then AI leader and other non-technical business exams.
- **Who pays first: individual leaders or team leads?** Individuals first. The team console stays in Phase 3.
- **What's the monthly budget for human expert review?** None yet. Founder reviews; AI checkers and learner reports do the rest.
- **Web only at first, or native mobile apps too?** Web first, designed mobile-first. Native apps follow; mobile drives traction. (Later the same day: one Expo app for all three platforms, see `docs/tech.md`.)
