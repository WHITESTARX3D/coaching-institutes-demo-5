import type { ReactNode, ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import { Reveal, DrawRule } from "../lib/motion";

/* ---------- vertical margin rail label ---------- */
export function Rail({
  plate,
  label,
  tone = "light",
}: {
  plate: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const border = tone === "dark" ? "border-white/15" : "border-hair";
  const dim = tone === "dark" ? "text-cream/60" : "text-muted";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 left-0 hidden w-[76px] border-r ${border} lg:block`}
    >
      <div className="sticky top-28 flex flex-col items-center gap-5 pt-8">
        <span
          className={`num text-[13px] font-600 ${tone === "dark" ? "text-marigold" : "text-marigold-deep"}`}
          style={{ fontWeight: 600 }}
        >
          {plate}
        </span>
        <span
          className={`micro ${dim} text-[10px] [writing-mode:vertical-rl]`}
        >
          {label}
        </span>
        <span
          className={`h-16 w-px ${tone === "dark" ? "bg-white/20" : "bg-hair"}`}
        />
      </div>
    </div>
  );
}

/* ---------- section shell ---------- */
export function Section({
  id,
  plate,
  label,
  tone = "light",
  children,
  className = "",
  grid = false,
}: {
  id?: string;
  plate: string;
  label: string;
  tone?: "light" | "dark" | "paper";
  children: ReactNode;
  className?: string;
  grid?: boolean;
}) {
  const base =
    tone === "dark"
      ? "slateboard text-cream"
      : tone === "paper"
        ? "bg-paper text-ink"
        : "chartpaper text-ink";

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${base} ${className}`}
    >
      <Rail plate={plate} label={label} tone={tone === "dark" ? "dark" : "light"} />
      <div
        className={`relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pr-12 lg:pl-[116px] ${grid ? "" : ""}`}
      >
        {children}
      </div>
    </section>
  );
}

/* ---------- section heading block ---------- */
export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "wide";
}) {
  const ruleColor = tone === "dark" ? "bg-white/25" : "bg-hair";
  const dim = tone === "dark" ? "text-cream/65" : "text-muted";
  return (
    <div className={align === "wide" ? "" : "max-w-3xl"}>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className={`h-px w-8 ${ruleColor}`} />
          <span className={`micro ${tone === "dark" ? "text-marigold" : "text-marigold-deep"}`}>
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 text-[clamp(1.75rem,5.5vw,3.1rem)] leading-[1.2] font-600 tracking-tight">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className={`mt-5 text-[15.5px] leading-[1.85] sm:text-base ${dim}`}>
            {intro}
          </p>
        </Reveal>
      )}
      <DrawRule className={`mt-8 ${ruleColor}`} />
    </div>
  );
}

/* ---------- buttons ---------- */
type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "solid" | "outline" | "outlineLight" | "ghost" | "green";
  className?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  onClick?: () => void;
  ariaLabel?: string;
};

const variants: Record<string, string> = {
  solid:
    "bg-marigold text-slate-ink hover:bg-[#ffc21f] border-marigold hover:border-[#ffc21f]",
  outline:
    "bg-transparent text-slate-ink border-slate-ink/30 hover:border-slate-ink hover:bg-slate-ink hover:text-cream",
  outlineLight:
    "bg-transparent text-cream border-cream/35 hover:border-cream hover:bg-cream hover:text-slate-ink",
  ghost:
    "bg-transparent text-slate-ink border-transparent hover:text-marigold-deep",
  green: "bg-lab text-white hover:bg-[#186440] border-lab hover:border-[#186440]",
};

export function Btn({
  children,
  to,
  href,
  variant = "solid",
  className = "",
  type = "button",
  onClick,
  ariaLabel,
}: BtnProps) {
  const cls = `group inline-flex items-center justify-center gap-2.5 border px-5 py-3 text-[14.5px] font-500 transition-all duration-300 ease-out sm:px-6 ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
      >
        →
      </span>
    </>
  );

  if (to)
    return (
      <Link to={to} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} aria-label={ariaLabel} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

/* ---------- small subject tag ---------- */
export function Tag({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`micro inline-flex items-center border px-2.5 py-1.5 text-[10px] ${
        tone === "dark"
          ? "border-white/25 text-cream/75"
          : "border-hair bg-lab-soft text-lab"
      }`}
    >
      {children}
    </span>
  );
}

/* ---------- figure caption, chart-plate style ---------- */
export function FigureCaption({
  n,
  children,
  tone = "light",
}: {
  n: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <figcaption
      className={`mt-3 flex items-start gap-3 text-[13px] leading-relaxed ${
        tone === "dark" ? "text-cream/60" : "text-muted"
      }`}
    >
      <span
        className={`num shrink-0 text-[11px] font-600 ${
          tone === "dark" ? "text-marigold" : "text-marigold-deep"
        }`}
        style={{ fontWeight: 600 }}
      >
        {n}
      </span>
      <span>{children}</span>
    </figcaption>
  );
}
