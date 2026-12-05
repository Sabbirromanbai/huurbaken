"use client";

import { useEffect, useState } from "react";
import { useLanguage, type Lang } from "./i18n";
import { Logo } from "./Logo";

const links = [
  { href: "#hoe-het-werkt", key: "how" },
  { href: "#wat-wij-kopen", key: "buy" },
  { href: "#over-ons", key: "about" },
  { href: "#faq", key: "faq" },
  { href: "#contact", key: "contact" },
] as const;

function LangToggle() {
  const { lang, setLang } = useLanguage();
  const options: Lang[] = ["nl", "en"];
  return (
    <div
      className="flex items-center rounded-full border border-navy/15 bg-white/70 p-0.5 shadow-[inset_0_1px_2px_rgba(11,37,69,0.06)]"
      role="group"
      aria-label="Language / Taal"
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`rounded-full px-2.5 py-1 text-xs font-bold tracking-wide uppercase transition-all duration-200 ${
            lang === option
              ? "bg-navy text-cream shadow-[0_2px_6px_-1px_rgba(11,37,69,0.45)]"
              : "text-navy/60 hover:text-navy"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? "border-navy/12 bg-cream/88 shadow-[0_14px_34px_-18px_rgba(11,37,69,0.45)]"
          : "border-navy/8 bg-cream/75"
      }`}
    >
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-cream"
      >
        {t.nav.skip}
      </a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Huurbaken">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="nav-link text-[15px] font-medium text-navy/75 transition-colors hover:text-navy"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangToggle />
          <a
            href="#bod"
            className="cta hidden rounded-full bg-brand px-5 py-2.5 text-[15px] font-bold text-navy shadow-[0_8px_18px_-8px_rgba(217,138,31,0.7)] transition-all duration-300 hover:-translate-y-px hover:bg-brand-dark sm:inline-block"
          >
            {t.nav.cta}
          </a>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="menu-in border-t border-navy/10 bg-cream/97 px-4 pt-1 pb-4 shadow-[0_24px_40px_-24px_rgba(11,37,69,0.4)] backdrop-blur-md lg:hidden"
          aria-label="Mobile"
        >
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-navy/6 px-2 py-3.5 text-base font-medium text-navy/85 transition-colors last:border-b-0 hover:bg-navy/5 hover:text-navy"
            >
              {t.nav[link.key]}
            </a>
          ))}
          <a
            href="#bod"
            onClick={() => setOpen(false)}
            className="cta mt-3 block rounded-full bg-brand px-5 py-3.5 text-center text-base font-bold text-navy shadow-[0_10px_22px_-10px_rgba(217,138,31,0.7)]"
          >
            {t.nav.cta}
          </a>
        </nav>
      )}
    </header>
  );
}
