# ConnectRX: Grassroots Advocacy Landing Page

A responsive, accessible, 5-language landing page for the proposed New Jersey **ConnectRX** bill, which would require pharmacy chains with eight or more New Jersey locations to offer free translated labels, warnings, and interpretation in languages spoken by at least 1% of residents. Independent pharmacies would not be affected. The bill is modeled on New York's SafeRx law.

**Bill status (Dec 2026):** being drafted at the NJ Office of Legislative Services (OLS), not yet introduced. When that changes, update `CURRENT_STEP` in `components/Workflow.tsx`, plus `hero.status`, `journey.steps`, `action.letter.body`, `pillars.subtitle`, and the "Where is the bill now?" FAQ in every locale.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run check:locales  # verify all 5 dictionaries share the same keys and placeholders
npm run build && npm start
```

Requires Node 18.18+.

## Project structure

```
app/
  layout.tsx            Server layout: picks the initial locale (cookie → Accept-Language → en)
  page.tsx              Assembles the sections
  globals.css           Tailwind layers, shared component classes, per-script typography
  api/
    pledge/route.ts     POST: validates and records a petition signature, returns the district match
    letters/route.ts    POST: records a dispatched letter, returns recipient emails if configured
    impact/route.ts     GET: running totals (for your own tracking; not shown on the page)
components/
  Header.tsx            Sticky nav, mobile menu, CTA
  LanguageSwitcher.tsx  Accessible listbox; button text cycles "Your language" in all 5 languages
  RotatingTitle.tsx     Hero headline that cycles through all 5 languages (static for reduced motion)
  Hero.tsx              Bill status pill, rotating headline, CTAs, three key facts, label card
  LabelPreviewCard.tsx  Sample label opened flat: chosen language beside the English
  ActionCenter.tsx      3-step widget: details → district → editable letter → mailto dispatch
  DistrictFinder.tsx    Step 2: district from ZIP, "which town?" picker, town search, manual fallback
  Pillars.tsx           What the bill would require
  StateLaws.tsx         New York, California, Oregon, Nevada, and Washington rules, one row each, with official sources
  Workflow.tsx          Bill status: drafting, introduction, votes, governor (set CURRENT_STEP as it moves)
  RxLabel.tsx           Shared prescription-label mockup
  FAQ.tsx               Accessible accordion
  Footer.tsx, SectionHeading.tsx, SkipLink.tsx, icons.tsx
lib/
  fonts.ts              Inter, plus self-hosted Anek for Hindi (file and license in app/fonts/)
  useRotation.ts        Timed rotation hook (pauses on hover/focus, hidden tabs, reduced motion)
  rotation.tsx          Shared language clock so the hero title and language button always match
  locales.ts            Locale registry and metadata (native names, BCP 47 tags)
  i18n.tsx              LocaleProvider, useI18n(), t("dot.path", {vars})
  campaign.ts           Campaign config (URLs, baseline numbers, demo flag)
  districts.ts          ZIP → town → district matching and town search
  validation.ts         Shared client/server validation
  store.ts              In-memory tally (replace with your CRM/DB)
locales/                en, es, zh, pt, hi (.json)
data/
  nj-districts.json     ZIP → town → district data (generated, see below)
  nj-legislators.json   Each district's State Senator + 2 Assembly members, with official emails (generated)
scripts/check-locales.mjs
scripts/build-district-data.mjs
scripts/build-legislators.mjs
```

## Localization

- The site offers English plus each language spoken by at least 1% of New Jersey residents (the bill's own threshold). Figures and near misses are in `lib/locales.ts`.
- `locales/en.json` is the source of truth. Its TypeScript type (`Dictionary`) types every lookup.
- `npm run check:locales` (also run by `npm run build`) fails if any locale is missing a key, has an extra key, has a different array length, or changes a `{placeholder}`.
- The chosen language is saved in a `saferx-locale` cookie, so the server renders the right language and `<html lang>` on the next visit, with no flash or hydration mismatch. `?lang=es` links also work.
- Every language name in the switcher and preview tabs carries its own `lang` attribute so screen readers pronounce it correctly.
- **Translations were machine-drafted and need review by qualified translators before launch.** This is especially important for the medical label text under `label.*`.

## Before launch checklist

1. **District data:** `data/nj-districts.json` is built from U.S. Census data (2024 Gazetteer, 2020 ZIP-to-town relationship file, Census Geocoder's current legislative districts). Rebuild it after any redistricting: download the two Census files listed at the top of `scripts/build-district-data.mjs`, then run `node scripts/build-district-data.mjs <gazetteer.txt> <zcta_cousub.txt>`. Districts are whole towns except Newark (28, 29) and Jersey City (31, 32).
2. **Legislators:** `data/nj-legislators.json` comes from Open States (current NJ legislators, with official @njleg.org emails). Letters are addressed to each legislator by name and open in the supporter's own email app with all three addresses filled in. Rebuild after elections, appointments, or resignations: `curl -o nj.csv https://data.openstates.org/people/current/nj.csv && node scripts/build-legislators.mjs nj.csv`, then spot-check a few districts on https://www.njleg.gov/legislative-roster.
3. **Persistence:** `lib/store.ts` is in-memory. It resets on deploy and isn't shared across serverless instances. Connect your CRM or database in the `/api/pledge` and `/api/letters` routes, and add bot protection and rate limiting.
4. **Contact & social:** update `contactEmail` and `social` in `lib/campaign.ts`. Social links stay hidden while they are `#`.
5. **Legal:** add any required "Paid for by…" disclosure to the footer.

## Accessibility & color

| Pair | Contrast | Use |
|---|---|---|
| White on Blue `#2B62A8` | 6.1:1 | Buttons, selected tab, current bill step |
| Blue on Pale blue `#E8F0FA` | 5.4:1 | Links and icons |
| Pale blue on Deep blue `#1D3F6C` | 9.2:1 | Footer |
| Ink `#1E2731` on Pale blue | 13.2:1 | Body copy |
| Slate `#55606E` on Pale blue | 5.6:1 | Secondary text |
| Slate on Sand `#F6F2E9` | 5.7:1 | English lines in label warnings |
| Danger `#9B2C25` on `#F3F7FC` | 7.0:1 | Form errors |
| Field border `#8A95A3` on white | 3.0:1 | Input outlines (3:1 needed) |

Also included: skip link, visible focus rings, 44–48px touch targets, labelled form errors that receive focus, focus moved to each new step heading, ARIA tabs and accordion, reduced-motion support (animations, transitions), and per-script line-height and word-breaking for Hindi and Chinese.
