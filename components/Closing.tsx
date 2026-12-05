"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./i18n";
import { Logo } from "./Logo";
import { Reveal } from "./Reveal";
import { FieldError, SuccessMark, inputClass, labelClass } from "./form-ui";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="inline-flex items-center gap-3 text-[13px] font-bold tracking-[0.22em] text-brand-dark uppercase">
      <span
        className="h-px w-7 bg-gradient-to-r from-transparent to-brand-dark/60"
        aria-hidden="true"
      />
      {children}
      <span
        className="h-px w-7 bg-gradient-to-l from-transparent to-brand-dark/60"
        aria-hidden="true"
      />
    </p>
  );
}

export function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center">
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2 className="font-display mt-4 text-[34px] leading-[1.12] font-semibold text-balance text-navy sm:text-[42px]">
            {t.faq.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">{t.faq.sub}</p>
        </div>
        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  open
                    ? "border-brand/55 bg-white shadow-[0_20px_44px_-22px_rgba(11,37,69,0.35)]"
                    : "border-navy/10 bg-cream hover:border-navy/22 hover:bg-parchment"
                }`}
              >
                <h3>
                  <button
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-[17px] font-semibold text-navy">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open
                          ? "border-transparent bg-brand shadow-[0_6px_14px_-4px_rgba(217,138,31,0.6)]"
                          : "border-navy/12 bg-white"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className={`h-4 w-4 transition-transform duration-300 ${
                          open ? "rotate-180 text-navy" : "text-brand-dark"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className={`faq-panel ${open ? "open" : ""}`}
                >
                  <div>
                    <p className="px-6 pb-5 text-[15px] leading-relaxed text-ink/75">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

function ContactForm() {
  const { t } = useLanguage();
  const [sentName, setSentName] = useState<string | null>(null);
  const [errors, setErrors] = useState<ContactErrors>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: ContactErrors = {};
    if (!name) next.name = t.form.required;
    if (!email) next.email = t.form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = t.form.email;
    if (!message) next.message = t.form.required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSentName(name.split(" ")[0] || name);
    event.currentTarget.reset();
  };

  if (sentName !== null) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <SuccessMark />
        <h3 className="font-display mt-4 text-2xl font-semibold text-navy">
          {t.contact.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink/75">
          {t.contact.successPersonal(sentName)}
        </p>
        <p className="mt-2 text-[15px] text-ink/60">{t.contact.successBody}</p>
        <button
          onClick={() => setSentName(null)}
          className="mt-5 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-cream"
        >
          {t.contact.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <h3 className="font-display text-[22px] font-semibold text-navy">
        {t.contact.formTitle}
      </h3>
      <div>
        <label htmlFor="c-name" className={labelClass}>
          {t.contact.name}
        </label>
        <input
          id="c-name"
          name="name"
          placeholder={t.contact.namePh}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "c-name-error" : undefined}
          className={inputClass(!!errors.name)}
        />
        {errors.name && <FieldError id="c-name-error" message={errors.name} />}
      </div>
      <div>
        <label htmlFor="c-email" className={labelClass}>
          {t.contact.emailField}
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          placeholder={t.contact.emailPh}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "c-email-error" : undefined}
          className={inputClass(!!errors.email)}
        />
        {errors.email && (
          <FieldError id="c-email-error" message={errors.email} />
        )}
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>
          {t.contact.message}
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          placeholder={t.contact.messagePh}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "c-message-error" : undefined}
          className={inputClass(!!errors.message)}
        />
        {errors.message && (
          <FieldError id="c-message-error" message={errors.message} />
        )}
      </div>
      <button
        type="submit"
        className="cta w-full rounded-full bg-navy py-3.5 text-base font-bold text-cream shadow-[0_14px_28px_-12px_rgba(11,37,69,0.6)] transition-all duration-300 hover:-translate-y-px hover:bg-navy-deep hover:shadow-[0_18px_34px_-12px_rgba(11,37,69,0.65)] active:translate-y-0 active:scale-[0.99]"
      >
        {t.contact.submit}
      </button>
    </form>
  );
}

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h2 className="font-display mt-4 text-[34px] leading-[1.12] font-semibold text-balance text-navy sm:text-[42px]">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">{t.contact.sub}</p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-7">
            <div>
              <p className="font-display text-xl font-semibold text-navy">
                {t.contact.company}
              </p>
              <p className="mt-1.5 leading-relaxed text-ink/75">
                {t.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <div className="grid gap-6 border-y border-navy/10 py-6 sm:grid-cols-3">
              <div>
                <p className="text-[13px] font-bold tracking-[0.14em] text-navy/55 uppercase">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${t.contact.email}`}
                  className="mt-1 block font-medium break-all text-navy underline decoration-brand decoration-2 underline-offset-4 transition-colors hover:text-brand-dark"
                >
                  {t.contact.email}
                </a>
              </div>
              <div>
                <p className="text-[13px] font-bold tracking-[0.14em] text-navy/55 uppercase">
                  {t.contact.phoneLabel}
                </p>
                <p className="mt-1 font-medium whitespace-nowrap text-navy">
                  {t.contact.phone}
                </p>
              </div>
              <div>
                <p className="text-[13px] font-bold tracking-[0.14em] text-navy/55 uppercase">
                  {t.contact.hoursLabel}
                </p>
                <p className="mt-1 font-medium text-navy">{t.contact.hours}</p>
              </div>
            </div>
            <a
              href="#bod"
              className="cta inline-block rounded-full bg-brand px-6 py-3 text-base font-bold text-navy shadow-[0_12px_24px_-10px_rgba(217,138,31,0.65)] transition-all duration-300 hover:-translate-y-px hover:bg-brand-dark active:translate-y-0 active:scale-[0.99]"
            >
              {t.nav.cta}
            </a>
          </div>
          <Reveal>
            <div className="relative rounded-[26px] border border-navy/8 bg-white p-6 shadow-[0_2px_6px_rgba(11,37,69,0.05),0_32px_64px_-24px_rgba(11,37,69,0.35)] ring-1 ring-navy/5 sm:p-8">
              <span
                className="absolute inset-x-10 top-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-brand to-transparent"
                aria-hidden="true"
              />
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  const links = [
    { href: "#hoe-het-werkt", label: t.nav.how },
    { href: "#wat-wij-kopen", label: t.nav.buy },
    { href: "#over-ons", label: t.nav.about },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#081D39_0%,#061831_100%)] text-cream">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/70 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo dark />
            <p className="mt-4 leading-relaxed text-cream/70">
              {t.footer.tagline}
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3.5" aria-label="Footer">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link w-fit font-medium text-cream/80 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="text-cream/70">
            <p className="font-semibold text-cream">{t.contact.company}</p>
            <p className="mt-1.5">
              {t.contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-3">{t.contact.email}</p>
            <p>{t.contact.phone}</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/12 pt-6 pb-10 text-sm text-cream/55 sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-xl leading-relaxed">{t.footer.note}</p>
          <p className="shrink-0">{t.footer.rights}</p>
        </div>
      </div>
      {/* closing skyline silhouette — the beacon motif, one last time */}
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="relative block h-12 w-full sm:h-16"
        aria-hidden="true"
      >
        <g fill="#0B2545" opacity="0.65">
          <path d="M60 64 V30 h9 v-8 h11 v8 h11 v-8 h11 v8 h9 v34 Z" />
          <path d="M190 64 V26 q26 -22 52 0 V64 Z" />
          <path d="M300 64 V34 L348 4 L396 34 V64 Z" />
          <rect x="470" y="22" width="92" height="42" />
          <path d="M880 64 V28 h9 v-8 h11 v8 h11 v-8 h11 v8 h9 v36 Z" />
          <path d="M1010 64 V30 L1056 6 L1102 30 V64 Z" />
          <path d="M1180 64 V28 q24 -20 48 0 V64 Z" />
          <rect x="1300" y="26" width="84" height="38" />
        </g>
        <polygon points="700,64 706,20 718,20 724,64" fill="#0B2545" opacity="0.8" />
        <circle cx="712" cy="14" r="4.5" fill="#F2A33C" className="beacon-glow" />
        <circle cx="712" cy="14" r="11" fill="#F2A33C" opacity="0.18" className="beacon-halo" />
        <g fill="#F2A33C" opacity="0.75">
          <rect x="330" y="38" width="7" height="9" rx="1" />
          <rect x="498" y="32" width="7" height="9" rx="1" />
          <rect x="1044" y="36" width="7" height="9" rx="1" />
        </g>
      </svg>
    </footer>
  );
}
