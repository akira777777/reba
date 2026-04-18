# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Next.js 15 marketing site for a private addiction rehabilitation center near Almaty, Kazakhstan (working name «Таулы Жолы»). The site is built from a detailed product/design/ethics spec:

- Source of truth: [`prompt-rehab-center-almaty.md`](./prompt-rehab-center-almaty.md) — read this before making copy, structural, or design changes. It carries constraints that the code alone cannot express (tone of voice, ethical guardrails, Kazakh-law compliance, section ordering rationale).

The repo was scaffolded from that spec and is an in-progress implementation; missing pages/sections should be added per the spec, not invented.

## Commands

```bash
npm install
npm run dev      # local dev on :3000
npm run build
npm run start    # serve production build
npm run lint
```

There is no test suite configured. If adding tests, propose the framework choice before wiring it in.

## Architecture

- **App Router (`app/`)** with Server Components by default. Client components marked with `"use client"` only where needed (forms, animations, interactive UI).
- **Routing**: flat locale-less structure is used as a starting point; full spec calls for `app/[locale]/...` with `next-intl` (ru default, kk secondary). When adding i18n, thread the locale param through every page and move strings to `messages/ru.json` / `messages/kk.json`.
- **Components layering**:
  - `components/layout/` — persistent chrome (`EmergencyBar`, `Header`, `Footer`, `MobileNav`) rendered once from the root layout.
  - `components/sections/` — composable page sections consumed by `app/page.tsx` and inner pages. Each section is self-contained and can be reused across routes.
  - `components/forms/` — one `LeadForm` with variant presets (`anonymous | family | consultation | review`), not separate form components.
  - `components/ui/` — shadcn-style primitives (Button, Card, Dialog, Sheet, Accordion, Form inputs). Composed via `clsx`.
- **Form submission** flows: `LeadForm` → `POST /api/lead` (`app/api/lead/route.ts`). The route is a stub that logs and returns `{ ok: true }`; wire to a real intake channel (CRM / email / Telegram bot) when integrating.
- **Validation**: `zod` schemas in `lib/validators.ts`, resolved into `react-hook-form` via `@hookform/resolvers/zod`. Phone mask format: `+7 (7XX) XXX-XX-XX`.
- **Images**: `next/image` with `images.remotePatterns` allowing `images.unsplash.com`. Concrete photo IDs are pinned in the spec — reuse them rather than picking new ones at random.

## Styling

- **Tailwind CSS v4** via `@tailwindcss/postcss`. **No `tailwind.config.js`.** The palette, typography, and design tokens live in `app/globals.css` under `@theme { ... }`. Update that block to change tokens; don't add a config file.
- **Fonts**: `next/font` pairing Inter (body) + Playfair Display (headings, `letter-spacing: -0.02em`). The CSS variable is still `--font-fraunces` for historical reasons — the spec originally called for Fraunces, but Fraunces has no Cyrillic glyphs and the site is Russian-first. If you swap the font, keep the variable name or update it everywhere. H1 uses `clamp(2.5rem, 5vw, 4.5rem)`.
- **Rounded**: `rounded-2xl` for cards, `rounded-full` for buttons.
- **Motion**: `framer-motion` used only for `whileInView` fade-up on section reveal. No parallax, no 3D, no scroll-hijacking. Honor `prefers-reduced-motion`.

## Non-negotiable constraints

These come from the spec and Kazakhstani law. Violating them is a bug, not a style preference.

- **No outcome guarantees.** Never write «гарантируем излечение», «100% результат», «кодирование навсегда». Violates Art. 21 of the RK Code "On people's health."
- **No real-patient photos, even with consent.** Only nature, interiors, team (stock) — with placeholder note. No AI-generated "patient" imagery in medical context.
- **Reviews use initials only** (e.g. «А.М., 34 года, Алматы») with a standing disclaimer: «Имена изменены, публикация с письменного согласия».
- **Every form** has a PD-consent checkbox linking to `/privacy`, compliant with RK Law № 94-V on personal data.
- **24/7 emergency phone** must be visible and `tel:`-clickable on every page (`EmergencyBar` component, sticky top).
- **License block** (Минздрав РК) referenced in hero, footer, and a dedicated `/license` page with PDF scan (placeholder).
- **Red is not a primary color.** It's reserved for the emergency-line accent (`--color-danger`). The base palette is warm cream + forest green + muted gold.
- **No manipulative UX**: no "you're leaving!" exit intents, no "осталось 2 места по акции" counters, no newsletter modal pop-ups, no emoji (🌿✨) in headings — use `lucide-react` only.
- **Mobile-first is not optional.** 60% of traffic arrives from phones during a crisis. Verify every change at 375px before calling it done.
- **No statistics without methodology.** If showing success rates, always disclose sample size, observation window, and the definition of "success".

## When implementing new pages/sections

Before writing code, re-check the corresponding section in [`prompt-rehab-center-almaty.md`](./prompt-rehab-center-almaty.md): section order, headings, disclaimers, CTA wording, and ethical notes are all specified there. Deviations from the spec need a reason.

## Deployment

Deployed on Vercel from `main`. No `vercel.json` or `vercel.ts` — framework is auto-detected from `next.config.ts` and `package.json` at the **repo root** (the app used to live in a `rehab-site/` subdirectory, which broke auto-detection; flattened in commit `2052567`). If someone re-nests the app, update Vercel Project Settings → Root Directory to match, or Vercel will deploy empty output and serve 404 on every route.

All pages are statically pre-rendered at build (`○ Static`) except `/stories/[slug]` which is SSG via `generateStaticParams`. No Server Actions, no Edge Functions, no cron jobs — a single `POST /api/lead` serverless function is the only dynamic surface.

## Placeholders that must be replaced before production

Tracked separately from code but blocking for real launch:

- `lib/site.ts`: `phoneEmergency`/`phoneEmergencyTel` (currently `+7 (727) 000-00-00`), `licenseNumber` (`№ XXXX / XX-XX-20XX`), `whatsapp`/`telegram` handles.
- Company BIN `XXXXXXXXXXXX` — appears in `Footer.tsx`, `app/contacts/page.tsx`, `app/privacy/page.tsx`, `app/license/page.tsx`, `components/sections/Documents.tsx`.
- Prices in `components/sections/Prices.tsx` and `Programs.tsx` — all `от ₸ XXX 000`.
- `app/api/lead/route.ts` — stub returning `{ ok: true }`. Wire to real intake channel (CRM / email / Telegram bot) + add rate-limit before production.
- `public/downloads/` — empty; PDF scans (license, ethical code, oferta) referenced from `/license` and `/downloads` do not exist yet.
- Images — all from Unsplash. Replace with own photos of the facility and staff (with consent) before launch.
- Analytics — not wired. Spec calls for Yandex.Metrica + GA4 with a cookie consent banner.
