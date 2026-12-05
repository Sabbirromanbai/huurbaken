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

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + React 19
- TypeScript
- Tailwind CSS v4 (theme tokens in `app/globals.css`)
- Fonts via `next/font/google`: **Inter** (body) + **Fraunces** (display)

## Colours

| Token      | Hex       | Use                         |
| ---------- | --------- | --------------------------- |
| Navy       | `#0B2545` | Trust / headings / sections |
| Navy deep  | `#071A33` | Footer, hover states        |
| Amber      | `#F2A33C` | Beacon / CTA / accents      |
| Amber dark | `#D98A1F` | CTA hover, small highlights |
| Off-white  | `#F7F5F0` | Background ("cream")        |
| Ink        | `#2B3A4A` | Body text                   |

## Project structure

```
app/
  layout.tsx      Fonts (Inter + Fraunces) and metadata
  page.tsx        Page composition
  globals.css     Tailwind v4 theme (brand colours + fonts)
  icon.svg        Favicon — the house + beacon mark
components/
  i18n.tsx        NL + EN dictionary, LanguageProvider, useLanguage hook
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
