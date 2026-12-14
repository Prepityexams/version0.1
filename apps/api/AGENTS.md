# AGENTS.md — API (Hono)

Extra rules for work in `apps/api/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- Every route lives under `/api/v1` and validates its input with a zod schema from `packages/core/contracts`.
- Business rules (readiness, scoring, mastery, entitlements checks) are called from `packages/core`, not written in route handlers.
- Use the signed-in user's Supabase session so row-level security applies; use the service role only where a spec says so (for example, webhooks), never for learner reads.
- Product access is decided only from the `entitlements` table.
- Every route gets a Vitest test, including a test that one learner can't reach another learner's data.
