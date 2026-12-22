/* Hand-drawn identity mark: VP monogram inside a protractor arc,
   crossed by an electron orbit. Reads at 16px, works in one colour. */

export function Logo({
  className = "h-10 w-10",
  ink = "#141B2E",
  accent = "#F5B301",
}: {
  className?: string;
  ink?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Vigyan Pathshala monogram"
      fill="none"
    >
      {/* outer plate */}
      <circle cx="32" cy="32" r="30" stroke={ink} strokeWidth="2.4" />

      {/* protractor baseline + ticks */}
      <path d="M10 44 H54" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
      <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.65">
        <path d="M16 44 v-4" />
        <path d="M24 44 v-4" />
        <path d="M32 44 v-5" />
        <path d="M40 44 v-4" />
        <path d="M48 44 v-4" />
      </g>

      {/* V */}
      <path
        d="M16 18 L25.5 39 L35 18"
        stroke={ink}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* P */}
      <path
        d="M40 39 V17"
        stroke={ink}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M40 17 H45.5 A7.5 7.5 0 0 1 45.5 32 H40"
        stroke={accent}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* electron orbit */}
      <ellipse
        cx="32"
        cy="30"
        rx="29"
        ry="12"
        transform="rotate(-32 32 30)"
        stroke={accent}
        strokeWidth="1.6"
        opacity="0.85"
      />
      <circle cx="55" cy="16" r="3.2" fill={accent} />
    </svg>
  );
}

export function Wordmark({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const main = tone === "dark" ? "text-slate-ink" : "text-cream";
  const sub = tone === "dark" ? "text-muted" : "text-cream/60";
  return (
    <span className="flex items-center gap-2.5">
      <Logo
        className={compact ? "h-8 w-8" : "h-10 w-10"}
        ink={tone === "dark" ? "#141B2E" : "#F7F3E9"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-bn text-[17px] font-600 tracking-tight sm:text-[19px] ${main}`}
          style={{ fontWeight: 600 }}
        >
          ভিজ্ঞান পাঠশালা
        </span>
        <span className={`micro mt-1 ${sub} text-[9.5px] sm:text-[10px]`}>
          Vigyan Pathshala
        </span>
      </span>
    </span>
  );
}
