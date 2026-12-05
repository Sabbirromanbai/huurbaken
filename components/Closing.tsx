"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "./i18n";
import { Logo } from "./Logo";

export function Faq() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mt-3 text-lg text-ink/70">{t.faq.sub}</p>
        </div>
        <div className="mt-10 space-y-3">
          {t.faq.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-navy/10 bg-cream"
              >
                <button
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                >
                  <span className="font-display text-[17px] font-semibold text-navy">
                    {item.q}
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-5 w-5 shrink-0 text-brand-dark transition-transform ${open ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {open && (
                  <p className="px-6 pb-5 text-[15px] leading-relaxed text-ink/75">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-[15px] text-navy placeholder:text-navy/35 focus:border-brand focus:ring-2 focus:ring-brand/40 focus:outline-none";
const labelClass = "mb-1.5 block text-sm font-semibold text-navy";

function ContactForm() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/15">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7 text-brand-dark"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <h3 className="font-display mt-4 text-2xl font-semibold text-navy">
          {t.contact.successTitle}
        </h3>
        <p className="mt-2 text-[15px] text-ink/75">{t.contact.successBody}</p>
        <button
          onClick={() => setSent(false)}
          className="mt-5 rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy hover:text-cream"
        >
          {t.contact.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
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
          required
          placeholder={t.contact.namePh}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="c-email" className={labelClass}>
          {t.contact.emailField}
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          placeholder={t.contact.emailPh}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>
          {t.contact.message}
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={4}
          placeholder={t.contact.messagePh}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-navy py-3.5 text-base font-bold text-cream transition hover:bg-navy-deep"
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
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-3 text-lg text-ink/70">{t.contact.sub}</p>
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
            <div className="grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold tracking-wide text-navy/60 uppercase">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${t.contact.email}`}
                  className="mt-1 block font-medium break-all text-navy underline decoration-brand decoration-2 underline-offset-4"
                >
                  {t.contact.email}
                </a>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-navy/60 uppercase">
                  {t.contact.phoneLabel}
                </p>
                <p className="mt-1 font-medium whitespace-nowrap text-navy">
                  {t.contact.phone}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-navy/60 uppercase">
                  {t.contact.hoursLabel}
                </p>
                <p className="mt-1 font-medium text-navy">{t.contact.hours}</p>
              </div>
            </div>
            <a
              href="#bod"
              className="inline-block rounded-full bg-brand px-6 py-3 text-base font-bold text-navy shadow-sm transition hover:bg-brand-dark"
            >
              {t.nav.cta}
            </a>
          </div>
          <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,37,69,0.35)] sm:p-8">
            <ContactForm />
          </div>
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
    <footer className="bg-navy-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo dark />
            <p className="mt-4 leading-relaxed text-cream/70">
              {t.footer.tagline}
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3" aria-label="Footer">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-cream/80 transition-colors hover:text-brand"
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
        <div className="mt-12 border-t border-cream/15 pt-6 text-sm text-cream/55">
          <p>{t.footer.note}</p>
          <p className="mt-2">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
