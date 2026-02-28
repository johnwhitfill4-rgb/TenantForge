# TenantForge AI

TenantForge AI is a production-oriented SaaS starter for **agentic tenant screening and onboarding**. It is designed for property managers using Clerk Organizations for tenancy boundaries and Stripe for subscription monetization.

## Implemented architecture

- **Frontend**: Next.js 15 App Router + React 19 + Tailwind.
- **Backend**: Next.js API routes + Server Actions.
- **Auth/Tenancy**: Clerk Organizations + RBAC-ready data model.
- **Database**: Supabase Postgres + Prisma.
- **Agents**: LangGraph.js multi-agent state machine.
- **Payments**: Stripe checkout, customer portal, webhooks, tier plans.
- **Integrations**: Checkr, DocuSign, Seam, Anthropic/OpenAI fallback.
- **Compliance scaffolding**: FCRA consent field, audit logs, adverse-action workflow hooks, RLS migration template.

## Product surface

- Public landing page and pricing page.
- Landlord dashboard with live streaming agent step feed.
- Multi-step new application wizard.
- Applicant public intake portal with FCRA consent checkbox.
- Human review queue with reject/adverse-action button.
- Lease archive and Billing/Usage pages.
- Settings page for integrations and risk/branding controls.

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env template:
   ```bash
   cp .env.example .env
   ```
3. Start Supabase locally (if Supabase CLI installed):
   ```bash
   supabase start
   ```
4. Create Prisma client and run migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```
5. Start dev server:
   ```bash
   npm run dev
   ```

## Production deployment (Vercel + Supabase + Clerk + Stripe test mode)

1. Create a Supabase project and set `DATABASE_URL`.
2. Create Clerk app, enable Organizations, set publishable/secret keys.
3. Create Stripe products/prices for Starter, Growth, Enterprise, and webhook endpoint `/api/stripe/webhook`.
4. In Vercel, import repo and apply all `.env.example` variables.
5. Deploy and verify webhook signatures for Stripe, Checkr, DocuSign.

## API key sourcing

- **Checkr**: Get sandbox API key from Checkr dashboard, then production key for live mode.
- **DocuSign**: Create developer app + RSA keypair + JWT impersonation.
- **Seam**: Create project key in Seam Console.
- **Anthropic/OpenAI**: Create API keys in provider dashboards.

## Sandbox/production toggles

- Checkr mode is controlled with `CHECKR_SANDBOX=true|false`.
- Stripe test vs live mode is controlled by using test/live keys and price IDs.
- DocuSign demo vs production controlled via `DOCUSIGN_OAUTH_BASE_PATH` and account credentials.

## Scaling notes for 1000+ units

- Move in-memory rate limiter to Redis/Upstash.
- Run background workflows on queue workers (Temporal, Inngest, or Supabase Queues).
- Persist LangGraph checkpoints in Postgres-backed saver.
- Add partitioning/indexing on `Application.status`, `organizationId`, and `createdAt`.
- Use object storage for generated lease PDFs and KMS-backed encryption for sensitive payloads.

## One-click deployment checklist

- [ ] All env vars populated in Vercel.
- [ ] Supabase project + schema migrated.
- [ ] Clerk organizations enabled and domain configured.
- [ ] Stripe webhook active and signing secret configured.
- [ ] Checkr/DocuSign/Seam sandbox keys connected and verified.
