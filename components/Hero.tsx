"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./i18n";
import { FieldError, SuccessMark, inputClass, labelClass } from "./form-ui";

/**
 * Hand-drawn layered skyline: Dutch gabled houses in two depths,
 * a beacon tower with a soft glowing light, lit windows and a
 * waterline at the base. Pure SVG, no images.
 */
function Skyline() {
  return (
    <svg
      viewBox="0 0 1440 190"
      preserveAspectRatio="none"
      className="block h-[110px] w-full sm:h-[150px]"
      aria-hidden="true"
    >
      {/* back row — pale silhouettes */}
      <g fill="#0B2545" opacity="0.06">
        <rect x="60" y="80" width="130" height="110" />
        <polygon points="50,80 125,40 200,80" />
        <rect x="300" y="60" width="170" height="130" />
        <polygon points="290,60 385,14 480,60" />
        <rect x="560" y="86" width="120" height="104" />
        <polygon points="552,86 620,50 688,86" />
        <rect x="880" y="66" width="160" height="124" />
        <polygon points="870,66 960,20 1050,66" />
        <rect x="1130" y="84" width="140" height="106" />
        <polygon points="1120,84 1200,44 1280,84" />
      </g>

      {/* front row — gabled houses */}
      <g fill="#0B2545" opacity="0.13">
        {/* stepped gable */}
        <path d="M120 190 V110 h14 v-12 h16 v12 h16 v-12 h16 v12 h14 v80 Z" />
        {/* bell gable */}
        <path d="M250 190 V104 q40 -34 80 0 V190 Z" />
        {/* point gable */}
        <path d="M380 190 V118 L450 66 L520 118 V190 Z" />
        {/* flat-front block */}
        <rect x="570" y="96" width="130" height="94" />
        {/* stepped gable, mirrored rhythm */}
        <path d="M750 190 V116 h14 v-12 h16 v12 h16 v-12 h16 v12 h14 v74 Z" />
        {/* point gable */}
        <path d="M900 190 V112 L972 58 L1044 112 V190 Z" />
        {/* bell gable */}
        <path d="M1090 190 V108 q38 -32 76 0 V190 Z" />
        {/* small house */}
        <path d="M1220 190 V128 L1276 88 L1332 128 V190 Z" />
      </g>

      {/* beacon tower, right of centre */}
      <g>
        <circle cx="742" cy="30" r="26" fill="#F2A33C" opacity="0.18" className="beacon-halo" />
        <polygon points="726,190 734,58 750,58 758,190" fill="#0B2545" opacity="0.22" />
        <rect x="728" y="44" width="28" height="10" rx="2" fill="#0B2545" opacity="0.22" />
        <circle cx="742" cy="34" r="7" fill="#F2A33C" className="beacon-glow" />
        <g stroke="#F2A33C" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <line x1="742" y1="18" x2="742" y2="10" />
          <line x1="728" y1="24" x2="722" y2="18" />
          <line x1="756" y1="24" x2="762" y2="18" />
        </g>
      </g>

      {/* lit windows */}
      <g fill="#F2A33C" opacity="0.5">
        <rect x="146" y="128" width="10" height="14" rx="1.5" />
        <rect x="172" y="128" width="10" height="14" rx="1.5" />
        <rect x="282" y="120" width="10" height="14" rx="1.5" />
        <rect x="438" y="126" width="11" height="15" rx="1.5" />
        <rect x="600" y="116" width="11" height="14" rx="1.5" />
        <rect x="636" y="116" width="11" height="14" rx="1.5" />
        <rect x="958" y="122" width="11" height="15" rx="1.5" />
        <rect x="1118" y="126" width="10" height="14" rx="1.5" />
        <rect x="1266" y="138" width="10" height="13" rx="1.5" />
      </g>

      {/* waterline */}
      <rect x="0" y="188" width="1440" height="2" fill="#0B2545" opacity="0.18" />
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
          <select id="type" name="type" className={inputClass()}>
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
        className="w-full rounded-full bg-brand py-3.5 text-base font-bold text-navy shadow-md transition hover:bg-brand-dark active:scale-[0.99]"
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
      className="grain relative overflow-hidden bg-[linear-gradient(180deg,#FBF9F4_0%,#F7F5F0_55%,#F1EAD9_100%)]"
    >
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 -left-40 h-80 w-80 rounded-full bg-navy/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative z-[2] mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="pt-2 lg:pt-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white/70 px-3.5 py-1.5 text-[13px] font-semibold tracking-[0.14em] text-navy/80 uppercase">
              <span className="h-2 w-2 rounded-full bg-brand" />
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display mt-6 text-4xl leading-[1.06] font-semibold tracking-tight text-navy sm:text-5xl xl:text-[58px]">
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
            id="bod"
            className="relative scroll-mt-28 rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,37,69,0.35)] sm:p-8 lg:mt-4 lg:rotate-[0.4deg]"
          >
            <span
              className="absolute -top-3 right-8 rounded-full bg-navy px-3.5 py-1 text-[12px] font-bold tracking-[0.12em] text-brand uppercase"
              aria-hidden="true"
            >
              {t.trust[1].value}
            </span>
            <OfferForm />
          </div>
        </div>
      </div>
      <div className="relative z-[2] mt-14">
        <Skyline />
      </div>
    </section>
  );
}

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <section className="bg-navy" aria-label="Huurbaken in cijfers">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {t.trust.map((item, index) => (
          <div
            key={item.label}
            className={`text-center ${
              index > 0 ? "lg:border-l lg:border-cream/12" : ""
            }`}
          >
            <p className="font-display text-3xl font-semibold text-brand sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1 text-sm font-medium tracking-[0.12em] text-cream/75 uppercase">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
