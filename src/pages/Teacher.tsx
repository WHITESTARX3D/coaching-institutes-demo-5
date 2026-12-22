import { Check, Quote } from "lucide-react";
import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn, FigureCaption, Tag } from "../components/ui";
import { Reveal, ScienceField } from "../lib/motion";
import { TEACHER, COURSES } from "../data/site";
import { useSeo } from "../lib/seo";

const ROUTINE = [
  {
    t: "ক্লাস শুরু — আগের দিনের প্রশ্ন",
    d: "যা আগে দেওয়া হয়েছিল সেটা যাচাই করা হয়, ভুলগুলো একসঙ্গে আলোচনা করা হয়।",
  },
  {
    t: "ধারণা উপস্থাপন",
    d: "চিত্র, উদাহরণ ও প্রশ্নের মাধ্যমে নতুন অধ্যায়টি খোলা হয়।",
  },
  {
    t: "সমস্যা সমাধান",
    d: "একসঙ্গে কয়েকটি সমস্যা সমাধান, তারপর নিজে অনুশীলনের জন্য নির্দিষ্ট প্রশ্ন।",
  },
  {
    t: "শেষে সংক্ষিপ্ত ফিডব্যাক",
    d: "কার কোন জায়গায় আটকেছে সেটা জানা হয়, পরের ক্লাস সেই অনুযায়ী সাজানো হয়।",
  },
];

export default function Teacher() {
  useSeo(
    `${TEACHER.name} — ${TEACHER.role} | ভিজ্ঞান পাঠশালা`,
    `ভিজ্ঞান পাঠশালার ${TEACHER.name} — ${TEACHER.role}। পাঠদানের নীতি, বিষয়গত দক্ষতা ও শিক্ষার্থীদের জন্য ব্যক্তিগত বার্তা। হড়া, পশ্চিমবঙ্গ।`,
  );

  return (
    <>
      <PageHero
        plate="০১"
        label="Teacher"
        breadcrumb={{ to: "/teacher", bn: "শিক্ষক" }}
        eyebrow={TEACHER.roleLatin}
        title={
          <>
            আপনার সন্তানের পাশে{" "}
            <span className="relative inline-block">
              <span className="relative z-10">একজন শিক্ষক</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 z-0 h-3 bg-marigold/45"
              />
            </span>
          </>
        }
        intro={TEACHER.intro}
        cta={{ to: "/admission", bn: "ভর্তি সংক্রান্ত তথ্য" }}
      />

      {/* portrait + profile */}
      <Section plate="০২" label="Profile" tone="dark">
        <ScienceField dark />
        <div className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <Reveal y={24}>
              <figure className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -top-3 -left-3 bottom-10 right-10 border border-marigold/70"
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
                <FigureCaption n="চিত্র ০১" tone="dark">
                  {TEACHER.name} · {TEACHER.role} · {TEACHER.nameLatin}
                </FigureCaption>
              </figure>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-6 flex flex-wrap gap-2">
                {COURSES.slice(0, 3).map((c) => (
                  <Tag key={c.id} tone="dark">
                    {c.gradeEn}
                  </Tag>
                ))}
                <Tag tone="dark">Competitive Maths</Tag>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <SectionHead
              tone="dark"
              eyebrow={TEACHER.roleLatin}
              title={TEACHER.name}
              intro={TEACHER.philosophy}
            />

            <Reveal delay={0.14}>
              <blockquote className="relative mt-9 border border-white/18 bg-white/[0.04] p-6 sm:p-8">
                <Quote
                  size={26}
                  className="absolute top-5 right-5 text-marigold/60"
                  aria-hidden="true"
                />
                <p className="max-w-2xl text-[clamp(1.1rem,3.2vw,1.5rem)] leading-[1.65] font-medium tracking-tight text-cream">
                  “{TEACHER.quote}”
                </p>
                <footer className="micro mt-5 text-[9.5px] text-cream/60">
                  {TEACHER.name} · Vigyan Pathshala
                </footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9">
                <p className="micro text-[9.5px] text-marigold">Subject expertise</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {TEACHER.expertise.map((e) => (
                    <li
                      key={e}
                      className="flex items-start gap-3 border-b border-white/12 pb-3 text-[15px] leading-relaxed text-cream/78"
                    >
                      <Check size={15} className="mt-1.5 shrink-0 text-marigold" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn to="/admission" variant="solid">
                  ভর্তি সংক্রান্ত তথ্য
                </Btn>
                <Btn to="/courses" variant="outlineLight">
                  কোর্স দেখুন
                </Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* personal message */}
      <Section plate="০৩" label="Personal Message" tone="paper">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="A message to parents"
              title="অভিভাবকদের জন্য বার্তা"
            />
          </div>
          <div className="lg:col-span-8">
            <Reveal y={18}>
              <p className="text-[clamp(1.15rem,3.4vw,1.6rem)] leading-[1.7] font-medium tracking-tight text-ink">
                {TEACHER.message}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="micro mt-7 flex items-center gap-3 text-[9.5px] text-muted">
                <span className="h-px w-10 bg-hair" />
                {TEACHER.name} · {TEACHER.role}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* routine */}
      <Section plate="০৪" label="Class Routine">
        <div className="py-16 sm:py-20 lg:py-24">
          <SectionHead
            eyebrow="How a class runs"
            title="একটি ক্লাস কীভাবে চলে"
            intro="প্রতিটি ক্লাস একই কাঠামোতে চলে — যাতে ছাত্রছাত্নী জানে পরের ধাপ কী।"
          />
          <ol className="mt-10 grid gap-px border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-4">
            {ROUTINE.map((r, i) => (
              <li key={r.t} className="h-full">
                <Reveal delay={i * 0.06} y={16}>
                  <div className="group flex h-full flex-col bg-cream px-5 py-6 transition-colors duration-300 hover:bg-paper">
                    <span className="num text-[13px] font-semibold text-marigold-deep">
                      ধাপ {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-5 text-[17px] leading-snug font-semibold">{r.t}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.8] text-muted">{r.d}</p>
                    <span
                      aria-hidden="true"
                      className="mt-6 block h-px w-8 bg-hair transition-all duration-500 group-hover:w-full group-hover:bg-marigold"
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.28}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Btn to="/admission" variant="solid">
                ভর্তি সংক্রান্ত তথ্য
              </Btn>
              <Btn to="/gallery" variant="outline">
                গ্যালারি দেখুন
              </Btn>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
