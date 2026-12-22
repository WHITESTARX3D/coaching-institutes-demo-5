import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Section, Btn } from "./ui";
import { Reveal, ScienceField, DrawRule } from "../lib/motion";

export default function PageHero({
  plate,
  label,
  eyebrow,
  title,
  intro,
  breadcrumb,
  cta,
  dark = false,
}: {
  plate: string;
  label: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb: { to: string; bn: string };
  cta?: { to: string; bn: string };
  dark?: boolean;
}) {
  return (
    <Section plate={plate} label={label} tone={dark ? "dark" : "light"}>
      <ScienceField dark={dark} />
      <div className="relative pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <Reveal y={10}>
          <nav aria-label="ব্রেডক্রাম্ব" className="flex items-center gap-2">
            <Link
              to="/"
              className={`micro text-[10px] transition-colors ${
                dark ? "text-cream/55 hover:text-marigold" : "text-muted hover:text-ink"
              }`}
            >
              হোম
            </Link>
            <span className={dark ? "text-cream/30" : "text-hair"}>/</span>
            <span
              className={`micro text-[10px] ${dark ? "text-marigold" : "text-marigold-deep"}`}
            >
              {breadcrumb.bn}
            </span>
          </nav>
        </Reveal>

        <Reveal y={16} delay={0.05}>
          <p
            className={`micro mt-8 flex items-center gap-3 text-[10px] ${
              dark ? "text-cream/60" : "text-muted"
            }`}
          >
            <span className={`h-px w-8 ${dark ? "bg-white/30" : "bg-hair"}`} />
            {eyebrow}
          </p>
        </Reveal>

        <Reveal y={22} delay={0.1}>
          <h1 className="mt-5 max-w-4xl text-[clamp(2rem,6.5vw,3.75rem)] leading-[1.18] font-semibold tracking-tight">
            {title}
          </h1>
        </Reveal>

        {intro && (
          <Reveal y={18} delay={0.18}>
            <p
              className={`mt-6 max-w-2xl text-[16px] leading-[1.9] sm:text-[17px] ${
                dark ? "text-cream/70" : "text-muted"
              }`}
            >
              {intro}
            </p>
          </Reveal>
        )}

        <DrawRule className={`mt-9 ${dark ? "bg-white/25" : "bg-hair"}`} />

        {cta && (
          <Reveal delay={0.26}>
            <div className="mt-7">
              <Btn to={cta.to} variant={dark ? "solid" : "outline"}>
                {cta.bn}
              </Btn>
            </div>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
