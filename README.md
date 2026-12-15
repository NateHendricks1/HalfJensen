# HalfJensen

Guided consumer web app for drafting US prenuptial agreements. Questionnaire → hybrid template + constrained AI draft → paywall → PDF/DOCX download.

**One-liner:** Prenups before the plot twist.

## Locked product decisions

| Topic | Decision |
|--------|----------|
| Pricing timing | Paywall **before** generate (exact price TBD) |
| Brand humor | Subtle / naming-only — no risky public-figure claims |
| Geography | **US only** (50 states + DC) for MVP |
| Collaboration | **Single-player** generate & download; partner invite optional later |
| Attorney review | Explicitly **deferred** |
| Domain | TBD (can ship on `*.vercel.app` first) |
| Generation | **Hybrid**: jurisdiction templates + constrained AI for slot polish & plain-language explanations |

## Stack (M0)

| Layer | Choice |
|--------|--------|
| Web | Next.js (App Router) + TypeScript |
| Hosting | Vercel (connect when ready) |
| DB | Postgres + Prisma 6 |
| Auth | Clerk or Auth.js (M2) |
| Payments | Stripe Checkout (M6) |
| AI | Provider-agnostic; OpenAI/Anthropic keys in env (M5) |
| Files | S3-compatible (R2/S3) for exports (M7) |

## Local setup

1. Install Node 20+ (LTS).
2. Copy env file:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL` to a Postgres URL (Neon/Supabase/local). For client generation only, a placeholder URL is enough:

```bash
DATABASE_URL="postgresql://user:pass@localhost:5432/halfjensen"
```

4. Install & generate:

```bash
npm install
npx prisma generate
npm run dev
```

5. When you have a real database:

```bash
npx prisma migrate dev --name init
```

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local Next.js server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run db:generate` | Prisma client |
| `npm run db:migrate` | Apply migrations (needs real `DATABASE_URL`) |
| `npm run db:studio` | Prisma Studio |

## Milestone status

- **M0 Foundations** — done (Next.js + Prisma scaffold; Vercel project linked locally)
- **M1 Marketing shell** — done
- **M1.5 Questionnaire** — done locally (localStorage; no auth)
- M2 Auth + single-player account (migrate local answers)
- M3 _(folded)_ authenticated save/resume with M2
- M4 Jurisdiction packs
- M5 Hybrid draft engine
- M6 Paywall & entitlements
- M7 Export
- M8 Partner invite (optional, non-blocking)
- M9 Hardening & launch

## Legal stance

Not a law firm. Not legal advice. Recommend independent counsel for each party before signing.
