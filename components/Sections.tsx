"use client";

import { useLanguage } from "./i18n";
import { Reveal } from "./Reveal";

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.22em] uppercase ${
        dark ? "text-brand" : "text-brand-dark"
      }`}
    >
      <span
        className={`h-px w-7 bg-gradient-to-r from-transparent ${
          dark ? "to-brand/70" : "to-brand-dark/60"
        }`}
        aria-hidden="true"
      />
      {children}
      <span
        className={`h-px w-7 bg-gradient-to-l from-transparent ${
          dark ? "to-brand/70" : "to-brand-dark/60"
        }`}
        aria-hidden="true"
      />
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
      <h2 className="font-display mt-4 text-[34px] leading-[1.12] font-semibold text-balance text-navy sm:text-[42px]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-ink/70">{sub}</p>}
      <div
        className="mx-auto mt-7 flex items-center justify-center gap-2.5"
        aria-hidden="true"
      >
        <span className="h-px w-14 bg-gradient-to-r from-transparent to-brand/80" />
        <span className="h-[7px] w-[7px] rotate-45 bg-brand shadow-[0_0_0_3px_rgba(242,163,60,0.18)]" />
        <span className="h-px w-14 bg-gradient-to-l from-transparent to-brand/80" />
      </div>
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
            className="absolute top-10 right-[10%] left-[10%] hidden border-t border-dashed border-navy/18 lg:block"
            aria-hidden="true"
          />
          {t.how.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 110}>
              <div className="group relative lg:px-2">
                <span
                  className="font-display block bg-gradient-to-b from-navy/18 via-navy/10 to-navy/3 bg-clip-text text-[84px] leading-none font-semibold text-transparent transition-all duration-500 select-none group-hover:from-brand-dark/35 group-hover:via-brand/20 group-hover:to-brand/5"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative z-10 -mt-7 flex h-11 w-11 items-center justify-center rounded-full bg-navy shadow-[0_10px_20px_-8px_rgba(11,37,69,0.6)] ring-4 ring-cream transition-transform duration-500 group-hover:scale-110">
                  <span className="font-display text-base font-semibold text-brand">
                    {index + 1}
                  </span>
                </span>
                <h3 className="font-display mt-5 text-[22px] font-semibold text-navy">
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
          <div className="overflow-hidden rounded-3xl border border-navy/10 shadow-[0_28px_60px_-28px_rgba(11,37,69,0.45)] ring-1 ring-navy/5">
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="bg-[linear-gradient(120deg,#0B2545_0%,#14365F_100%)] text-cream">
                  <th scope="col" className="px-5 py-5 font-semibold sm:px-7">
                    {t.compare.colAspect}
                  </th>
                  <th scope="col" className="px-5 py-5 font-semibold text-brand sm:px-7">
                    {t.compare.colUs}
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-5 font-semibold text-cream/70 sm:table-cell sm:px-7"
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
              <article className="group relative flex h-full gap-5 overflow-hidden rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_2px_8px_rgba(11,37,69,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_26px_50px_-22px_rgba(217,138,31,0.4)] hover:ring-1 hover:ring-brand/50 sm:p-7">
                <span
                  className="font-display pointer-events-none absolute -top-3 right-4 text-[64px] leading-none font-semibold text-navy/5 transition-colors duration-300 select-none group-hover:text-brand/15"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy shadow-[0_8px_16px_-6px_rgba(11,37,69,0.5)] transition-all duration-300 group-hover:bg-[linear-gradient(140deg,#F8C169,#F2A33C)] group-hover:shadow-[0_10px_20px_-6px_rgba(217,138,31,0.6)]">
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
                <div className="relative">
                  <h3 className="font-display text-[22px] font-semibold text-navy">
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
          <div className="relative mx-auto max-w-3xl py-6 text-center">
            <span
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent"
              aria-hidden="true"
            />
            <span
              className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent"
              aria-hidden="true"
            />
            <span
              className="absolute top-1/2 -left-1 hidden h-[7px] w-[7px] -translate-y-1/2 rotate-45 bg-brand sm:block"
              aria-hidden="true"
            />
            <span
              className="absolute top-1/2 -right-1 hidden h-[7px] w-[7px] -translate-y-1/2 rotate-45 bg-brand sm:block"
              aria-hidden="true"
            />
            <p className="text-[15px] leading-relaxed font-medium text-navy">
              {t.buy.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section
      id="over-ons"
      className="grain relative scroll-mt-20 overflow-hidden bg-[linear-gradient(165deg,#0E2C52_0%,#0B2545_45%,#081D39_100%)]"
    >
      <div
        className="pointer-events-none absolute -top-32 right-[8%] h-96 w-96 rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand/6 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow dark>{t.about.eyebrow}</Eyebrow>
            <h2 className="font-display mt-4 text-[34px] leading-[1.12] font-semibold text-balance text-cream sm:text-[42px]">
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
            <div className="mt-10 flex items-center gap-4">
              <span
                className="h-px w-12 bg-gradient-to-r from-brand/80 to-transparent"
                aria-hidden="true"
              />
              <p className="font-display text-lg text-brand italic">
                {t.about.signature}
              </p>
            </div>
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
              <figure className="relative border-l-2 border-brand pl-6">
                <span
                  className="font-display pointer-events-none absolute -top-9 left-3 text-[92px] leading-none text-brand/22 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="font-display relative text-[22px] leading-snug font-medium text-cream italic">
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
