# Spec: Expo app shell

Status: ready
Checklist item: Week 1: Create the monorepo with `AGENTS.md`, `CLAUDE.md` and CI checks (part 2 of 2; part 1 was `monorepo-foundation.md`)

## Goal
Create the Expo app that every learner screen will live in, running in a phone-width browser with NativeWind styling and dark mode, and checked by Playwright in CI.

## User story
As the founder, I want to open the Prepity app in a browser and see it pass a phone-width test, so that weeks 3–4 can build real screens on a working base.

## Scope
- In:
  - `apps/app`: a blank Expo app in TypeScript (start from Expo's blank TypeScript template, not the default template with example screens), with Expo Router and NativeWind added by hand, following Expo's and NativeWind's current monorepo setup guides for pnpm.
  - `app.json` (or `app.config.ts`): name `Prepity`, slug `prepity`, scheme `prepity`, `ios.bundleIdentifier` and `android.package` both `com.prepity.app`, `userInterfaceStyle: "automatic"`, web `output: "single"` (single-page app, per `docs/tech.md`).
  - One route, `app/index.tsx`: a centred "Prepity" heading (accessibility role `header`) and one line of text, "Exam prep is on its way.". Built only with React Native primitives (`View`, `Text`) and NativeWind classes. Light and dark backgrounds and text via NativeWind `dark:` classes, following the device setting. Until `packages/tokens` exists (week 3), use Tailwind's default palette with a `// TODO(tokens)` comment.
  - A root layout `app/_layout.tsx` with the safe-area provider and the page title "Prepity".
  - Workspace scripts in `apps/app`: `dev` (`expo start --web`), `build` (`expo export --platform web`, output in `apps/app/dist`), `typecheck`, `lint`, `format`, `format:check`, `e2e`.
  - Root scripts and Turborepo tasks: `dev` (persistent, not cached; runs the app only for now), `build` (outputs `dist/**`), `e2e` (depends on `build`).
  - Playwright in `apps/app`: config with one Chromium project at a 390 × 844 viewport, using `webServer` to run `expo serve` on the built `dist` folder.
  - CI (`.github/workflows/ci.yml`): after the existing steps, install Playwright's Chromium with its system dependencies, then run `pnpm build` and `pnpm e2e`. On failure, upload the Playwright report as an artifact.
  - Add `apps/app/dist`, `apps/app/.expo`, `playwright-report` and `test-results` to `.gitignore`.
  - Update `AGENTS.md` Commands: add `pnpm dev`, `pnpm build` and `pnpm e2e`; remove the "arrives with the Expo app" line.
  - Fill the Expo SDK, Expo Router, NativeWind and Playwright versions in `docs/tech.md`.
  - Tick the checklist item in `docs/status.md`.
- Out (not in this spec):
  - `packages/tokens`, `packages/ui`, fonts and icons (week 3 design-system spec).
  - `packages/api-client`, TanStack Query, calling the API, sign-in.
  - Vercel project or deploy config (next task), EAS, native builds, app store setup.
  - Any library not listed in `docs/tech.md`. If Expo's or NativeWind's setup needs one that isn't listed, stop and ask.
  - Changing pnpm to a hoisted `node-linker` unless Expo truly can't run without it; if so, explain why in the pull request and add a line to `docs/decisions.md`.

## Data
None.

## API
None. The app doesn't call the API yet.

## Screens
One screen, at 360 px wide first:
- Full-height, centred column with padding.
- "Prepity" heading in large bold text; below it, "Exam prep is on its way." in smaller, muted text.
- Light mode: light background, dark text. Dark mode: dark background, light text.
- No horizontal scrolling at 360 px or 390 px.

## Acceptance tests
- [ ] `pnpm install --frozen-lockfile`, `pnpm format:check`, `pnpm typecheck`, `pnpm lint` and `pnpm test` still pass from the root.
- [ ] `pnpm build` produces `apps/app/dist/index.html`.
- [ ] Playwright (390 × 844): the page title is "Prepity"; a heading named "Prepity" is visible; the text "Exam prep is on its way." is visible.
- [ ] Playwright: the page is no wider than the viewport (no horizontal scroll).
- [ ] Playwright: with the colour scheme emulated as dark, the page background differs from the light-mode background.
- [ ] Playwright: no errors appear in the browser console while the page loads.
- [ ] CI's `checks` job runs `pnpm build` and `pnpm e2e` and is green.
- [ ] `pnpm dev` starts the app in a browser (checked by Codex during self-review).
- [ ] No `.env` files, keys or tokens in the diff.
- [ ] Row-level security: not applicable (no data in this spec).

## Mobile note
The same `apps/app` code will build for iOS and Android in Phase 2, so use only React Native primitives and NativeWind; no raw HTML elements and no web-only APIs. The app ID `com.prepity.app` can change freely until the first store release.

## Open questions
None. Hand-written changes should stay under about 400 lines; `pnpm-lock.yaml` doesn't count.
