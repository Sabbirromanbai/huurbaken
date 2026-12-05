"use client";

import { useLanguage } from "./i18n";

function SectionHeading({
  title,
  sub,
}: {
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-lg text-ink/70">{sub}</p>}
    </div>
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="hoe-het-werkt" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading title={t.how.title} sub={t.how.sub} />
        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute top-7 right-[12%] left-[12%] hidden border-t-2 border-dashed border-navy/15 lg:block"
            aria-hidden="true"
          />
          {t.how.steps.map((step, index) => (
            <div key={step.title} className="relative text-center lg:px-2">
              <span className="font-display relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy text-xl font-semibold text-brand shadow-md">
                {index + 1}
              </span>
              <h3 className="font-display mt-5 text-xl font-semibold text-navy">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-ink/75">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Comparison() {
  const { t } = useLanguage();
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading title={t.compare.title} sub={t.compare.sub} />
        <div className="mt-12 overflow-hidden rounded-3xl border border-navy/10 shadow-[0_20px_50px_-30px_rgba(11,37,69,0.4)]">
          <table className="w-full text-left text-[15px]">
            <thead>
              <tr className="bg-navy text-cream">
                <th className="px-5 py-4 font-semibold sm:px-7">
                  {t.compare.colAspect}
                </th>
                <th className="px-5 py-4 font-semibold text-brand sm:px-7">
                  {t.compare.colUs}
                </th>
                <th className="hidden px-5 py-4 font-semibold text-cream/70 sm:table-cell sm:px-7">
                  {t.compare.colAgent}
                </th>
              </tr>
            </thead>
            <tbody>
              {t.compare.rows.map((row, index) => (
                <tr
                  key={row.aspect}
                  className={index % 2 === 0 ? "bg-cream" : "bg-white"}
                >
                  <th className="px-5 py-4 font-semibold text-navy sm:px-7">
                    {row.aspect}
                    <span className="mt-1 block text-sm font-normal text-ink/55 sm:hidden">
                      {row.agent}
                    </span>
                  </th>
                  <td className="px-5 py-4 font-medium text-navy sm:px-7">
                    <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand/25 align-middle">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3 text-brand-dark"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {row.us}
                  </td>
                  <td className="hidden px-5 py-4 text-ink/60 sm:table-cell sm:px-7">
                    {row.agent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const buyIcons = [
  // house
  <path
    key="house"
    d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10"
    strokeLinecap="round"
    strokeLinejoin="round"
  />,
  // building
  <path
    key="building"
    d="M6 21V4.5A1.5 1.5 0 0 1 7.5 3h6A1.5 1.5 0 0 1 15 4.5V21M3.5 21h17M9 7h1.5M9 11h1.5M9 15h1.5M13.5 21v-3.5h-3V21"
    strokeLinecap="round"
    strokeLinejoin="round"
  />,
  // portfolio / layers
  <path
    key="layers"
    d="m12 3.5 9 5-9 5-9-5 9-5ZM3.5 13.5l8.5 4.7 8.5-4.7"
    strokeLinecap="round"
    strokeLinejoin="round"
  />,
  // mixed / shop
  <path
    key="shop"
    d="M4.5 9.5 6 4h12l1.5 5.5a2.9 2.9 0 0 1-5.7 0 2.9 2.9 0 0 1-5.6 0 2.9 2.9 0 0 1-5.7 0ZM5.5 12.5V20h13v-7.5M9.5 20v-4h5v4"
    strokeLinecap="round"
    strokeLinejoin="round"
  />,
];

export function WhatWeBuy() {
  const { t } = useLanguage();
  return (
    <section id="wat-wij-kopen" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading title={t.buy.title} sub={t.buy.sub} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.buy.cards.map((card, index) => (
            <article
              key={card.title}
              className="group rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-brand"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  {buyIcons[index]}
                </svg>
              </span>
              <h3 className="font-display mt-5 text-xl font-semibold text-navy">
                {card.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
                {card.body}
              </p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-brand/40 bg-brand/10 px-6 py-4 text-center text-[15px] leading-relaxed font-medium text-navy">
          {t.buy.note}
        </p>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section id="over-ons" className="scroll-mt-20 bg-navy">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/85">
            {t.about.p1}
          </p>
          <p className="mt-4 leading-relaxed text-cream/70">{t.about.p2}</p>
          <ul className="mt-8 space-y-3">
            {t.about.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-3 font-medium text-cream"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 text-navy"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
          <svg viewBox="0 0 320 260" className="w-full">
            <rect x="30" y="90" width="110" height="130" rx="4" fill="#F7F5F0" opacity="0.14" />
            <polygon points="22,92 85,44 148,92" fill="#F7F5F0" opacity="0.2" />
            <rect x="180" y="60" width="120" height="160" rx="4" fill="#F7F5F0" opacity="0.1" />
            <polygon points="172,62 240,10 308,62" fill="#F7F5F0" opacity="0.16" />
            <circle cx="240" cy="6" r="5" fill="#F2A33C" />
            <g stroke="#F2A33C" strokeWidth="3" strokeLinecap="round" opacity="0.85">
              <line x1="240" y1="14" x2="228" y2="24" />
              <line x1="240" y1="16" x2="252" y2="24" />
            </g>
            <g fill="#F2A33C" opacity="0.9">
              <rect x="52" y="112" width="16" height="16" rx="2" />
              <rect x="86" y="112" width="16" height="16" rx="2" />
              <rect x="52" y="146" width="16" height="16" rx="2" />
              <rect x="86" y="146" width="16" height="16" rx="2" />
              <rect x="205" y="88" width="16" height="16" rx="2" />
              <rect x="240" y="88" width="16" height="16" rx="2" />
              <rect x="205" y="124" width="16" height="16" rx="2" />
              <rect x="240" y="124" width="16" height="16" rx="2" />
            </g>
            <rect x="72" y="182" width="22" height="38" rx="2" fill="#F2A33C" opacity="0.9" />
            <rect x="228" y="176" width="24" height="44" rx="2" fill="#F2A33C" opacity="0.9" />
          </svg>
        </div>
      </div>
    </section>
  );
}
