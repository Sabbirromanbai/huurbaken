"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Image from "next/image";
import { useLanguage } from "./i18n";
import { Reveal } from "./Reveal";
import {
  FieldError,
  SuccessMark,
  inputClass,
  labelClass,
  selectClass,
} from "./form-ui";

interface FormErrors {
  address?: string;
  units?: string;
  name?: string;
  email?: string;
}

function OfferForm() {
  const { t } = useLanguage();
  const [sentName, setSentName] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const address = String(data.get("address") ?? "").trim();
    const units = String(data.get("units") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    const next: FormErrors = {};
    if (!address) next.address = t.form.required;
    if (!units || Number(units) < 1) next.units = t.form.units;
    if (!name) next.name = t.form.required;
    if (!email) next.email = t.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = t.form.email;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSentName(name.split(" ")[0] || name);
    event.currentTarget.reset();
  };

  if (sentName !== null) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-8 text-center">
        <SuccessMark />
        <h3 className="font-display mt-5 text-2xl font-semibold text-navy">
          {t.hero.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/75">
          {t.hero.successPersonal(sentName)}
        </p>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/60">
          {t.hero.successBody}
        </p>
        <button
          onClick={() => setSentName(null)}
          className="mt-6 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-cream"
        >
          {t.hero.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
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
          placeholder={t.hero.addressPh}
          aria-invalid={!!errors.address}
          aria-describedby={errors.address ? "address-error" : undefined}
          className={inputClass(!!errors.address)}
        />
        {errors.address && (
          <FieldError id="address-error" message={errors.address} />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="type" className={labelClass}>
            {t.hero.type}
          </label>
          <select id="type" name="type" className={selectClass()}>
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
            placeholder={t.hero.unitsPh}
            aria-invalid={!!errors.units}
            aria-describedby={errors.units ? "units-error" : undefined}
            className={inputClass(!!errors.units)}
          />
          {errors.units && (
            <FieldError id="units-error" message={errors.units} />
          )}
        </div>
      </div>

      <div>
        <label htmlFor="name" className={labelClass}>
          {t.hero.name}
        </label>
        <input
          id="name"
          name="name"
          placeholder={t.hero.namePh}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(!!errors.name)}
        />
        {errors.name && <FieldError id="name-error" message={errors.name} />}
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
            placeholder={t.hero.emailPh}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(!!errors.email)}
          />
          {errors.email && (
            <FieldError id="email-error" message={errors.email} />
          )}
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
            className={inputClass()}
          />
        </div>
      </div>

      <button
        type="submit"
        className="cta w-full rounded-full bg-brand py-3.5 text-base font-bold text-navy shadow-[0_14px_28px_-10px_rgba(217,138,31,0.65)] transition-all duration-300 hover:-translate-y-px hover:bg-brand-dark hover:shadow-[0_18px_34px_-10px_rgba(217,138,31,0.7)] active:translate-y-0 active:scale-[0.99]"
      >
        {t.hero.submit}
      </button>
      <p className="text-center text-[13px] text-ink/60">{t.hero.note}</p>

      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 border-t border-navy/10 pt-4">
        {t.hero.assurance.map((item) => (
          <li
            key={item}
            className="flex items-center gap-1.5 text-[13px] font-medium text-navy/70"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-brand-dark"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </form>
  );
}

/**
 * Hero background — a real dusk photograph of Amsterdam's canal houses
 * (Damrak) by Max van den Oetelaar on Unsplash, served from the
 * Unsplash CDN. https://unsplash.com/photos/rvDMd5LvJRA
 */
const HERO_PHOTO_URL =
  "https://images.unsplash.com/photo-1605609075879-88e12425d47a?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" className="grain relative overflow-hidden bg-navy-deep">
      {/* dusk photo, slowly drifting (Ken Burns) beneath navy overlays */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="kenburns absolute inset-0">
          <Image
            src={HERO_PHOTO_URL}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_38%]"
          />
        </div>
        {/* navy gradient overlays — darkest on the text side */}
        <div className="absolute inset-0 bg-navy-deep/35" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,24,49,0.86)_0%,rgba(6,24,49,0.66)_46%,rgba(6,24,49,0.93)_100%)] lg:bg-[linear-gradient(100deg,rgba(6,24,49,0.95)_0%,rgba(6,24,49,0.8)_44%,rgba(11,37,69,0.42)_76%,rgba(11,37,69,0.22)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_78%_110%,rgba(242,163,60,0.22),transparent)]" />
        {/* soft animated amber glow behind the form side */}
        <div className="glow-pulse absolute top-[14%] right-[5%] h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
      </div>
      <div className="relative z-[2] mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="pt-2 lg:pt-12">
            <p
              className="rise inline-flex items-center gap-2.5 rounded-full border border-cream/25 bg-navy-deep/50 px-4 py-2 text-[12.5px] font-bold tracking-[0.16em] text-cream uppercase shadow-[0_2px_14px_-2px_rgba(0,0,0,0.45)] backdrop-blur-md"
              style={{ "--d": "0ms" } as CSSProperties}
            >
              <span className="relative flex h-2 w-2">
                <span className="dot-ring absolute inline-flex h-full w-full rounded-full bg-brand" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-dark" />
              </span>
              {t.hero.eyebrow}
            </p>
            <h1
              className="rise font-display mt-7 text-[42px] leading-[1.03] font-semibold text-balance text-cream sm:text-6xl xl:text-[72px]"
              style={{ "--d": "90ms" } as CSSProperties}
            >
              {t.hero.title}{" "}
              <span className="relative inline-block text-brand-light italic">
                {t.hero.highlight}
                <svg
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1.5 left-0 h-[0.3em] w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10 C 60 3, 140 3, 197 8"
                    fill="none"
                    stroke="#F2A33C"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>
              </span>
            </h1>
            <p
              className="rise mt-6 max-w-xl text-lg leading-relaxed text-cream/85"
              style={{ "--d": "180ms" } as CSSProperties}
            >
              {t.hero.sub}
            </p>
            <ul
              className="rise mt-8 space-y-3.5"
              style={{ "--d": "270ms" } as CSSProperties}
            >
              {t.hero.points.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-[16px] font-medium text-cream"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand shadow-[0_5px_14px_-3px_rgba(242,163,60,0.65)] ring-1 ring-brand-light/50">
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
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rise relative lg:mt-6"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            {/* warm glow behind the card */}
            <div
              className="glow-pulse pointer-events-none absolute -inset-5 rounded-[36px] bg-[radial-gradient(closest-side,rgba(242,163,60,0.38),transparent)] blur-xl"
              aria-hidden="true"
            />
            <div
              id="bod"
              className="relative scroll-mt-28 rounded-[26px] border border-navy/8 bg-white/[0.98] p-6 shadow-[0_2px_6px_rgba(11,37,69,0.05),0_32px_64px_-22px_rgba(11,37,69,0.38),0_64px_120px_-48px_rgba(217,138,31,0.35)] ring-1 ring-navy/5 sm:p-9 lg:rotate-[0.4deg]"
            >
              <span
                className="absolute inset-x-12 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-brand to-transparent"
                aria-hidden="true"
              />
              <span
                className="absolute -top-3.5 right-8 rounded-full bg-navy px-3.5 py-1.5 text-[12px] font-bold tracking-[0.12em] text-brand uppercase shadow-[0_8px_18px_-6px_rgba(11,37,69,0.55)] ring-1 ring-cream/15"
                aria-hidden="true"
              >
                {t.trust[1].value}
              </span>
              <OfferForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#0C2749_0%,#081D39_100%)]"
      aria-label="Huurbaken in cijfers"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_90%_at_50%_0%,rgba(242,163,60,0.1),transparent)]"
        aria-hidden="true"
      />
      {/* gentle light sweeping across the strip */}
      <div
        className="strip-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(100deg,transparent,rgba(242,163,60,0.08),transparent)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {t.trust.map((item, index) => (
          <Reveal
            key={item.label}
            delay={index * 100}
            className={`px-2 py-3 text-center lg:py-1 ${
              index > 0 ? "lg:border-l lg:border-cream/10" : ""
            }`}
          >
            <p className="font-display text-4xl font-semibold text-brand sm:text-[44px]">
              {item.value}
            </p>
            <p className="mt-2 text-[13px] font-semibold tracking-[0.18em] text-cream/72 uppercase">
              {item.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
