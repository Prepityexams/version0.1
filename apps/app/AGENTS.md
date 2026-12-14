# AGENTS.md — learner app (Expo)

Extra rules for work in `apps/app/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- One Expo Router app for the web, iOS and Android. Don't create platform-specific screens unless the spec says so; use `Platform.select` or `.web.tsx` / `.native.tsx` files only for small differences.
- Build screens from `packages/ui` components and `packages/tokens`. No one-off colours, font sizes or spacing.
- Styling with NativeWind classes only. No inline style objects except for animated values.
- Animation with Reanimated; gestures with Gesture Handler; haptics with expo-haptics (native only, no-op on web).
- Data comes through `packages/api-client` and TanStack Query. Components never call Supabase tables directly, except for auth.
- Answers go through the retrying answer queue in `packages/core`; sessions must survive a refresh, a dropped connection or the app being closed.
- Design at 360 px first. No hover-only controls; tap targets at least 44 px; primary actions in the bottom third.
- On the web build, check text selection, keyboard navigation, scrolling and screen-reader labels (`accessibilityLabel`, `accessibilityRole`).
- The admin review screen lives under an admin route group, protected by the admin role and enforced by row-level security, not only by hiding links.
- Store auth tokens with expo-secure-store on native.
