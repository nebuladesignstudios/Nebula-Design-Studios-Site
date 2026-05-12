# Nebula Design Studios

Premium web design agency website — built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and Framer Motion.

## Stack

- **Framework:** Next.js 16.2+ with App Router
- **Styling:** Tailwind CSS v4 (CSS-based config via `@theme {}` in `globals.css`)
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Payments:** Stripe (one-time + subscription, activated via env var)
- **Email:** Nodemailer (activated via SMTP env vars)
- **Theme:** next-themes with dark/light mode (`data-theme` attribute)

## Getting Started

```bash
npm install
npm run dev -- --port 3333
```

Open [http://localhost:3333](http://localhost:3333).

## Environment Variables

Rename `.env.local` and fill in the values:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your production URL (e.g. `https://nebuladesignstudios.com`) |
| `CONTACT_EMAIL` | Email address where form submissions are delivered |
| `SMTP_HOST` | SMTP server host (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (default `587`) |
| `SMTP_USER` | SMTP username / sending address |
| `SMTP_PASS` | SMTP password or app password |
| `STRIPE_SECRET_KEY` | Stripe secret key — activates checkout |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret for payment events |

Email and payments are gracefully disabled when their env vars are absent — forms log to console in development.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services preview, portfolio highlights, testimonials, pricing preview, CTA |
| `/services` | Full services page with all offerings |
| `/portfolio` | Filterable portfolio grid |
| `/portfolio/[slug]` | Case study detail pages |
| `/about` | About the studio |
| `/pricing` | Dual pricing: upfront packages + $175/mo all-inclusive plan |
| `/contact` | Contact form |
| `/faq` | FAQ accordion |
| `/consultation` | Booking form with calendar + time slot picker |

## Pricing Model

**Upfront packages** (one-time, hosting included):
- Starter — $299
- Professional — $699
- Premium — $999

**Monthly plan** — $175/month (design + development + hosting + unlimited edits + 24/7 support)

**Care Plan add-ons** (for upfront buyers): $79–$149/month

**Add-ons:** extra pages (+$100 each), blog (+$250), copywriting (+$200), logo (+$350)

## Activating Stripe

1. Set `STRIPE_SECRET_KEY` in `.env.local`
2. Update `stripeProductId` and `stripePriceId` in `src/lib/constants.ts` with your actual Stripe IDs
3. For subscriptions, create a recurring price in Stripe and set its ID in `MONTHLY_SUBSCRIPTION.stripePriceId`

## Content

All site copy, pricing, testimonials, portfolio projects, services, and FAQ items live in [`src/lib/constants.ts`](src/lib/constants.ts).

## Build

```bash
npm run build
```
