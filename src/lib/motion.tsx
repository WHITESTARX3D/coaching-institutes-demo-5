import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- generic scroll reveal ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  start = "top 88%",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 0, y });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start, once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [delay, y, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ---------- hairline rule that draws across ---------- */
export function DrawRule({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { scaleX: 0 });
      gsap.to(el, {
        scaleX: 1,
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div
      ref={ref}
      className={`h-px w-full origin-left bg-hair ${className}`}
      aria-hidden="true"
    />
  );
}

/* ---------- hero headline: lines mask upward ---------- */
export function HeroLines({
  lines,
  className = "",
}: {
  lines: string[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const inner = el.querySelectorAll("[data-line-inner]");
      gsap.set(inner, { yPercent: 125 });
      gsap.to(inner, {
        yPercent: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.15,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <h1 ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <span data-line-inner className="block will-change-transform">
            {l}
          </span>
        </span>
      ))}
    </h1>
  );
}

/* ---------- slow floating science marks (transform only) ---------- */
export function ScienceField({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const marks = el.querySelectorAll("[data-float]");
      marks.forEach((m, i) => {
        gsap.to(m, {
          y: i % 2 === 0 ? -16 : 14,
          x: i % 3 === 0 ? 8 : -6,
          rotation: i % 2 === 0 ? 6 : -5,
          duration: 6 + (i % 4) * 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.35,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const stroke = dark ? "rgba(247,243,233,0.26)" : "rgba(42,42,38,0.20)";
  const accent = dark ? "rgba(245,179,1,0.45)" : "rgba(217,154,0,0.55)";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* molecule */}
      <svg
        data-float
        className="absolute left-[4%] top-[16%] h-24 w-24 sm:h-32 sm:w-32"
        viewBox="0 0 120 120"
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      >
        <circle cx="60" cy="60" r="16" />
        <circle cx="60" cy="20" r="9" />
        <circle cx="95" cy="80" r="9" />
        <circle cx="25" cy="80" r="9" />
        <path d="M60 36V29M74 70l12 5M46 70L34 75" />
        <ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(-28 60 60)" />
      </svg>

      {/* parabola / function */}
      <svg
        data-float
        className="absolute right-[6%] top-[10%] h-28 w-28 sm:h-40 sm:w-40"
        viewBox="0 0 160 120"
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      >
        <path d="M10 110 H150 M20 110 V10" />
        <path d="M20 110 C60 -10 100 -10 145 95" stroke={accent} />
        <circle cx="80" cy="46" r="3.5" fill={accent} stroke="none" />
      </svg>

      {/* geometry construction */}
      <svg
        data-float
        className="absolute bottom-[14%] left-[12%] h-28 w-28 sm:h-36 sm:w-36"
        viewBox="0 0 140 140"
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
      >
        <path d="M70 14 L126 118 H14 Z" />
        <circle cx="70" cy="86" r="52" strokeDasharray="4 6" />
        <path d="M40 118 A34 34 0 0 1 70 92" stroke={accent} />
      </svg>

      {/* sigma / integral marks */}
      <svg
        data-float
        className="absolute bottom-[22%] right-[14%] h-20 w-20 sm:h-28 sm:w-28"
        viewBox="0 0 100 100"
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
      >
        <path d="M76 20 H30 L54 50 L30 80 H76" />
        <path d="M20 30 V70" stroke={accent} strokeDasharray="3 5" />
      </svg>

      {/* atom orbits */}
      <svg
        data-float
        className="absolute left-[46%] top-[62%] hidden h-24 w-24 lg:block"
        viewBox="0 0 120 120"
        fill="none"
        stroke={stroke}
        strokeWidth="1.3"
      >
        <ellipse cx="60" cy="60" rx="52" ry="20" />
        <ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(60 60 60)" />
        <ellipse cx="60" cy="60" rx="52" ry="20" transform="rotate(120 60 60)" />
        <circle cx="60" cy="60" r="5" fill={accent} stroke="none" />
      </svg>

      {/* plus / minus / divide operators */}
      <svg
        data-float
        className="absolute left-[30%] top-[6%] hidden h-12 w-12 sm:block"
        viewBox="0 0 60 60"
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
      >
        <path d="M30 12v36M12 30h36" />
        <circle cx="30" cy="52" r="2.5" fill={stroke} stroke="none" />
      </svg>
    </div>
  );
}
