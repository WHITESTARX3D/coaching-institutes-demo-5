import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn, Tag } from "../components/ui";
import { Reveal } from "../lib/motion";
import { CourseRow } from "../components/blocks";
import { COURSES, waLink } from "../data/site";
import { useSeo } from "../lib/seo";
import { MessageCircle } from "lucide-react";

export default function Courses() {
  useSeo(
    "একাডেমিক প্রোগ্রাম | ভিজ্ঞান পাঠশালা — ষষ্ঠ থেকে দশম শ্রেণি ও প্রতিযোগিতামূলক গণিত",
    "ভিজ্ঞান পাঠশালার কোর্স: ষষ্ঠ–অষ্টম শ্রেণি বিজ্ঞান ও গণিত, নবম–দশম শ্রেণি বিজ্ঞান এবং প্রতিযোগিতামূলক গণিত। প্রতিটি কোর্সের বিষয়, পাঠদানের ধরন ও ফলাফল জানুন।",
  );

  const senior = COURSES.filter((c) =>
    ["class-ix-science", "class-x-science", "competitive-mathematics"].includes(c.id),
  );

  return (
    <>
      <PageHero
        plate="০১"
        label="Programs"
        breadcrumb={{ to: "/courses", bn: "কোর্স" }}
        eyebrow="Academic Programs"
        title="একাডেমিক প্রোগ্রাম"
        intro="ষষ্ঠ থেকে দশম শ্রেণি পর্যন্ত বিজ্ঞান ও গণিত, আর আলাদা সময়ে প্রতিযোগিতামূলক গণিত। প্রতিটি কোর্সে বিষয়তালিকা, পাঠদানের ধরন ও কী তৈরি হবে সেটা খোলাখুলি দেওয়া আছে।"
        cta={{ to: "/admission", bn: "ভর্তি সংক্রান্ত তথ্য" }}
      />

      {/* overview table */}
      <Section plate="০২" label="At a Glance" tone="paper">
        <div className="py-14 sm:py-18 lg:py-20">
          <SectionHead
            eyebrow="At a Glance"
            title="এক নজরে সব কোর্স"
            intro="কোন শ্রেণিতে কোন বিষয় এবং মূল ফোকাস কোথায় — সংক্ষেপে।"
          />
          <Reveal y={16}>
            <div className="mt-9 overflow-x-auto border border-hair bg-paper">
              <table className="w-full min-w-[620px] border-collapse text-left">
                <caption className="sr-only">ভিজ্ঞান পাঠশালার কোর্স তালিকা</caption>
                <thead>
                  <tr className="border-b border-hair bg-cream">
                    <th scope="col" className="micro px-4 py-3.5 text-[9.5px] text-muted">
                      শ্রেণি / কোর্স
                    </th>
                    <th scope="col" className="micro px-4 py-3.5 text-[9.5px] text-muted">
                      বিষয়
                    </th>
                    <th scope="col" className="micro px-4 py-3.5 text-[9.5px] text-muted">
                      মূল ফোকাস
                    </th>
                    <th scope="col" className="micro px-4 py-3.5 text-[9.5px] text-muted">
                      ধারণা
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COURSES.map((c) => (
                    <tr
                      key={c.id}
                      className="border-b border-hair transition-colors last:border-b-0 hover:bg-cream"
                    >
                      <th
                        scope="row"
                        className="px-4 py-4 align-top text-[15.5px] font-semibold"
                      >
                        {c.gradeBn}
                        <span className="micro mt-1.5 block text-[9.5px] font-normal text-muted">
                          {c.gradeEn}
                        </span>
                      </th>
                      <td className="px-4 py-4 align-top text-[14.5px] text-lab">
                        {c.track}
                      </td>
                      <td className="px-4 py-4 align-top text-[14.5px] leading-relaxed text-muted">
                        {c.topics.slice(0, 3).join(" · ")}
                      </td>
                      <td className="px-4 py-4 align-top text-[13.5px] text-muted">
                        {c.approach[0]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* full ledger */}
      <Section plate="০৩" label="All Programs">
        <div className="py-16 sm:py-20 lg:py-24">
          <SectionHead
            eyebrow="Program Details"
            title="বিস্তারিত কোর্স তালিকা"
            intro="যেকোনো সারিতে ক্লিক করলে সেই কোর্সের বিষয়তালিকা, পাঠদানের ধরন ও ফলাফল দেখা যাবে।"
          />

          <div className="mt-10 border-t border-hair">
            {COURSES.map((c, i) => (
              <CourseRow key={c.id} course={c} n={i + 1} />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            <Tag>ষষ্ঠ – অষ্টম · বিজ্ঞান ও গণিত</Tag>
            <Tag>নবম – দশম · বিজ্ঞান বিষয়ক</Tag>
            <Tag>প্রতিযোগিতামূলক গণিত</Tag>
          </div>
        </div>
      </Section>

      {/* senior band */}
      <Section plate="০৪" label="Class IX – X" tone="dark">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHead
              tone="dark"
              eyebrow="Board Year"
              title="নবম ও দশম শ্রেণি — বোর্ড প্রস্তুতি"
              intro="এই দুই শ্রেণিতে নতুন করে শেখার চেয়ে ধারণাগত পুনরালোচনা, গতি ও নিয়মিত মূল্যায়নে বেশি গুরুত্ব দেওয়া হয়।"
            />
            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn to="/courses/class-x-science" variant="solid">
                  দশম শ্রেণির কোর্স
                </Btn>
                <Btn to="/courses/class-ix-science" variant="outlineLight">
                  নবম শ্রেণির কোর্স
                </Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-3">
              {senior.map((c, i) => (
                <li key={c.id}>
                  <Reveal delay={i * 0.06} y={16}>
                    <a
                      href={`#/courses/${c.id}`}
                      className="group flex h-full flex-col border border-white/18 bg-white/[0.04] p-5 transition-all duration-300 hover:border-marigold hover:bg-white/[0.08]"
                    >
                      <span className="micro text-[9.5px] text-marigold">{c.gradeEn}</span>
                      <span className="mt-3 text-[18px] font-semibold">{c.gradeBn}</span>
                      <span className="mt-2 text-[14px] text-cream/65">{c.track}</span>
                      <span className="mt-4 block h-px w-8 bg-marigold transition-all duration-500 group-hover:w-full" />
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.24}>
              <a
                href={waLink("নমস্কার, কোর্স সম্পর্কে তথ্য জানতে চাই।")}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-lab bg-lab px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#186440]"
              >
                <MessageCircle size={16} /> হোয়াটসঅ্যাপে কোর্স সম্পর্কে জানুন
              </a>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
