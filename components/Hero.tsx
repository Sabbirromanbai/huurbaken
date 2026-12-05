"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { useLanguage } from "./i18n";
import { Reveal } from "./Reveal";
import {
  FieldError,
  SuccessMark,
  inputClass,
  labelClass,
  selectClass,
} from "./form-ui";

/**
 * Hand-drawn layered skyline: Dutch gabled houses in three depths,
 * a beacon tower throwing soft light beams, lit windows, a church
 * spire and shimmering water reflections at the base. Pure SVG.
 */
function Skyline() {
  return (
    <svg
      viewBox="0 0 1440 230"
      preserveAspectRatio="none"
      className="block h-[130px] w-full sm:h-[180px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="beamL" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stopColor="#F2A33C" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F2A33C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beamR" x1="1" y1="0" x2="0" y2="0.35">
          <stop offset="0%" stopColor="#F2A33C" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F2A33C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* far row — palest silhouettes */}
      <g fill="#0B2545" opacity="0.045">
        <rect x="40" y="92" width="150" height="126" />
        <polygon points="30,92 115,48 200,92" />
        <rect x="290" y="70" width="180" height="148" />
        <polygon points="280,70 380,20 480,70" />
        <rect x="540" y="98" width="130" height="120" />
        <polygon points="532,98 605,60 678,98" />
        <rect x="860" y="78" width="170" height="140" />
        <polygon points="850,78 945,30 1040,78" />
        {/* church spire */}
        <rect x="1150" y="120" width="64" height="98" />
        <polygon points="1142,120 1182,44 1222,120" />
        <rect x="1179" y="26" width="6" height="20" />
        <rect x="1300" y="96" width="120" height="122" />
        <polygon points="1292,96 1360,58 1428,96" />
      </g>

      {/* mid row */}
      <g fill="#0B2545" opacity="0.085">
        <path d="M170 218 V132 L232 88 L294 132 V218 Z" />
        <rect x="420" y="108" width="140" height="110" />
        <polygon points="412,108 490,66 568,108" />
        <path d="M660 218 V124 q34 -30 68 0 V218 Z" />
        <rect x="800" y="116" width="120" height="102" />
        <path d="M990 218 V128 L1052 84 L1114 128 V218 Z" />
        <rect x="1240" y="122" width="130" height="96" />
      </g>

      {/* beacon light beams, behind the front row */}
      <g className="beacon-beam">
        <polygon points="742,42 742,66 330,150 330,104" fill="url(#beamL)" />
        <polygon points="742,42 742,66 1154,150 1154,104" fill="url(#beamR)" />
      </g>

      {/* front row — detailed gabled houses */}
      <g fill="#0B2545" opacity="0.16">
        {/* stepped gable */}
        <path d="M104 218 V128 h14 v-13 h17 v13 h17 v-13 h17 v13 h14 v90 Z" />
        <rect x="140" y="96" width="9" height="20" />
        {/* bell gable */}
        <path d="M238 218 V120 q42 -36 84 0 V218 Z" />
        {/* point gable with chimney */}
        <path d="M368 218 V134 L442 76 L516 134 V218 Z" />
        <rect x="486" y="82" width="10" height="24" />
        {/* flat-front block with cornice */}
        <rect x="566" y="110" width="138" height="108" />
        <rect x="560" y="102" width="150" height="9" />
        {/* neck gable */}
        <path d="M892 218 V142 q7 -5 7 -16 v-9 h26 v9 q0 11 7 16 V218 Z" />
        {/* stepped gable, mirrored rhythm */}
        <path d="M986 218 V134 h14 v-13 h17 v13 h17 v-13 h17 v13 h14 v84 Z" />
        <rect x="1022" y="102" width="9" height="20" />
        {/* point gable */}
        <path d="M1136 218 V128 L1210 72 L1284 128 V218 Z" />
        {/* small house */}
        <path d="M1330 218 V146 L1380 106 L1430 146 V218 Z" />
      </g>

      {/* beacon tower, right of centre */}
      <g>
        <circle cx="742" cy="44" r="34" fill="#F2A33C" opacity="0.16" className="beacon-halo" />
        <circle cx="742" cy="44" r="17" fill="#F2A33C" opacity="0.22" className="beacon-halo" />
        <polygon points="724,218 733,72 751,72 760,218" fill="#0B2545" opacity="0.26" />
        <rect x="726" y="58" width="32" height="11" rx="2" fill="#0B2545" opacity="0.26" />
        <circle cx="742" cy="46" r="7.5" fill="#F2A33C" className="beacon-glow" />
        <g stroke="#F2A33C" strokeWidth="3" strokeLinecap="round" opacity="0.75">
          <line x1="742" y1="30" x2="742" y2="21" />
          <line x1="727" y1="36" x2="720" y2="29" />
          <line x1="757" y1="36" x2="764" y2="29" />
        </g>
      </g>

      {/* lit windows — warm, varied */}
      <g fill="#F2A33C">
        <rect x="130" y="146" width="10" height="14" rx="1.5" opacity="0.55" />
        <rect x="158" y="146" width="10" height="14" rx="1.5" opacity="0.35" />
        <rect x="272" y="140" width="10" height="14" rx="1.5" opacity="0.5" />
        <rect x="430" y="142" width="11" height="15" rx="1.5" opacity="0.6" />
        <rect x="596" y="132" width="11" height="14" rx="1.5" opacity="0.45" />
        <rect x="634" y="132" width="11" height="14" rx="1.5" opacity="0.6" />
        <rect x="596" y="162" width="11" height="14" rx="1.5" opacity="0.3" />
        <rect x="1014" y="150" width="10" height="14" rx="1.5" opacity="0.5" />
        <rect x="1198" y="140" width="11" height="15" rx="1.5" opacity="0.55" />
        <rect x="1368" y="158" width="10" height="13" rx="1.5" opacity="0.45" />
        <rect x="478" y="118" width="9" height="12" rx="1.5" opacity="0.4" />
      </g>

      {/* waterline + shimmering reflections */}
      <rect x="0" y="216" width="1440" height="2" fill="#0B2545" opacity="0.2" />
      <g strokeLinecap="round">
        <line x1="120" y1="224" x2="210" y2="224" stroke="#0B2545" strokeWidth="2" opacity="0.1" />
        <line x1="420" y1="226" x2="540" y2="226" stroke="#0B2545" strokeWidth="2" opacity="0.08" />
        <line x1="700" y1="224" x2="790" y2="224" stroke="#F2A33C" strokeWidth="2.5" opacity="0.35" />
        <line x1="716" y1="228" x2="772" y2="228" stroke="#F2A33C" strokeWidth="2" opacity="0.2" />
        <line x1="980" y1="225" x2="1090" y2="225" stroke="#0B2545" strokeWidth="2" opacity="0.09" />
        <line x1="1240" y1="224" x2="1330" y2="224" stroke="#0B2545" strokeWidth="2" opacity="0.1" />
      </g>
    </svg>
  );
}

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

export function Hero() {
  const { t } = useLanguage();
  return (
    <section
      id="top"
      className="grain relative overflow-hidden bg-[linear-gradient(180deg,#FCFAF4_0%,#F8F4EA_42%,#F3EBD7_76%,#EEDFC2_100%)]"
    >
      {/* ambient glows */}
      <div
        className="pointer-events-none absolute -top-40 right-[-8%] h-[480px] w-[480px] rounded-full bg-brand/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-56 -left-48 h-96 w-96 rounded-full bg-navy/6 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[38%] bottom-0 h-72 w-[560px] rounded-full bg-brand/12 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="pt-2 lg:pt-12">
            <p
              className="rise inline-flex items-center gap-2.5 rounded-full border border-navy/10 bg-white/75 px-4 py-2 text-[12.5px] font-bold tracking-[0.16em] text-navy/85 uppercase shadow-[0_2px_10px_-2px_rgba(11,37,69,0.12)] backdrop-blur"
              style={{ "--d": "0ms" } as CSSProperties}
            >
              <span className="relative flex h-2 w-2">
                <span className="dot-ring absolute inline-flex h-full w-full rounded-full bg-brand" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-dark" />
              </span>
              {t.hero.eyebrow}
            </p>
            <h1
              className="rise font-display mt-7 text-[42px] leading-[1.03] font-semibold text-balance text-navy sm:text-6xl xl:text-[72px]"
              style={{ "--d": "90ms" } as CSSProperties}
            >
              {t.hero.title}{" "}
              <span className="relative inline-block text-brand-dark italic">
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
              className="rise mt-6 max-w-xl text-lg leading-relaxed text-ink/78"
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
                  className="flex items-center gap-3 text-[16px] font-medium text-navy"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy shadow-[0_5px_12px_-3px_rgba(11,37,69,0.5)] ring-1 ring-navy/25">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 text-brand"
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
              className="pointer-events-none absolute -inset-5 rounded-[36px] bg-[radial-gradient(closest-side,rgba(242,163,60,0.32),transparent)] blur-xl"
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
      <div className="relative z-[2] mt-16">
        <Skyline />
      </div>
    </section>
  );
}

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section
      className="relative bg-[linear-gradient(180deg,#0C2749_0%,#081D39_100%)]"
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
