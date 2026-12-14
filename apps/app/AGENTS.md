# AGENTS.md — learner app (Expo)

Extra rules for work in `apps/app/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- One Expo + Expo Router codebase for web, iOS and Android. Every screen must work on all three; the web build is what launches first.
- Build with React Native primitives and `packages/ui` components, styled with NativeWind and `packages/tokens`. No raw HTML elements, no shadcn/ui, no one-off colours or font sizes.
- Design every screen at 360 px wide first; check it at 390 px in Playwright on the web build.
- Screens call `/api/v1` through `packages/api-client` and TanStack Query; no business logic in screens.
- Practice sessions must survive a refresh, an app restart or a dropped connection.
- No hover-only controls; tap targets at least 44 px; use haptics and bottom sheets for feedback.
- The admin review screen is visible only to the admin role, enforced by row-level security and the API, not just by hiding links.
