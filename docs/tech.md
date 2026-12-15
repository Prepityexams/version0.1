# Tech stack and decisions

The reference for every technical choice in Prepity: what we use, why, what we rejected, and when to revisit. Agents: check here before adding a library or choosing an approach. If something you need isn't covered, stop and ask instead of picking your own.

Last updated: 14 December 2026

## Principles

1. **One app, three platforms.** Learners use a single Expo app on the web, iOS and Android. Screens are built once.
2. **One API for every client.** The app, the marketing site and the content engine's admin tools all go through `/api/v1`. No client talks to another client's code.
3. **Logic lives in shared packages.** Readiness, scoring, sessions and API types live in `packages/`, never inside screens.
4. **Feel is a requirement, not polish.** Instant feedback, native gestures and haptics, smooth motion (see "Feel standards").
5. **Boring where it doesn't show.** Proven services for data, auth, payments, email and monitoring, so the effort goes into the learning experience.

## How the pieces fit

```
apps/app   (Expo: web + iOS + Android) ─┐
apps/site  (Next.js marketing site)   ──┼──► apps/api (/api/v1, Hono on Vercel) ──► Supabase (Postgres + RLS, Auth, Storage, pgvector)
engine/    (content engine CLI)       ──┘                     │
                                                              ├──► Stripe (web payments) / RevenueCat (app-store payments, Phase 2)
                                                              ├──► Claude API (generate) / OpenAI API (check) / Vercel AI SDK (streaming)
                                                              └──► Resend (email), Expo push, PostHog, Sentry
```

## Decisions by layer

| Layer | Choice | Why | Rejected | Revisit when |
| --- | --- | --- | --- | --- |
| Repository | pnpm workspaces + Turborepo | Fast, simple monorepo; well known to agents | Nx (heavier), separate repos | Build times hurt |
| Learner app | Expo + Expo Router (`apps/app`), one codebase for web, iOS, Android | Mobile is where traction will come from; build each screen once; native navigation, gestures, haptics | Next.js web + separate Expo app (two front ends); Flutter (no shared TypeScript) | Web feel or performance falls short in testing |
| Expo setup packages | Web (`react-dom`, `react-native-web`, `@expo/metro-runtime`); Router (`react-native-safe-area-context`, `react-native-screens`, `expo-linking`, `expo-constants`, `expo-status-bar`); styling and animation (`tailwindcss`, `react-native-reanimated`, `react-native-worklets`, `babel-preset-expo`); Android appearance (`expo-system-ui`); TypeScript declarations (`@types/react`) | Supports the Expo web export, routing, NativeWind, and system light and dark modes | — | — |
| App identity | Name "Prepity", ID `com.prepity.app` (iOS bundle identifier and Android package) | Built from prepity.com, which we own | — | Before the first store release: check that the store name "Prepity" is free |
| App web output | Single-page / static export, hosted on Vercel | The logged-in app doesn't need search indexing; avoids depending on Expo's newest server features | Expo server rendering (new) | We need logged-in pages indexed, or faster first load |
| Marketing site | Next.js App Router (`apps/site`) on Vercel | Best-in-class static and SEO pages; landing, exam-change and comparison pages | Expo static pages | Expo static output matches Next.js for SEO; then fold the site into the app |
| API | Hono + zod in `apps/api`, deployed to Vercel, versioned under `/api/v1` | Independent of either front end; light; runs on Vercel; typed contracts shared with clients | Next.js route handlers inside the site (couples API to marketing); Expo API routes (new); Supabase Edge Functions for everything | Throughput or cold starts become a problem |
| API contracts | zod schemas in `packages/core/contracts`, typed client in `packages/api-client` | One definition for validation and types on server and clients | tRPC (ties clients to server internals), hand-written types | — |
| Data fetching | TanStack Query in the app and site | Caching, retries, optimistic updates for instant feel | SWR, hand-rolled fetch | — |
| Local state | Zustand, only for UI state that isn't server data | Small and simple | Redux | — |
| Styling | NativeWind (Tailwind for React Native) in the app; Tailwind in the site | Same utility classes and tokens on both | Tamagui (more setup), StyleSheet only | NativeWind blocks a needed feature |
| Design tokens | `packages/tokens`: colours (light + dark), type scale, spacing, radius, motion timings | One source for app and site | Per-app themes | — |
| Components | Own kit in `packages/ui` on NativeWind; may start from copy-paste components (gluestack, or react-native-reusables, a React Native port of shadcn's look), chosen in the Week 3 design-system spec | Full control of look and feel; works on web and native | shadcn/ui itself (built on web-only HTML and Radix, so it can't render in React Native), heavy UI frameworks | — |
| Animation | Reanimated + Gesture Handler in the app; Motion in the site | Smooth 60 fps animation and native gestures | Animated API alone | — |
| Feedback | expo-haptics, native bottom sheets, toasts from the kit | Tactile, native feel | — | — |
| Fonts and icons | One variable typeface via expo-font (chosen in the design-system spec); Lucide icons | Consistent, light | Icon fonts | — |
| Database | Supabase Postgres with row-level security on every table; migrations via Supabase CLI in `supabase/migrations` | Managed Postgres, auth and storage in one; agents know it | Firebase (no SQL), self-hosted Postgres | — |
| Search for sources | pgvector in Supabase | Grounding and duplicate checks without another service | Separate vector database | Corpus outgrows Postgres |
| Auth | Supabase Auth: email magic link and Google; Sign in with Apple before the iOS release | Works on web and native; App Store rules generally require Apple sign-in when other social logins are offered | Clerk, Auth0 (extra cost) | — |
| Token storage (native) | expo-secure-store | Keeps sessions out of plain storage | AsyncStorage for tokens | — |
| Offline answers | Retrying answer queue in `packages/core`, persisted locally | No answer is ever lost on a dropped connection | — | — |
| AI generation and checking | Claude API generates; OpenAI API checks; never the same model for both | Two model families catch more errors | One model for both | — |
| AI streaming to learners | Vercel AI SDK, streamed from `apps/api` | Explanations and coach replies appear word by word on web and native | Custom streaming | — |
| Payments (web) | Stripe Checkout + Billing + webhooks → `entitlements` | Proven; handles subscriptions and one-off passes | Paddle (decide only if a merchant of record is needed for tax) | Tax handling becomes a burden |
| Payments (app stores, Phase 2) | RevenueCat over Apple and Google in-app purchases → same `entitlements` | Store rules require in-app purchases for digital content; RevenueCat unifies both stores | Hand-built store receipt checks | — |
| Email | Resend | Simple API; magic links, nudges, result requests | SendGrid | — |
| Push notifications | expo-notifications | Study reminders on iOS and Android | OneSignal | — |
| Analytics and flags | PostHog (web and React Native SDKs) | Funnels, retention, feature flags in one | Mixpanel + separate flags | — |
| Errors | Sentry (Expo and Next.js SDKs) | Crash and error reports on every platform | — | — |
| Language and runtime | TypeScript (strict) on Node.js 24 LTS; pnpm pinned through the `packageManager` field | Current long-term-support Node; one pinned pnpm for every machine and CI | Older Node lines, npm or yarn | A new Node LTS is released |
| Lint and format | ESLint (flat config) with typescript-eslint; Prettier for formatting | Standard, well known to agents; catches bug-prone code early | Biome (less mature React Native rules) | — |
| CI | GitHub Actions: type-check, lint and tests on every pull request and push to `main` | Built into GitHub; free for public repositories | CircleCI, Vercel-only checks | Runs get slow or costly |
| Unit tests | Vitest for `packages/*` and `apps/api` | Fast, TypeScript-native | Jest | — |
| End-to-end tests | Playwright (`@playwright/test`) on the app's web build and the site, at 390 px width; Maestro for native flows from Phase 2 | Covers the real launch platform now, native later | Detox | — |
| Builds and releases (native) | EAS Build, EAS Submit, EAS Update for over-the-air fixes | Standard Expo pipeline | Manual Xcode/Gradle builds | — |
| Hosting | Vercel for `apps/app` (web export), `apps/site` and `apps/api`; Supabase for data | Preview deploy for every pull request | — | Costs or limits bite |
| Domain and DNS | Domain stays registered at Hostinger; DNS records point to Vercel once the new site is live | No need to move the registration | Transferring the domain | — |

## Feel standards

Every screen spec must meet these:

1. Answer feedback (right or wrong, with motion, and a haptic on native) appears in under 100 ms; logging happens in the background.
2. Skeleton screens, never blank spinners; preload the next question while the learner reads an explanation.
3. AI text streams word by word.
4. Motion is fast, purposeful and respects the device's reduced-motion setting.
5. Primary actions sit in the bottom third of the screen; bottom sheets instead of pop-up dialogs.
6. Dark mode from day one, from the shared tokens.
7. Works at 360 px wide first; no hover-only controls; tap targets at least 44 px.
8. Text selection, keyboard use, scrolling and screen-reader labels are tested on the web build, where React Native apps are weakest.

## Versions

Record exact versions here when the monorepo is scaffolded (Week 1), and update this table in any pull request that upgrades one.

| Package | Version |
| --- | --- |
| Expo SDK | 57.0.34 |
| Next.js | to fill in week 5 |
| NativeWind | 4.2.7 |
| Expo Router | 57.0.32 |
| Playwright | 1.66.0 |
| @expo/metro-runtime | 57.0.19 |
| expo-constants | 57.0.25 |
| expo-linking | 57.0.14 |
| expo-status-bar | 57.0.1 |
| expo-system-ui | 57.0.4 |
| react | 19.2.3 |
| react-dom | 19.2.3 |
| react-native | 0.86.3 |
| react-native-reanimated | 4.5.1 |
| react-native-safe-area-context | 5.7.0 |
| react-native-screens | 4.26.0 |
| react-native-web | 0.21.2 |
| react-native-worklets | 0.10.1 |
| @types/react | 19.2.17 |
| babel-preset-expo | 57.0.17 |
| tailwindcss | 3.4.19 |
| Hono | 5.0.2 |
| Supabase JS | to fill when first used |
| Node.js | 24.22.3 |
| pnpm | 11.25.0 |
| Turborepo | 2.11.14 |
| TypeScript | 6.0.3 |
| zod | 4.6.7 |
| Vitest | 5.1.2 |
