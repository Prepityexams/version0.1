# AGENTS.md — API (Hono)

Extra rules for work in `apps/api/`. The root `AGENTS.md` and `docs/tech.md` still apply.

- Every route lives under `/api/v1` and validates input with the zod schemas in `packages/core/contracts`; responses match those schemas.
- Business logic is called from `packages/core`; route handlers stay thin.
- Authenticate with the Supabase user token from the `Authorization` header, then query as that user so row-level security applies. Use the service role only in webhook and admin jobs, never for learner requests.
- Stripe and RevenueCat webhooks: verify signatures, log the raw event in `stripe_events` (or its equivalent) first, and make handlers safe to run twice.
- AI streaming routes use the Vercel AI SDK and never send API keys to clients.
- Breaking changes go to `/api/v2`; old versions keep working until the native app has updated.
- Every route has tests in Vitest, including one that another learner's data can't be read.
