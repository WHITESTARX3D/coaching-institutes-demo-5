import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn } from "../components/ui";
import { Reveal } from "../lib/motion";
import { GALLERY } from "../data/site";
import { useSeo } from "../lib/seo";

const bn = (n: number) =>
  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

const TAGS = ["সব", ...Array.from(new Set(GALLERY.map((g) => g.tag)))];

export default function Gallery() {
  useSeo(
    "শিক্ষা গ্যালারি | ভিজ্ঞান পাঠশালা — শ্রেণিকক্ষ ও গবেষণাগার",
    "ভিজ্ঞান পাঠশালার শিক্ষা গ্যালারি — শ্রেণিকক্ষের কালোতলা, গবেষণাগারের কাজ, পাঠদান ও অনুশীলনের চিত্র। হড়া, পশ্চিমবঙ্গ।",
  );

  const [filter, setFilter] = useState("সব");
  const [open, setOpen] = useState<number | null>(null);

  const visible = GALLERY.map((g, i) => ({ ...g, i })).filter(
    (g) => filter === "সব" || g.tag === filter,
  );

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((p) => (p === null ? p : (p + 1) % GALLERY.length));
      if (e.key === "ArrowLeft")
        setOpen((p) => (p === null ? p : (p - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = open === null ? null : GALLERY[open];

  return (
    <>
      <PageHero
        plate="০১"
        label="Gallery"
        breadcrumb={{ to: "/gallery", bn: "গ্যালারি" }}
        eyebrow="Educational Gallery"
        title="শিক্ষা গ্যালারি"
        intro="শ্রেণিকক্ষ, গবেষণাগার ও অনুশীলনের মুহূর্ত — প্রতিটি চিত্র পাঠের একটি ধাপ দেখায়। যেকোনো ছবিতে ক্লিক করে বড় করে দেখুন।"
      />

      <Section plate="০২" label="Gallery Grid" tone="paper">
        <div className="py-14 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Filter"
              title="কোন ধরনের ছবি"
              intro="বিষয় অনুযায়ী ছাগল করুন।"
            />
            <Reveal delay={0.08}>
              <div className="flex flex-wrap gap-2" role="group" aria-label="গ্যালারি ছাঁকনি">
                {TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    aria-pressed={filter === t}
                    className={`border px-4 py-2.5 text-[14px] transition-all duration-300 ${
                      filter === t
                        ? "border-slate-ink bg-slate-ink text-cream"
                        : "border-hair bg-paper text-muted hover:border-slate-ink hover:text-ink"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          {visible.length === 0 ? (
            <div className="mt-10 border border-dashed border-hair bg-paper px-6 py-16 text-center">
              <p className="text-[17px] font-medium">এই বিভাগে এখনো কোনো ছবি নেই।</p>
              <p className="mt-2 text-[15px] text-muted">
                অন্য বিষয় বেছে নিন অথবা পরে আবার দেখুন।
              </p>
              <div className="mt-6 flex justify-center">
                <Btn variant="outline" onClick={() => setFilter("সব")}>
                  সব ছবি দেখুন
                </Btn>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((g, k) => (
                <Reveal
                  key={`${g.src}-${g.i}`}
                  delay={Math.min(k, 5) * 0.05}
                  y={20}
                  className={k % 5 === 0 ? "lg:col-span-2" : ""}
                >
                  <figure className="group relative">
                    <button
                      type="button"
                      onClick={() => setOpen(g.i)}
                      aria-label={`${g.title} — বড় করে দেখুন`}
                      className="relative block w-full overflow-hidden bg-hair"
                    >
                      <img
                        src={g.src}
                        alt={g.title}
                        className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                          k % 5 === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                        }`}
                        width={1536}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="absolute inset-0 bg-slate-ink/0 transition-colors duration-500 group-hover:bg-slate-ink/35" />
                      <span className="absolute right-3 bottom-3 flex h-10 w-10 translate-y-2 items-center justify-center bg-marigold text-slate-ink opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                        <Maximize2 size={17} />
                      </span>
                      <span className="micro absolute top-3 left-3 bg-cream/92 px-2.5 py-1.5 text-[9px] text-slate-ink">
                        {g.tag}
                      </span>
                    </button>
                    <figcaption className="mt-3">
                      <p className="flex items-baseline gap-2.5 text-[16px] font-semibold">
                        <span className="num text-[11px] font-semibold text-marigold-deep">
                          {bn(g.i + 1)}
                        </span>
                        {g.title}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                        {g.caption}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section plate="০৩" label="Visit Us" tone="dark">
        <div className="flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
          <div>
            <p className="micro text-[10px] text-marigold">See it in person</p>
            <p className="mt-4 max-w-2xl text-[clamp(1.3rem,4vw,2rem)] leading-snug font-semibold tracking-tight">
              ছবি দেখেই নয় — একটি ক্লাসে এসে দেখুন।
            </p>
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.85] text-cream/65">
              সময় নির্ধারণ করে আসুন, ক্লাসের পরিবেশ ও পাঠদানের ধরন নিজে বুঝে নিন।
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn to="/contact" variant="solid">
              যোগাযোগ করুন
            </Btn>
            <Btn to="/admission" variant="outlineLight">
              ভর্তি সংক্রান্ত তথ্য
            </Btn>
          </div>
        </div>
      </Section>

      {/* lightbox */}
      {item && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[80] flex flex-col bg-slate-deep/97 p-4 sm:p-6"
          onClick={() => setOpen(null)}
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="micro text-[10px] text-marigold">
              {bn((open ?? 0) + 1)} / {bn(GALLERY.length)} · {item.tag}
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="বন্ধ করুন"
              className="flex h-11 w-11 items-center justify-center border border-cream/30 text-cream transition-colors hover:bg-cream hover:text-slate-ink"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4 sm:gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="আগের ছবি"
              onClick={() =>
                setOpen((p) => (p === null ? p : (p - 1 + GALLERY.length) % GALLERY.length))
              }
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-cream/25 text-cream transition-colors hover:bg-marigold hover:text-slate-ink"
            >
              <ChevronLeft size={20} />
            </button>

            <figure className="flex min-h-0 w-full max-w-4xl flex-col">
              <img
                src={item.src}
                alt={item.title}
                className="max-h-[62vh] w-full object-contain"
                width={1536}
                height={1024}
              />
              <figcaption className="mt-4 text-center">
                <p className="text-[18px] font-semibold text-cream sm:text-[20px]">
                  {item.title}
                </p>
                <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-relaxed text-cream/60">
                  {item.caption}
                </p>
              </figcaption>
            </figure>

            <button
              type="button"
              aria-label="পরের ছবি"
              onClick={() => setOpen((p) => (p === null ? p : (p + 1) % GALLERY.length))}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-cream/25 text-cream transition-colors hover:bg-marigold hover:text-slate-ink"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <p
            className="micro text-center text-[9.5px] text-cream/60"
            onClick={(e) => e.stopPropagation()}
          >
            ← → দিয়ে বদলান · Esc দিয়ে বন্ধ করুন
          </p>
        </div>
      )}
    </>
  );
}
