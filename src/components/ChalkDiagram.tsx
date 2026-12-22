import { useEffect, useRef } from "react";
import { gsap, prefersReduced } from "../lib/motion";

/** Chalk geometric construction that draws itself on scroll. */
export default function ChalkDiagram({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const paths = el.querySelectorAll<SVGPathElement>("[data-draw]");
      paths.forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 2.4,
          delay: i * 0.18,
          ease: "power1.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 600"
      className={className}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <g stroke="rgba(247,243,233,0.30)" strokeWidth="1.4" strokeLinecap="round">
        <path data-draw d="M60 520 H540" />
        <path data-draw d="M110 520 V90" />
        <path data-draw d="M110 520 C 210 140, 380 140, 520 470" />
        <path data-draw d="M170 520 L300 170 L440 520 Z" />
        <path
          data-draw
          d="M170 520 A 130 130 0 0 1 300 520"
          stroke="rgba(245,179,1,0.55)"
        />
        <path data-draw d="M300 170 m -240 0 a 240 240 0 1 0 480 0" strokeDasharray="none" />
        <path data-draw d="M110 300 H 520" stroke="rgba(247,243,233,0.18)" />
        <path data-draw d="M110 400 H 520" stroke="rgba(247,243,233,0.18)" />
        <path data-draw d="M240 520 V 470" stroke="rgba(245,179,1,0.45)" />
        <path data-draw d="M360 520 V 470" stroke="rgba(245,179,1,0.45)" />
      </g>
      <g fill="rgba(245,179,1,0.7)">
        <circle cx="300" cy="170" r="4" />
        <circle cx="170" cy="520" r="4" />
        <circle cx="440" cy="520" r="4" />
      </g>
    </svg>
  );
}
