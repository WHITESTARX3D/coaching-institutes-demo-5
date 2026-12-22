import { useParams, Link } from "react-router-dom";
import { Check, ArrowLeft, ArrowRight, MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn, Tag, FigureCaption } from "../components/ui";
import { Reveal, DrawRule } from "../lib/motion";
import { COURSES, CONFIG, waLink, telLink } from "../data/site";
import { useSeo } from "../lib/seo";
import NotFound from "./NotFound";

export default function CourseDetail() {
  const { id } = useParams();
  const idx = COURSES.findIndex((c) => c.id === id);
  const course = COURSES[idx];

  useSeo(
    course
      ? `${course.gradeBn} — ${course.track} | ভিজ্ঞান পাঠশালা`
      : "কোর্স পাওয়া যায়নি | ভিজ্ঞান পাঠশালা",
    course ? course.detail : undefined,
  );

  if (!course) return <NotFound />;

  const prev = COURSES[(idx - 1 + COURSES.length) % COURSES.length];
  const next = COURSES[(idx + 1) % COURSES.length];
  const waMsg = `নমস্কার, ${course.gradeBn} (${course.track}) কোর্স সম্পর্কে তথ্য জানতে চাই।`;

  return (
    <>
      <PageHero
        plate={String(idx + 1).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])}
        label={course.gradeEn}
        breadcrumb={{ to: "/courses", bn: "কোর্স" }}
        eyebrow={`${course.gradeEn} · ${course.trackEn}`}
        title={course.gradeBn}
        intro={course.detail}
        cta={{ to: "/admission", bn: "ভর্তি সংক্রান্ত তথ্য" }}
      />

      <Section plate="০২" label="Topics" tone="paper">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="Syllabus Coverage"
              title="যেসব বিষয় আলোচিত হয়"
              intro="প্রতিটি অধ্যায় ধারণা, উদাহরণ ও অনুশীলনী — তিন ধাপে ধাপে এগোয়।"
            />
            <ol className="mt-9 grid gap-px border border-hair bg-hair sm:grid-cols-2">
              {course.topics.map((t, i) => (
                <li key={t}>
                  <Reveal delay={i * 0.03} y={12}>
                    <div className="flex h-full items-start gap-3.5 bg-paper px-4 py-4 transition-colors duration-300 hover:bg-cream">
                      <span className="num shrink-0 pt-0.5 text-[12px] font-semibold text-marigold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15.5px] leading-snug">{t}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={20}>
              <div className="border border-hair bg-cream p-6">
                <p className="micro text-[9.5px] text-marigold-deep">Teaching method</p>
                <h3 className="mt-4 text-[20px] font-semibold tracking-tight">
                  পাঠদানের ধরন
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {course.approach.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[15px] leading-relaxed">
                      <Check size={16} className="mt-1 shrink-0 text-lab" />
                      {a}
                    </li>
                  ))}
                </ul>
                <DrawRule className="mt-6" />
                <p className="micro mt-6 text-[9.5px] text-marigold-deep">Outcomes</p>
                <ul className="mt-4 space-y-3.5">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-3 text-[15px] leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-marigold"
                      />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-5 flex flex-wrap gap-2">
                <Tag>{course.gradeEn}</Tag>
                <Tag>{course.track}</Tag>
                <Tag>{course.topics.length} অধ্যায়</Tag>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-5 flex items-start gap-3 border-l-2 border-marigold bg-paper px-4 py-3.5 text-[14.5px] leading-relaxed text-muted">
                {course.note}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section plate="০৩" label="Enquiry" tone="dark">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-7">
            <SectionHead
              tone="dark"
              eyebrow={`Enquiry · ${course.gradeEn}`}
              title={`${course.gradeBn} — ${course.track}`}
              intro="ক্লাসের সময়, ব্যাচ ও ভর্তি সম্পর্কে জানতে ফরমটি পূরণ করুন অথবা সরাসরি হোয়াটসঅ্যাপে লিখুন।"
            />
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to="/admission" variant="solid">
                  ভর্তি ফরম পূরণ করুন
                </Btn>
                <Btn
                  href={waLink(waMsg)}
                  variant="outlineLight"
                >
                  হোয়াটসঅ্যাপে জানুন
                </Btn>
                <Btn href={telLink()} variant="outlineLight">
                  {CONFIG.phoneDisplay}
                </Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={18}>
              <figure>
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-deep">
                  <img
                    src="images/gallery-1.jpg"
                    alt="কালোতলায় অঙ্কিত জ্যামিতি"
                    className="h-full w-full object-cover"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <FigureCaption n="চিত্র" tone="dark">
                  প্রতিটি অধ্যায় চিত্র দিয়ে শুরু হয়, তারপর সমস্যা সমাধানে যায়।
                </FigureCaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* prev / next */}
        <nav
          aria-label="পাশের কোর্স"
          className="grid gap-px border-t border-white/15 bg-white/15 sm:grid-cols-2"
        >
          <Link
            to={`/courses/${prev.id}`}
            className="group flex items-center gap-4 bg-slate-ink px-1 py-6 transition-colors hover:bg-white/[0.06] sm:px-5"
          >
            <ArrowLeft
              size={18}
              className="shrink-0 text-marigold transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>
              <span className="micro block text-[9.5px] text-cream/60">আগের কোর্স</span>
              <span className="mt-1.5 block text-[16px] font-medium">{prev.gradeBn}</span>
            </span>
          </Link>
          <Link
            to={`/courses/${next.id}`}
            className="group flex items-center justify-end gap-4 bg-slate-ink px-1 py-6 text-right transition-colors hover:bg-white/[0.06] sm:px-5"
          >
            <span>
              <span className="micro block text-[9.5px] text-cream/60">পরের কোর্স</span>
              <span className="mt-1.5 block text-[16px] font-medium">{next.gradeBn}</span>
            </span>
            <ArrowRight
              size={18}
              className="shrink-0 text-marigold transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-4 py-7 text-[14px] text-cream/55">
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-cream/75 hover:text-marigold"
          >
            <MessageCircle size={15} /> হোয়াটসঅ্যাপ
          </a>
          <a
            href={telLink()}
            className="flex items-center gap-2 text-cream/75 hover:text-marigold"
          >
            <Phone size={15} /> {CONFIG.phoneDisplay}
          </a>
          <Link to="/courses" className="ml-auto hover:text-marigold">
            ← সব কোর্সে ফিরে যান
          </Link>
        </div>
      </Section>
    </>
  );
}
