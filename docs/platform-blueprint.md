# Tech Vinya Platform Blueprint

> **Snapshot from 2026-10-21, no longer updated.** The live version is `docs/platform-blueprint.md` in `/Applications/XAMPP/Coding/techvinya-platform`.

Working record of what Tech Vinya is, what has been decided, and the order we build in.
Update it whenever a decision is made. Move items from **Proposed** or **Open** to **Agreed**
only when the decision is confirmed. Last updated: 2026-10-21.

Sources: *Product Strategy & Implementation Playbook* (PDF) and the six blueprint pages
(platform model, customer journey & retention loop, technical architecture & roadmap,
market thesis, product hierarchy & workflow, validation & organic growth plan).

---

## 1. Vision

Tech Vinya is an **AI website builder trained for specific niches**. It builds a business's
website and then keeps it healthy, runs its daily workflows and helps it grow. Travel is the
first niche; health tech, cybersecurity and others follow on the same platform.

| Family | Purpose | Role |
|---|---|---|
| Build | AI-guided site generation, reusable industry modules, preview → publish | First product |
| Operate | Leads, CRM, itineraries/quotations, follow-ups, bookings | Core retention |
| Grow | Lead-source → booking reporting, conversion insights, SEO/ads later | Measure outcomes |
| Care | Uptime, form-delivery checks, performance, backups | Recurring value |
| Connect | WhatsApp/email, analytics, ad sources, supplier APIs | Shared layer |

- **Start small, built to scale.** The first customers are independent Indian tour operators and
  mid-size agencies. The design must also fit large agencies (branches, teams, API access)
  and new niches without a rewrite.
- **Value loop:** describe → generate → capture → convert → measure → improve.
- **Capability gaps feed the roadmap.** When the AI can't meet a request with existing modules,
  it records it. Similar requests are clustered and the team is notified, so demand decides
  what gets built next.
- Promise reliable workflows and measurable learning. Never guarantee rankings or revenue.

## 2. First product: travel agency and tour operator workflow

Attract (site + enquiry form) → Capture (lead inbox, source, owner) → Quote (itinerary builder,
costs + margin, PDF) → Follow up (tasks, reminders, status) → Convert (booking record, payment
tracking).

Later, only with evidence: lead marketplace, supplier connectivity, hotels/buses/cruises
inventory, payment gateway, traveller app, consumer marketplace, second niche.

## 3. Architecture

### Agreed
- **Modular monolith:** one Next.js 16 app, one PostgreSQL + Prisma database. No microservices.
- **Identity:** one user account with memberships in tenants. Leaning toward Better Auth
  (organization plugin); confirm in Phase 0.
- **Boundaries enforced in code.** The platform core never imports an industry pack. Packs plug
  in through a module manifest.
- **AI produces validated data, never executed code:** propose → validate (Zod) → human
  approves → audit. AI never decides prices, taxes, availability, permissions, booking state, or
  sends or publishes on its own.
- **Money:** decimal-safe, explicit currency, defined GST and rounding rules, totals computed on
  the server. A sent quote is immutable; edits create a new version.
- **Starter kits** are per-feature references, not a base. Check license, server-side tenant
  scoping and Next 16 compatibility.
- **Lead marketplace** is out of the MVP.

### Proposed (awaiting confirmation)
- **Tenancy:** shared database, `tenantId` on every tenant-owned row, a tenant-aware data layer,
  Postgres RLS as a backstop, cross-tenant tests from the first migration. Hosted on our
  infrastructure in an India region. Bring-your-own-database is rejected: agencies don't have
  databases, and we couldn't guarantee backups, migrations or uptime. Because every query goes
  through the data layer, one tenant can later move to a dedicated database (enterprise or
  medical tier).
- **Repo:** a new `techvinya` monorepo, still deployed as one app:
  `apps/platform` (workspace + admin + every tenant's public site), `apps/marketing`, and
  `packages/{core, crm, documents, sites, ai, ui, blocks, care, grow, connect, industry-travel, db}`.
- **Day-1 foundations** (expensive to add later): business units under tenant, module manifest
  + registry, block registry with Zod prop schemas and AI descriptions, versioned SiteSpec,
  entitlements (plan → features and limits), domain events + outbox, a service layer as the only
  way in, explicit currency/timezone/locale, audit log, capability-request log.
- **Designed for but built later:** per-tenant databases, SSO, public API keys and webhooks UI,
  multi-region hosting, third-party module marketplace, sandboxed custom code.
- **AI site generation:** guided interview → AI fills a SiteSpec (profile, theme tokens, pages
  built from registered blocks, starter packages) → validate → preview rendered by our own
  components → owner approves → immutable published version.
- **Capability ladder:** use an existing module/block → compose from generic primitives
  (a bounded content-collections engine, forms, list/detail blocks; never money, bookings or
  permissions) → log a capability request → cluster → notify the team → build it properly →
  add it to the registry → notify the tenants who asked.

### Researched (2026-10-21), awaiting a choice
Verify prices and regions on the providers' own pages before committing.

- **Hosting:** Vercel Pro, functions pinned to `bom1` (Mumbai, AWS ap-south-1). Custom
  domains: unlimited on Pro (soft limit 100k per project), automatic SSL; wildcard subdomains
  need Vercel nameservers. Vercel-specific calls (the domains API) go behind an adapter so we
  can move hosts later.
- **Postgres:** Neon (used by dy) shows no Mumbai region (Singapore is the nearest) and a
  project's region can't be changed later. Supabase offers ap-south-1 Mumbai. Proposal:
  Supabase Postgres in Mumbai, used only as Postgres through Prisma (not its auth or storage, to
  avoid lock-in). Alternative: AWS RDS in Mumbai (more to operate).
- **Other services:** Cloudflare R2 for files (dy and itnerika already use it), Resend for
  email, Sentry for errors, plus an uptime monitor.
- **AI:** provider-agnostic through the Vercel AI SDK, with Claude as the default. Choose the
  model per task by running a small eval on real enquiries and itineraries. Claude prices on
  2026-10-21 (per million input/output tokens): Haiku 5.5 $0.10/$0.50, Sonnet 5.5 $2/$10,
  Opus 5.5 $4/$20. Gemini also has cheap Flash tiers, but published prices conflict, so check
  Google's page. Send only the data a task needs; traveller details are personal data under
  DPDP.
- **Billing:** Razorpay Subscriptions for Indian agencies (about 2% + GST; UPI Autopay is
  capped at ₹15,000 per debit without extra authentication, so larger or annual plans need a
  card mandate or an invoice). Tech Vinya issues its own GST invoices. Dodo Payments (merchant
  of record, about 4% + $0.40 plus international and subscription surcharges) for overseas
  customers later. Both sit behind one billing adapter. Pricing model: setup fee + monthly.

### Settled
- itnerika is the user's travel side project and only a reference. Tech Vinya doesn't replace it
  or migrate its users.
- CrymeArt and SoundEffectPro stay as Tech Vinya products: proof of what we build and how we
  started. Real past clients and their reviews will be listed later (never invented).

### Open
- New monorepo, or reuse this repository?
- Final picks for hosting, database provider, default AI models and billing (see Researched).

## 4. Reference projects

Used for research, per-feature references, gaps and lessons learned. Never forked wholesale.

| Project | Strongest at |
|---|---|
| dy (DreamsYatri) | Package pricing engine, itinerary/route builder, sales CRM, quotes, bookings, payments, amendments, supplier settlement, RBAC, SEO, ads attribution, money tests. Single-tenant. |
| itnerika | Multi-agency SaaS shape: onboarding, company pages, employees and permissions, superadmin, Lead API with idempotency, invoice and voucher builders, billing, `UI-UX.md`. MongoDB, so re-model the data. |
| travel_1 (Kartografer) | AI propose → preview → apply, selected-vs-options items, chunked generation, key failover, PDF. No license: patterns only. |
| travel_2 (atrips) | Tenant model, chat planning UX, maps, collaboration. Apache-2.0. |
| travel_3 | Scraping and Stripe demo. Low value. |

## 5. Roadmap

Phases overlap. Progress depends on passing each **gate**, not on the calendar.

**Business track:** days 1–15 interview 12–15 owners and offer paid pilots
(gate: 2–3 paid pilot commitments). Days 61–90 convert pilots (gate: 3–5 paying agencies).
Acquisition: outreach and partners first, then the demo, case studies (with permission), and
search-intent pages.

| Phase | Days | Deliverables | Gate |
|---|---|---|---|
| 0. Groundwork | 1–5 | Repo, CI, `CLAUDE.md`, `architecture.md` + decision log, `feature-map.md`, starter-kit evaluation, manifest, block registry and SiteSpec formats | Docs agreed, CI green |
| 1. Prove generation | 6–25 | Core (tenancy, auth/orgs, business units, entitlements, audit, events, settings, files, email) + AI interview → SiteSpec → preview → publish, one travel template, capability-request log | Branded preview in minutes; cross-tenant tests pass |
| 2. Make it functional | 20–35 | Travel pack via the manifest: catalog, itineraries, rates, pricing + margin, package editor, enquiry → lead | Owner makes routine edits alone |
| 3. Close the loop | 35–60 | CRM, documents (versioned quotes, GST, PDF), bookings and payment records, dashboard, AI helpers (WhatsApp chat → lead, notes → itinerary) | Full workflow end to end; pilots live |
| 4. Recurring value | 60–90 | Care, Grow, Connect on the event stream; custom domains; billing; capability-request clustering and alerts | 3–5 paying agencies |

Build more only when there is repeated pain, a paid commitment, weekly usage, and evidence that
customers would keep paying.

## 6. Working with Claude

For each feature:
1. **Spec:** goal, acceptance criteria, data model, exact reference files, past problems to
   avoid, tests.
2. **Plan:** required for schema, auth and money changes.
3. **Build:** small commits; lint, typecheck and tests run before reporting.
4. **Review:** `/code-review`. A person reviews migrations, authorization and money code.
5. **Verify:** run the app and check the flow on desktop and mobile.

Never give Claude production credentials or let it run production migrations.

## 7. Decision log

| Date | Decision |
|---|---|
| 2026-10-21 | Tech Vinya *is* the niche AI website-builder platform; travel is the first niche. |
| 2026-10-21 | PostgreSQL + Prisma; modular monolith; one account with tenant memberships; enforced module boundaries. |
| 2026-10-21 | Reference projects and starter kits are compared per feature; nothing is forked wholesale. |
| 2026-10-21 | Lead marketplace is deferred until after the MVP. |
| 2026-10-21 | itnerika is a reference only; CrymeArt and SoundEffectPro stay as Tech Vinya showcase products. |
