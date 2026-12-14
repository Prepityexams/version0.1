# AGENTS.md — marketing site (Next.js)

Extra rules for work in `apps/site/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- Static, search-friendly pages only: landing page and marketing pages. No learner features and no business logic here; the app lives in `apps/app`.
- Use Tailwind with values from `packages/tokens`, so the site matches the app.
- Calls to the API go through `packages/api-client`.
- Use exam and vendor names only descriptively, with the "not affiliated with Microsoft, AWS or Google" note in the footer.
