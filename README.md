# Huurbaken

A premium one-page website for **Huurbaken**, a (fictional) German company that
buys rental houses and apartment buildings directly from owners — no agent, no
hassle. Built for a 24-hour build challenge.

> Huurbaken is a fictional company created for a design challenge. All figures
> and contact details on the site are examples, and the footer says so.

## Features

- **Dutch + English** with a header language toggle (NL is the default). One
  dictionary + a small React context — every string on the page switches,
  including both forms and the FAQ.
- **Offer form in the hero**: address, property type, number of units, name,
  email and phone. Submitting shows a success state (demo — no backend).
- Sections, in order: header with CTA → hero + offer form → trust strip →
  4-step "How it works" → comparison table vs. a traditional agent →
  "What we buy" cards → About → FAQ (6 questions, accordion) → Contact
  (details + working form with success state) → footer with honesty note.
- Fully responsive (mobile menu, adaptive comparison table), no stock photos —
  all visuals are CSS/SVG, including the skyline and house illustrations.
- Original logo: a house with a beacon light on the roof ("baken" is Dutch for
  beacon), drawn as SVG; the same mark is the favicon (`app/icon.svg`).

## Tech stack

Everything used to build this site, at a glance:

| Area | Technology |
| ---- | ---------- |
| Framework | [Next.js](https://nextjs.org) 16 — **App Router**, statically rendered |
| UI library | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 — theme tokens + custom keyframes in `app/globals.css`, no CSS framework components |
| Logo & favicon | Custom hand-made SVG logo (house + beacon mark) — `components/Logo.tsx`, `public/logo.svg`, favicon in `app/icon.svg` |
| Illustrations | Hand-drawn inline SVG only (layered Dutch skyline, beacon tower, house motifs) — zero stock photos, zero image files |
| Fonts | **Fraunces** (display serif) + **Inter** (body), loaded via `next/font/google` |
| Internationalisation | Hand-rolled NL/EN i18n — React context + a fully typed dictionary (`components/i18n.tsx`); the English dictionary is type-checked against the Dutch one, so no string can be missed |
| Forms | Client-side React forms with validation, inline errors and personalised success states (demo — no backend) |
| Animation | Hand-written CSS keyframes + IntersectionObserver scroll reveals; fully respects `prefers-reduced-motion` |
| Hosting | Deployed on [Vercel](https://vercel.com) |
| Source | Hosted on GitHub |

## Colours

| Token      | Hex       | Use                              |
| ---------- | --------- | -------------------------------- |
| Navy       | `#0B2545` | Trust / headings / sections      |
| Navy mid   | `#14365F` | Gradient depth on dark sections  |
| Navy deep  | `#061831` | Footer base                      |
| Amber      | `#F2A33C` | Beacon / CTA / accents           |
| Amber dark | `#CF8317` | CTA hover, small highlights      |
| Amber light| `#F8C169` | Gradient highlights              |
| Off-white  | `#F7F5F0` | Background ("cream")             |
| Parchment  | `#FBF8F1` | Card-hover warmth                |
| Sand       | `#EFE5CF` | Hero horizon tone                |
| Ink        | `#2B3A4A` | Body text                        |

## Project structure

```
app/
  layout.tsx      Fonts (Inter + Fraunces) and metadata
  page.tsx        Page composition
  globals.css     Tailwind v4 theme (brand colours + fonts)
  icon.svg        Favicon — the house + beacon mark
components/
  i18n.tsx        NL + EN dictionary, LanguageProvider, useLanguage hook
  form-ui.tsx     Shared premium form styling, field errors, success mark
  Reveal.tsx      IntersectionObserver scroll-reveal wrapper
  Logo.tsx        Inline SVG logo (mark + wordmark)
  Header.tsx      Sticky header, nav, NL|EN toggle, mobile menu
  Hero.tsx        Hero, offer form (success state), trust strip, skyline SVG
  Sections.tsx    How it works, comparison table, what we buy, about
  Closing.tsx     FAQ accordion, contact (details + form), footer
public/
  logo.svg        Standalone logo lockup
```

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```
