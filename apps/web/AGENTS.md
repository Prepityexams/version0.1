# AGENTS.md — web app

Extra rules for work in `apps/web/`. The root `AGENTS.md` still applies.

- Design every screen at 360 px wide first; check it at 390 px in Playwright.
- Components call `/api/v1` or `packages/core`; no business logic in components or server actions.
- Use shadcn/ui components and the shared design tokens; no one-off colours or font sizes.
- No hover-only controls; tap targets at least 44 px.
- Practice sessions must survive a refresh or a dropped connection.
- The admin review screen is visible only to the admin role, enforced by row-level security, not just by hiding links.
