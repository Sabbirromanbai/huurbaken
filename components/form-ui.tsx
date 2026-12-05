"use client";

/** Shared form styling + validation helpers for the offer and contact forms. */

export function inputClass(hasError = false) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-navy placeholder:text-navy/35 transition-shadow focus:outline-none ${
    hasError
      ? "border-[#b3261e] focus:border-[#b3261e] focus:ring-2 focus:ring-[#b3261e]/25"
      : "border-navy/15 focus:border-brand focus:ring-2 focus:ring-brand/40"
  }`;
}

export const labelClass = "mb-1.5 block text-sm font-semibold text-navy";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string) {
  return emailPattern.test(value.trim());
}

export function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-start gap-1.5 text-[13px] leading-snug font-medium text-[#b3261e]"
    >
      <svg
        viewBox="0 0 24 24"
        className="mt-px h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <line x1="12" y1="8" x2="12" y2="13" />
        <line x1="12" y1="16.5" x2="12" y2="16.6" />
      </svg>
      {message}
    </p>
  );
}

/** Round amber check badge used by both form success states. */
export function SuccessMark() {
  return (
    <span className="success-pop flex h-16 w-16 items-center justify-center rounded-full bg-brand/15">
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 text-brand-dark"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}
