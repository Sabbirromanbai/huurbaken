"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./i18n";

function Skyline() {
  return (
    <svg
      viewBox="0 0 1440 130"
      preserveAspectRatio="none"
      className="block h-[70px] w-full sm:h-[100px]"
      aria-hidden="true"
    >
      <g fill="#0B2545" opacity="0.10">
        <rect x="0" y="70" width="120" height="60" />
        <polygon points="0,70 60,38 120,70" />
        <rect x="150" y="55" width="150" height="75" />
        <polygon points="140,55 225,18 310,55" />
        <rect x="335" y="78" width="100" height="52" />
        <polygon points="330,78 385,50 440,78" />
        <rect x="470" y="45" width="170" height="85" />
        <polygon points="460,45 555,6 650,45" />
        <rect x="680" y="66" width="120" height="64" />
        <polygon points="675,66 740,36 805,66" />
        <rect x="835" y="52" width="150" height="78" />
        <polygon points="828,52 910,14 992,52" />
        <rect x="1020" y="74" width="110" height="56" />
        <polygon points="1015,74 1075,46 1135,74" />
        <rect x="1160" y="58" width="140" height="72" />
        <polygon points="1152,58 1230,22 1308,58" />
        <rect x="1330" y="76" width="110" height="54" />
        <polygon points="1325,76 1385,50 1445,76" />
      </g>
      <g fill="#F2A33C" opacity="0.55">
        <circle cx="555" cy="2" r="3.5" />
        <circle cx="225" cy="12" r="3" />
        <circle cx="910" cy="8" r="3" />
        <circle cx="1230" cy="16" r="3" />
      </g>
    </svg>
  );
}

const inputClass =
  "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-[15px] text-navy placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/40 focus:outline-none";
const labelClass = "mb-1.5 block text-sm font-semibold text-navy";

function OfferForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/15">
          <svg
            viewBox="0 0 24 24"
            className="h-8 w-8 text-brand-dark"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <h3 className="font-display mt-5 text-2xl font-semibold text-navy">
          {t.hero.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/75">
          {t.hero.successBody}
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-cream"
        >
          {t.hero.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <h3 className="font-display text-[22px] leading-snug font-semibold text-navy">
          {t.hero.formTitle}
        </h3>
        <p className="mt-1 text-sm text-ink/70">{t.hero.formSub}</p>
      </div>

      <div>
        <label htmlFor="address" className={labelClass}>
          {t.hero.address}
        </label>
        <input
          id="address"
          name="address"
          required
          placeholder={t.hero.addressPh}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="type" className={labelClass}>
            {t.hero.type}
          </label>
          <select id="type" name="type" className={inputClass}>
            {t.hero.typeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="units" className={labelClass}>
            {t.hero.units}
          </label>
          <input
            id="units"
            name="units"
            type="number"
            min="1"
            required
            placeholder={t.hero.unitsPh}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="name" className={labelClass}>
          {t.hero.name}
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder={t.hero.namePh}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            {t.hero.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t.hero.emailPh}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            {t.hero.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder={t.hero.phonePh}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-brand py-3.5 text-base font-bold text-navy shadow-md transition hover:bg-brand-dark"
      >
        {t.hero.submit}
      </button>
      <p className="text-center text-[13px] text-ink/60">{t.hero.note}</p>
    </form>
  );
}

export function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="pt-2 lg:pt-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 px-3.5 py-1.5 text-[13px] font-semibold tracking-wide text-navy/80 uppercase">
              <span className="h-2 w-2 rounded-full bg-brand" />
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-navy sm:text-5xl xl:text-[56px]">
              {t.hero.title}{" "}
              <span className="text-brand-dark italic">{t.hero.highlight}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
              {t.hero.sub}
            </p>
            <ul className="mt-7 space-y-3">
              {t.hero.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[16px] font-medium text-navy"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 text-brand"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            id="bod"
            className="scroll-mt-28 rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,37,69,0.35)] sm:p-8"
          >
            <OfferForm />
          </div>
        </div>
      </div>
      <div className="relative mt-14">
        <Skyline />
      </div>
    </section>
  );
}

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section className="bg-navy">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {t.trust.map((item) => (
          <div key={item.label} className="text-center">
            <p className="font-display text-3xl font-semibold text-brand sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 text-sm font-medium tracking-wide text-cream/75 uppercase">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
