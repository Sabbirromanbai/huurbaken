"use client";

/** Shared form styling + validation helpers for the offer and contact forms. */

export function inputClass(hasError = false) {
  return `w-full rounded-xl border px-4 py-3 text-[15px] text-navy shadow-[inset_0_1px_3px_rgba(11,37,69,0.05)] transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-navy/35 hover:border-navy/30 focus:outline-none ${
    hasError
      ? "border-[#b3261e]/70 bg-[#fff9f8] focus:border-[#b3261e] focus:shadow-[0_0_0_4px_rgba(179,38,30,0.12)]"
      : "border-navy/15 bg-white focus:border-brand-dark focus:shadow-[0_0_0_4px_rgba(242,163,60,0.22),inset_0_1px_3px_rgba(11,37,69,0.04)]"
  }`;
}

/** Selects get the same treatment plus a custom chevron and pointer cursor. */
export function selectClass(hasError = false) {
  return `${inputClass(hasError)} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%230B2545' stroke-opacity='0.55' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")] bg-[position:right_0.9rem_center] bg-no-repeat pr-10`;
}

export const labelClass =
  "mb-2 block text-[12.5px] font-bold tracking-[0.09em] text-navy/75 uppercase";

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
    <span className="success-pop flex h-16 w-16 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FCE3B8,#F2A33C)] shadow-[0_10px_24px_-8px_rgba(217,138,31,0.55)] ring-1 ring-brand-dark/25">
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 text-navy"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}
