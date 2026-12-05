"use client";

import { useLanguage } from "./i18n";
import { Reveal } from "./Reveal";

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p
      className={`text-[13px] font-bold tracking-[0.22em] uppercase ${
        dark ? "text-brand" : "text-brand-dark"
      }`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {sub && <p className="mt-3 text-lg text-ink/70">{sub}</p>}
      <div className="mx-auto mt-6 h-px w-16 bg-brand" aria-hidden="true" />
    </div>
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  return (
    <section id="hoe-het-werkt" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={t.how.eyebrow}
          title={t.how.title}
          sub={t.how.sub}
        />
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute top-10 right-[10%] left-[10%] hidden border-t border-dashed border-navy/20 lg:block"
            aria-hidden="true"
          />
          {t.how.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 110}>
              <div className="relative lg:px-2">
                <span
                  className="font-display block text-[64px] leading-none font-semibold text-navy/12 select-none"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10 -mt-6 flex h-11 w-11 items-center justify-center rounded-full bg-navy shadow-md">
                  <span className="font-display text-base font-semibold text-brand">
                    {index + 1}
                  </span>
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink/75">
                  {step.body}
                </p>
              </div>
            </Reveal>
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
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={t.compare.eyebrow}
          title={t.compare.title}
          sub={t.compare.sub}
        />
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-[0_20px_50px_-30px_rgba(11,37,69,0.4)]">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-navy text-cream">
                  <th scope="col" className="px-5 py-4 font-semibold sm:px-7">
                    {t.compare.colAspect}
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold text-brand sm:px-7">
                    {t.compare.colUs}
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-4 font-semibold text-cream/70 sm:table-cell sm:px-7"
                  >
                    {t.compare.colAgent}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.compare.rows.map((row, index) => (
                  <tr
                    key={row.aspect}
                    className={`transition-colors hover:bg-brand/8 ${
                      index % 2 === 0 ? "bg-cream" : "bg-white"
                    }`}
                  >
                    <th scope="row" className="px-5 py-4 font-semibold text-navy sm:px-7">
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
                          aria-hidden="true"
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
        </Reveal>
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
  // Asymmetric editorial rhythm: wide, narrow, narrow, wide.
  const spans = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
  ];
  return (
    <section id="wat-wij-kopen" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <SectionHeading
          eyebrow={t.buy.eyebrow}
          title={t.buy.title}
          sub={t.buy.sub}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {t.buy.cards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={(index % 2) * 110}
              className={spans[index]}
            >
              <article className="group flex h-full gap-5 rounded-3xl border border-navy/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy transition-colors duration-300 group-hover:bg-brand">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-brand transition-colors duration-300 group-hover:text-navy"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    {buyIcons[index]}
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
                    {card.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="mx-auto max-w-3xl border-y border-brand/50 py-5 text-center text-[15px] leading-relaxed font-medium text-navy">
            {t.buy.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section id="over-ons" className="grain scroll-mt-20 bg-navy">
      <div className="relative z-[2] mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow dark>{t.about.eyebrow}</Eyebrow>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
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
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <p className="font-display mt-10 text-lg text-brand italic">
              {t.about.signature}
            </p>
          </div>

          <div className="lg:pt-14">
            <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
              <svg viewBox="0 0 320 240" className="w-full">
                <rect x="30" y="80" width="110" height="130" rx="4" fill="#F7F5F0" opacity="0.14" />
                <polygon points="22,82 85,36 148,82" fill="#F7F5F0" opacity="0.2" />
                <rect x="180" y="52" width="120" height="158" rx="4" fill="#F7F5F0" opacity="0.1" />
                <polygon points="172,54 240,4 308,54" fill="#F7F5F0" opacity="0.16" />
                <circle cx="240" cy="30" r="16" fill="#F2A33C" opacity="0.25" className="beacon-halo" />
                <circle cx="240" cy="30" r="5" fill="#F2A33C" className="beacon-glow" />
                <g fill="#F2A33C" opacity="0.9">
                  <rect x="52" y="102" width="16" height="16" rx="2" />
                  <rect x="86" y="102" width="16" height="16" rx="2" />
                  <rect x="52" y="136" width="16" height="16" rx="2" />
                  <rect x="86" y="136" width="16" height="16" rx="2" />
                  <rect x="205" y="80" width="16" height="16" rx="2" />
                  <rect x="240" y="80" width="16" height="16" rx="2" />
                  <rect x="205" y="116" width="16" height="16" rx="2" />
                  <rect x="240" y="116" width="16" height="16" rx="2" />
                </g>
                <rect x="72" y="172" width="22" height="38" rx="2" fill="#F2A33C" opacity="0.9" />
                <rect x="228" y="168" width="24" height="42" rx="2" fill="#F2A33C" opacity="0.9" />
              </svg>
            </div>

            <Reveal className="mt-10">
              <figure className="border-l-2 border-brand pl-6">
                <blockquote className="font-display text-[22px] leading-snug font-medium text-cream italic">
                  “{t.about.quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-cream/70">
                  <span className="font-semibold text-cream">
                    {t.about.quote.name}
                  </span>
                  <span className="block">{t.about.quote.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
