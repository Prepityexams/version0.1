# AGENTS.md — marketing site (Next.js)

Extra rules for work in `apps/site/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- Public, search-friendly pages only: landing page, exam-change pages, exam pickers, legal pages. The learner experience lives in `apps/app`.
- Pages are statically generated wherever possible; fast first load matters more than anything else here.
- Use Tailwind with the shared `packages/tokens`, so the site and the app look like one product.
- Exam facts (dates, domains, changes) come from `/api/v1`, never hard-coded in pages.
- Every page that names a vendor or exam carries the "not affiliated with Microsoft, AWS or Google" note in the footer.
- Content drafted by AI is published only after the founder approves it.
- Calls to action open the app's free diagnostic.
