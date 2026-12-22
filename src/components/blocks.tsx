import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowUpRight } from "lucide-react";
import type { Course } from "../data/site";
import { Reveal } from "../lib/motion";

/* ---------- course ledger row (not a card) ---------- */
export function CourseRow({ course, n }: { course: Course; n: number }) {
  return (
    <Reveal y={16}>
      <Link
        to={`/courses/${course.id}`}
        className="group relative block border-b border-hair transition-colors duration-300 hover:bg-paper focus-visible:bg-paper"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-marigold transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
        <div className="grid grid-cols-1 items-start gap-3 py-6 sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:py-7">
          <span
            className="num text-[13px] font-semibold text-marigold-deep"
            aria-hidden="true"
          >
            {String(n).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-[19px] font-semibold tracking-tight sm:text-[22px]">
                {course.gradeBn}
              </h3>
              <span className="micro text-[10px] text-muted">{course.gradeEn}</span>
            </div>
            <p className="micro mt-2 text-[10px] text-lab">{course.track}</p>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.8] text-muted">
              {course.blurb}
            </p>
          </div>

          <span className="mt-1 inline-flex items-center gap-2 self-start text-[13.5px] font-medium whitespace-nowrap text-slate-ink sm:mt-2">
            বিস্তারিত
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------- numbered chart plate ---------- */
export function FeaturePlate({
  n,
  title,
  en,
  body,
  i = 0,
}: {
  n: string;
  title: string;
  en: string;
  body: string;
  i?: number;
}) {
  return (
    <Reveal delay={i * 0.05} y={18}>
      <article className="group relative h-full border border-hair bg-paper p-6 transition-all duration-400 ease-out hover:-translate-y-1 hover:border-slate-ink hover:shadow-[6px_6px_0_0_#141B2E] sm:p-7">
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-[3px] w-0 bg-marigold transition-all duration-500 ease-out group-hover:w-full"
        />
        <div className="flex items-start justify-between gap-4">
          <span className="num text-[15px] font-semibold text-marigold-deep">
            {n}
          </span>
          <span className="micro text-right text-[9.5px] text-muted">{en}</span>
        </div>
        <h3 className="mt-6 text-[19px] leading-snug font-semibold tracking-tight">
          {title}
        </h3>
        <p className="mt-3 text-[14.5px] leading-[1.85] text-muted">{body}</p>
        <span
          aria-hidden="true"
          className="mt-6 block h-px w-10 bg-hair transition-all duration-500 group-hover:w-full group-hover:bg-marigold"
        />
      </article>
    </Reveal>
  );
}

/* ---------- FAQ accordion ---------- */
export function Faq({
  items,
  tone = "light",
}: {
  items: { q: string; a: string }[];
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const border = tone === "dark" ? "border-white/15" : "border-hair";
  const dim = tone === "dark" ? "text-cream/65" : "text-muted";

  return (
    <div className={`border-t ${border}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`border-b ${border}`}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-5 py-5 text-left transition-colors duration-200"
              >
                <span className="flex gap-4">
                  <span
                    className={`num pt-1 text-[12px] font-semibold ${
                      isOpen ? "text-marigold" : tone === "dark" ? "text-cream/60" : "text-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16.5px] leading-snug font-medium sm:text-[18px]">
                    {it.q}
                  </span>
                </span>
                <Plus
                  size={20}
                  strokeWidth={1.7}
                  className={`mt-0.5 shrink-0 transition-transform duration-400 ${
                    isOpen ? "rotate-45 text-marigold" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-2xl pb-6 pl-0 text-[15px] leading-[1.9] sm:pl-9 ${dim}`}
                >
                  {it.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
