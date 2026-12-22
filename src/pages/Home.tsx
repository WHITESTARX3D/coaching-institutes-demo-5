import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Check, ArrowRight } from "lucide-react";
import {
  Reveal,
  ScienceField,
  HeroLines,
  gsap,
  prefersReduced,
} from "../lib/motion";
import { Section, SectionHead, Btn, Tag, FigureCaption } from "../components/ui";
import { CourseRow, FeaturePlate, Faq } from "../components/blocks";
import AdmissionForm from "../components/AdmissionForm";
import ChalkDiagram from "../components/ChalkDiagram";
import { COURSES, FEATURES, FAQS, TEACHER, CONFIG, waLink, telLink } from "../data/site";
import { useSeo } from "../lib/seo";

function HeroPortrait() {
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut", delay: 0.4 },
      );
      gsap.fromTo(
        el.querySelector("img"),
        { scale: 1.14 },
        { scale: 1, duration: 1.5, ease: "power3.out", delay: 0.4 },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <figure className="relative">
      <span
        aria-hidden="true"
        className="absolute -top-3 -right-3 bottom-9 left-9 border border-marigold/70 sm:-top-4 sm:-right-4 sm:left-10"
      />
      <div
        ref={wrap}
        className="relative aspect-[4/5] w-full overflow-hidden bg-slate-deep sm:aspect-[3/4]"
      >
        <img
          src="images/teacher.jpg"
          alt="ভিজ্ঞান পাঠশালার শিক্ষক — প্রস্তুতির সময়"
          className="h-full w-full object-cover object-[50%_28%]"
          width={1024}
          height={1536}
          loading="eager"
          decoding="async"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-ink/70 via-transparent to-transparent"
        />
        <span className="micro absolute bottom-4 left-4 text-[9.5px] text-cream/80">
          {TEACHER.nameLatin} · Science &amp; Mathematics
        </span>
      </div>
      <FigureCaption n="চিত্র ০১" tone="dark">
        শ্রেণিকক্ষের আগে প্রস্তুতি — প্রতিটি অধ্যায় নিজে যাচাই করে পড়ানো হয়।
      </FigureCaption>
    </figure>
  );
}

const ABOUT_POINTS = [
  {
    t: "কনসেপ্ট-ভিত্তিক শেখা",
    d: "সূত্র বা সংজ্ঞা মুখস্থ নয় — কেন এবং কীভাবে কাজ করে, সেটা আগে বোঝানো হয়।",
  },
  {
    t: "বিজ্ঞান শিক্ষা",
    d: "পদার্থ, রসায়ন ও জীববিজ্ঞন — চিত্র, পরীক্ষা ও বাস্তব উদাহরণ দিয়ে উপস্থাপন।",
  },
  {
    t: "গণিত উন্নয়ন",
    d: "নিয়মিত অনুশীলন, ধাপে ধাপে সমাধান এবং প্রতিটি ভুলের কারণ আলোচনা।",
  },
  {
    t: "শিক্ষার্থী-কেন্দ্রিক পাঠদান",
    d: "ছোট ব্যাচ, প্রশ্নের জন্য খোলা পরিবেশ এবং প্রয়োজন অনুযায়ী আলাদা সময়।",
  },
  {
    t: "একাডেমিক প্রস্তুতি",
    d: "শ্রেণিকক্ষ পরীক্ষা থেকে বোর্ড ধরনের প্রশ্ন — কাঠামোবদ্ধ ও ধারাবাহিক অনুশীলন।",
  },
];

export default function Home() {
  useSeo(
    "ভিজ্ঞান পাঠশালা | শিক্ষার আলোয় গড়ে উঠুক আগামী — হড়া, পশ্চিমবঙ্গ",
    "ভিজ্ঞান পাঠশালা (Vigyan Pathshala), হড়া — ষষ্ঠ থেকে দশম শ্রেণির বিজ্ঞান ও গণিতে কনসেপ্ট-ভিত্তিক কোচিং এবং প্রতিযোগিতামূলক গণিত। নতুন স্বপ্ন, নতুন লক্ষ্য — গড়ে উঠুক উজ্জ্বল ভবিষ্যৎ।",
  );

  return (
    <>
      {/* ============ ০১ · HERO ============ */}
      <section className="slateboard relative overflow-hidden text-cream">
        <ScienceField dark />
        {/* margin rail — continues the chart-plate grid used across the site */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[76px] border-r border-white/15 lg:block"
        >
          <div className="flex flex-col items-center gap-5 pt-24">
            <span className="num text-[13px] font-semibold text-marigold">০১</span>
            <span className="micro text-[10px] text-cream/55 [writing-mode:vertical-rl]">
              Hero
            </span>
            <span className="h-24 w-px bg-white/20" />
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[1360px] px-5 pt-12 pb-14 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-24 lg:pr-12 lg:pl-[116px]">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal y={12}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="h-px w-8 bg-marigold" />
                  <span className="micro text-[10px] text-marigold">
                    Vigyan Pathshala · Haroa, West Bengal
                  </span>
                </div>
              </Reveal>

              <HeroLines
                lines={["শিক্ষার আলোয়", "গড়ে উঠুক আগামী।"]}
                className="mt-6 text-[clamp(2.15rem,7.6vw,4.5rem)] leading-[1.16] font-semibold tracking-tight"
              />

              <Reveal delay={0.35} y={16}>
                <p className="mt-6 max-w-xl text-[16px] leading-[1.9] text-cream/72 sm:text-[17.5px]">
                  হড়ায় অবস্থিত আমাদের কোচিং — ষষ্ঠ থেকে দশম শ্রেণি পর্যন্ত বিজ্ঞান ও
                  গণিতে ধারণাভিত্তিক পাঠদান, এবং প্রতিযোগিতামূলক গণিতে নিয়মিত
                  অনুশীলন। উদ্দেশ্য সহজ — আপনার সন্তান যেন প্রশ্নের উত্তর নয়, প্রশ্নটির
                  কারণটি বুঝতে পারে।
                </p>
              </Reveal>

              <Reveal delay={0.45} y={16}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn to="/admission" variant="solid">
                    ভর্তি সংক্রান্ত তথ্য
                  </Btn>
                  <Btn to="/courses" variant="outlineLight">
                    আমাদের কোর্স দেখুন
                  </Btn>
                  <Btn to="/contact" variant="outlineLight">
                    যোগাযোগ করুন
                  </Btn>
                </div>
              </Reveal>

              <Reveal delay={0.55}>
                <dl className="mt-12 grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
                  {[
                    ["শ্রেণি", "ষষ্ঠ – দশম"],
                    ["মূল বিষয়", "বিজ্ঞান ও গণিত"],
                    ["কোর্স সংখ্যা", "৬টি"],
                  ].map(([k, val]) => (
                    <div key={k} className="bg-slate-ink px-4 py-4">
                      <dt className="micro text-[9.5px] text-cream/60">{k}</dt>
                      <dd className="mt-2 text-[16px] font-medium text-cream">{val}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <HeroPortrait />
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 lg:mt-16">
            <span className="micro text-[9.5px] text-cream/60">সময়সূচি</span>
            <span className="text-[14.5px] text-cream/70">{CONFIG.hours}</span>
            <a
              href={telLink()}
              className="ml-auto flex items-center gap-2 text-[14.5px] text-marigold transition-opacity hover:opacity-75"
            >
              <Phone size={15} /> {CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ============ ০২ · ABOUT ============ */}
      <Section plate="০২" label="About the Institute">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="About Vigyan Pathshala"
              title={
                <>
                  বিজ্ঞান ও গণিতকে{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10">বোঝার জায়গা</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1 z-0 h-3 bg-marigold/45"
                    />
                  </span>
                </>
              }
              intro="ভিজ্ঞান পাঠশালা একটি কনসেপ্ট-ভিত্তিক কোচিং প্রতিষ্ঠান, যেখানে প্রতিটি ছাত্রছাত্নীর বোঝার গতিই পাঠের মান নির্ধারণ করে। আমরা বড় দাবি করি না — আমরা প্রতিটি ক্লাসে ধারণাটি খোলাখুলি আলোচনা করি, অনুশীলন যাচাই করি এবং দুর্বল জায়গাটি চিহ্নিত করে সেখানেই সময় দিই।"
            />

            <ul className="mt-9 space-y-px border border-hair bg-hair">
              {ABOUT_POINTS.map((p, i) => (
                <li key={p.t}>
                  <Reveal delay={i * 0.04} y={14}>
                    <div className="group flex items-start gap-4 bg-cream px-4 py-4 transition-colors duration-300 hover:bg-paper sm:px-5 sm:py-5">
                      <span className="num shrink-0 pt-1 text-[12px] font-semibold text-marigold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[16.5px] font-semibold">{p.t}</h3>
                        <p className="mt-1.5 text-[14.5px] leading-[1.8] text-muted">
                          {p.d}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/about" variant="outline">
                প্রতিষ্ঠান সম্পর্কে বিস্তারিত
              </Btn>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={24}>
              <figure className="relative">
                <div className="aspect-[4/3] w-full overflow-hidden bg-hair">
                  <img
                    src="images/hero-lab.jpg"
                    alt="ল্যাব বেঞ্চে মাপনী, কম্পাস ও প্রস্তুত চার্ট"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <FigureCaption n="চিত্র ০২">
                  মাপা, যাচাই, তারপর প্রমাণ — বিজ্ঞান পড়ার নিয়ম এখান থেকেই শুরু।
                </FigureCaption>
              </figure>
            </Reveal>

            <Reveal delay={0.1}>
              <blockquote className="mt-8 border-l-2 border-marigold bg-paper p-6">
                <p className="text-[18px] leading-[1.75] font-medium tracking-tight sm:text-[20px]">
                  “{CONFIG.tagline}”
                </p>
                <footer className="micro mt-4 text-[9.5px] text-muted">
                  Vigyan Pathshala · Haroa
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 flex flex-wrap gap-2">
                <Tag>Concept-based</Tag>
                <Tag>Science</Tag>
                <Tag>Mathematics</Tag>
                <Tag>Small batch</Tag>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ============ ০৩ · PROGRAMS ============ */}
      <Section plate="০৩" label="Academic Programs" tone="paper">
        <div className="py-16 sm:py-20 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Academic Programs"
              title="একাডেমিক প্রোগ্রাম"
              intro="প্রতিটি শ্রেণির জন্য আলাদা করে সাজানো পাঠ — সিলেবাস অনুযায়ী ধারণা, অনুশীলনী ও মূল্যায়ন।"
            />
            <Reveal delay={0.1}>
              <Btn to="/courses" variant="outline" className="shrink-0">
                সব কোর্স দেখুন
              </Btn>
            </Reveal>
          </div>

          <div className="mt-10 border-t border-hair">
            {COURSES.map((c, i) => (
              <CourseRow key={c.id} course={c} n={i + 1} />
            ))}
          </div>
        </div>
      </Section>

      {/* ============ ০৪ · TEACHER ============ */}
      <Section plate="০৪" label="Meet Your Teacher" tone="dark">
        <div className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal y={22}>
              <figure className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 -left-3 bottom-8 right-8 border border-marigold/70"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-deep">
                  <img
                    src={TEACHER.photo}
                    alt={`${TEACHER.name} — ${TEACHER.role}`}
                    className="h-full w-full object-cover object-[50%_25%]"
                    width={1024}
                    height={1536}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <FigureCaption n="চিত্র ০৩" tone="dark">
                  {TEACHER.name} · {TEACHER.roleLatin}
                </FigureCaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHead
              tone="dark"
              eyebrow="Meet Your Teacher"
              title="আপনার সন্তানের পাশে একজন শিক্ষক"
              intro={TEACHER.intro}
            />

            <Reveal delay={0.14}>
              <div className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
                <div className="bg-slate-ink px-5 py-5">
                  <p className="micro text-[9.5px] text-marigold">শিক্ষক</p>
                  <p className="mt-2 text-[24px] font-semibold tracking-tight">
                    {TEACHER.name}
                    <span className="ml-2 text-[14px] font-normal text-cream/65">
                      {TEACHER.nameLatin}
                    </span>
                  </p>
                  <p className="mt-1 text-[14.5px] text-cream/65">{TEACHER.role}</p>
                </div>
                <div className="bg-slate-ink px-5 py-5">
                  <p className="micro text-[9.5px] text-marigold">পাঠদানের নীতি</p>
                  <p className="mt-2 text-[14.5px] leading-[1.8] text-cream/70">
                    {TEACHER.philosophy}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {TEACHER.expertise.map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-[14.5px] text-cream/75">
                    <Check size={15} className="mt-1 shrink-0 text-marigold" />
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to="/teacher" variant="solid">
                  শিক্ষকের পরিচিতি
                </Btn>
                <Btn to="/admission" variant="outlineLight">
                  ভর্তি সংক্রান্ত তথ্য
                </Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ============ ০৫ · WHY US ============ */}
      <Section plate="০৫" label="Why Choose Us">
        <div className="py-16 sm:py-20 lg:py-24">
          <SectionHead
            eyebrow="Why Choose Vigyan Pathshala"
            title="কেন ভিজ্ঞান পাঠশালা"
            intro="ছয়টি বিষয় যা প্রতিদিনের ক্লাসে আমরা মেনে চলি — এবং অভিভাবক যেন সহজে যাচাই করতে পারেন।"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <FeaturePlate key={f.n} n={f.n} title={f.title} en={f.en} body={f.body} i={i} />
            ))}
          </div>
        </div>
      </Section>

      {/* ============ ০৬ · ADMISSION ============ */}
      <Section plate="০৬" label="Admission Enquiry" tone="dark">
        <ChalkDiagram className="pointer-events-none absolute -right-16 top-6 hidden h-[560px] w-[560px] opacity-70 md:block" />
        <div className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHead
              tone="dark"
              eyebrow="Admission"
              title="ভর্তি সংক্রান্ত তথ্য"
            />
            <Reveal delay={0.12}>
              <p className="mt-7 text-[clamp(1.25rem,3.6vw,1.75rem)] leading-[1.55] font-medium tracking-tight text-cream">
                আপনার সন্তানের উজ্জ্বল ভবিষ্যতের প্রথম পদক্ষেপ আজই শুরু করুন।
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-md text-[15.5px] leading-[1.9] text-cream/65">
                ফরমটি পূরণ করুন — শ্রেণি, বিষয় ও সময়সূচি নিয়ে আমরা আপনার নম্বরে
                যোগাযোগ করব। জরুরি হলে সরাসরি হোয়াটসঅ্যাপ বা কল করতে পারেন।
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waLink("নমস্কার, ভর্তি সংক্রান্ত তথ্য জানতে চাই।")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-lab bg-lab px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#186440]"
                >
                  <MessageCircle size={16} /> হোয়াটসঅ্যাপে লিখুন
                </a>
                <a
                  href={telLink()}
                  className="inline-flex items-center gap-2 border border-cream/35 px-5 py-3 text-[14.5px] text-cream transition-colors hover:bg-cream hover:text-slate-ink"
                >
                  <Phone size={16} /> {CONFIG.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="micro mt-8 flex items-center gap-2 text-[9.5px] text-cream/60">
                <ArrowRight size={12} /> {CONFIG.address.line1}, {CONFIG.address.line2}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal y={26}>
              <AdmissionForm />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ============ ০৭ · FAQ ============ */}
      <Section plate="০৭" label="Common Questions" tone="paper">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Frequently Asked"
              title="সাধারণ প্রশ্ন"
              intro="অভিভাবকদের সাধারণ কিছু প্রশ্নের উত্তর এখানে দেওয়া হলো। আরও কিছু জানতে চাইলে সরাসরি যোগাযোগ করুন।"
            />
            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn to="/contact" variant="outline">
                  যোগাযোগ করুন
                </Btn>
                <Btn to="/admission" variant="ghost">
                  ভর্তি ফরম
                </Btn>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal y={18}>
              <Faq items={FAQS} />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* closing strip */}
      <section className="relative overflow-hidden border-t border-hair bg-cream">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:pr-12 lg:pl-[116px]">
          <div>
            <p className="micro text-[10px] text-marigold-deep">Next step</p>
            <p className="mt-3 max-w-lg text-[clamp(1.3rem,4vw,2rem)] leading-snug font-semibold tracking-tight">
              আজই একটি ক্লাস দেখে শুরু করুন।
            </p>
            <Link
              to="/admission"
              className="link-underline mt-3 inline-block text-[15px] text-muted hover:text-ink"
            >
              ভর্তি সংক্রান্ত তথ্য নিন →
            </Link>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn to="/courses" variant="outline">
              কোর্স তালিকা
            </Btn>
            <Btn href={telLink()} variant="solid">
              কল করুন
            </Btn>
          </div>
        </div>
      </section>
    </>
  );
}
