export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g
        stroke="#F2A33C"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      >
        <line x1="32" y1="13" x2="20" y2="4" />
        <line x1="32" y1="12" x2="32" y2="2" />
        <line x1="32" y1="13" x2="44" y2="4" />
      </g>
      <circle
        cx="32"
        cy="15"
        r="10"
        fill="#F2A33C"
        opacity="0.22"
        className="beacon-halo"
      />
      <circle cx="32" cy="15" r="4.5" fill="#F2A33C" />
      <rect x="30.6" y="18" width="2.8" height="6" fill="currentColor" />
      <polygon points="8,36 32,20 56,36" fill="currentColor" />
      <rect x="15" y="36" width="34" height="20" fill="currentColor" />
      <rect x="28.5" y="45" width="7" height="11" fill="#F7F5F0" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${
        dark ? "text-[#F7F5F0]" : "text-navy"
      }`}
    >
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="font-display text-[23px] font-semibold">Huurbaken</span>
    </span>
  );
}
