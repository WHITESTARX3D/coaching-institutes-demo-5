import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn, FigureCaption, Tag } from "../components/ui";
import { Reveal } from "../lib/motion";
import { FeaturePlate, Faq } from "../components/blocks";
import { FAQS, CONFIG } from "../data/site";
import { useSeo } from "../lib/seo";

const METHOD = [
  {
    t: "ধারণার আলোচনা",
    d: "প্রতিটি অধ্যায় একটি প্রশ্ন দিয়ে শুরু হয় — উত্তরটি কী, কেন সেটা সত্য, সেটা আগে নিশ্চিত করা হয়।",
  },
  {
    t: "উদাহরণ ও চিত্র",
    d: "কালোতলা, চার্ট ও বাস্তব জীবনের উদাহরণ — যাতে বইয়ের বাইরেও বিষয়টি বোঝা যায়।",
  },
  {
    t: "অনুশীলন ও যাচাই",
    d: "সমস্যা সমাধানের ধাপ লেখা হয়, তারপর যাচাই করা হয়। ভুল গুলো একসঙ্গে আলোচনা করা হয়।",
  },
  {
    t: "পুনরালোচনা",
    d: "শেষে ফিরে দেখা হয় কোন ধারণাটি দৃঢ় এবং কোথায় আরও সময় লাগবে — সেই অনুযায়ী পরবর্তী ক্লাস সাজানো হয়।",
  },
];

const NOT_CLAIMED = [
  "কোনো ফলাফল বা নির্দিষ্ট ফলাফলের গ্যারান্টি।",
  "কোনো বছরের অভিজ্ঞতা বা প্রতিষ্ঠাকালের দাবি — যা যাচাই করা যায় না এমন তথ্য আমরা লিখি না।",
  "কোনো ডিগ্রি বা পেশাগত যোগ্যতার উল্লেখ, যা যাচাই করা হয়নি।",
  "সংখ্যায় সাফল্যের পরিসংখ্যান — প্রমাণ না থাকলে সংখ্যা দেওয়া হয় না।",
];

export default function About() {
  useSeo(
    "পরিচিতি | ভিজ্ঞান পাঠশালা — কনসেপ্ট-ভিত্তিক কোচিং, হড়া",
    "ভিজ্ঞান পাঠশালা সম্পর্কে — কনসেপ্ট-ভিত্তিক শেখা, বিজ্ঞান ও গণিত শিক্ষা, শিক্ষার্থী-কেন্দ্রিক পাঠদান এবং একাডেমিক প্রস্তুতি। হড়া, পশ্চিমবঙ্গ।",
  );

  return (
    <>
      <PageHero
        plate="০১"
        label="About"
        breadcrumb={{ to: "/about", bn: "পরিচিতি" }}
        eyebrow="About the Institute"
        title={
          <>
            একটি কোচিং, যেখানে{" "}
            <span className="relative inline-block">
              <span className="relative z-10">প্রশ্ন করাই</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 z-0 h-3 bg-marigold/45"
              />
            </span>{" "}
            পাঠের অংশ
          </>
        }
        intro="ভিজ্ঞান পাঠশালা হড়ায় অবস্থিত একটি কনসেপ্ট-ভিত্তিক কোচিং প্রতিষ্ঠান। ষষ্ঠ থেকে দশম শ্রেণি পর্যন্ত বিজ্ঞান ও গণিত, সঙ্গে প্রতিযোগিতামূলক গণিতে নিয়মিত অনুশীলন — এটাই আমাদের পূর্ণ পরিধি। আমরা বড় দাবি করি না; আমরা প্রতিটি ক্লাসে ধারণাটি পরিষ্কার করি, অনুশীলন যাচাই করি এবং অগ্রগতি সম্পর্কে অভিভাবককে অবগত রাখি।"
      />

      {/* narrative */}
      <Section plate="০২" label="Our Approach" tone="paper">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="What we actually do"
              title="পাঠ কীভাবে এগোয়"
              intro="একটি অধ্যায় শেষ হওয়ার আগে তিনটি জিনিস নিশ্চিত করা হয় — ধারণাটি পরিষ্কার, সমস্যা সমাধানের ধাপ মনে, এবং কোথায় আরও অনুশীলন দরকার সেটা জানা।"
            />
            <ol className="mt-9 space-y-px border border-hair bg-hair">
              {METHOD.map((m, i) => (
                <li key={m.t}>
                  <Reveal delay={i * 0.05} y={14}>
                    <div className="flex items-start gap-4 bg-paper px-4 py-5 transition-colors duration-300 hover:bg-cream sm:px-6">
                      <span className="num shrink-0 pt-1 text-[13px] font-semibold text-marigold-deep">
                        ধাপ {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-semibold">{m.t}</h3>
                        <p className="mt-2 text-[15px] leading-[1.85] text-muted">{m.d}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <Reveal y={22}>
              <figure>
                <div className="aspect-[4/3] w-full overflow-hidden bg-hair">
                  <img
                    src="images/gallery-3.jpg"
                    alt="সকালের ক্লাসে ছাত্রছাত্রীরা"
                    className="h-full w-full object-cover"
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <FigureCaption n="চিত্র ০১">
                  ছোট ব্যাচ — প্রতিটি ছাত্রছাত্নীর প্রশ্নের জন্য সময় থাকে।
                </FigureCaption>
              </figure>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 border border-hair bg-cream p-6">
                <p className="micro text-[9.5px] text-marigold-deep">Our scope</p>
                <ul className="mt-4 space-y-2.5 text-[15px] text-ink">
                  {[
                    "ষষ্ঠ – অষ্টম শ্রেণি · বিজ্ঞান ও গণিত",
                    "নবম – দশম শ্রেণি · বিজ্ঞান বিষয়ক",
                    "প্রতিযোগিতামূলক গণিত · আলাদা সময়",
                  ].map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-marigold" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Tag>Concept-based</Tag>
                  <Tag>Science</Tag>
                  <Tag>Mathematics</Tag>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* honesty block */}
      <Section plate="০৩" label="What We Do Not Claim" tone="dark">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHead
              tone="dark"
              eyebrow="Transparency"
              title="যা আমরা দাবি করি না"
              intro="বিশ্বাসযোগ্যতা আসে সত্য কথা থেকে। তাই এমন কোনো তথ্য আমাদের ওয়েবসাইটে নেই যা আমরা যাচাই করতে পারি না।"
            />
            <Reveal delay={0.14}>
              <p className="mt-7 max-w-md text-[15.5px] leading-[1.9] text-cream/65">
                আপনার সন্তানের অগ্রগতি সম্পর্কে আসল তথ্য — উপস্থিতি, অনুশীলন ও দুর্বল
                বিষয় — সেটাই আমরা মাসিক আলোচনায় জানাই। সংখ্যায় সাফল্যের দাবি নয়,
                দৈনন্দিন কাজের রেকর্ডই আমাদের মানদণ্ড।
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to="/teacher" variant="solid">
                  শিক্ষকের পরিচিতি
                </Btn>
                <Btn to="/contact" variant="outlineLight">
                  সরাসরি কথা বলুন
                </Btn>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {NOT_CLAIMED.map((n, i) => (
                <li key={n}>
                  <Reveal delay={i * 0.06} y={16}>
                    <div className="h-full border border-white/18 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-marigold/60">
                      <span className="num text-[12px] font-semibold text-marigold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-4 text-[15px] leading-[1.85] text-cream/75">{n}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* pillars */}
      <Section plate="০৪" label="Academic Focus">
        <div className="py-16 sm:py-20 lg:py-24">
          <SectionHead
            eyebrow="Academic Focus"
            title="পাঁচটি স্তম্ভ"
            intro="প্রতিদিনের পাঠ পাঁচটি স্তম্ভের ওপর দাঁড়ানো — এগুলো থেকে আমরা কখনো সরি না।"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                n: "০১",
                title: "কনসেপ্ট-ভিত্তিক শেখা",
                en: "Concept First",
                body: "সূত্র আগে নয় — কারণ আগে। ধারণাটি বোঝা গেলে প্রয়োগ নিজে থেকেই আসে।",
              },
              {
                n: "০২",
                title: "বিজ্ঞান শিক্ষা",
                en: "Science",
                body: "পদার্থ, রসায়ন ও জীববিজ্ঞন — পরীক্ষা, চিত্র ও পর্যবেক্ষণের মাধ্যমে শেখা।",
              },
              {
                n: "০৩",
                title: "গণিত উন্নয়ন",
                en: "Mathematics",
                body: "নিয়মিত অনুশীলন, ধাপে ধাপে লেখা এবং ভুল বিশ্লেষণ — গতি পরে আসে।",
              },
              {
                n: "০৪",
                title: "শিক্ষার্থী-কেন্দ্রিক পাঠদান",
                en: "Student-Focused",
                body: "কার কোথায় আটকে সেটাই আগে — সিলেবাস তাড়া নয়, বোঝা আগে।",
              },
              {
                n: "০৫",
                title: "একাডেমিক প্রস্তুতি",
                en: "Preparation",
                body: "কাঠামোবদ্ধ অনুশীলন ও নিয়মিত মূল্যায়ন — পরীক্ষার জন্য ধারাবাহিক প্রস্তুতি।",
              },
            ].map((f, i) => (
              <FeaturePlate key={f.n} n={f.n} title={f.title} en={f.en} body={f.body} i={i} />
            ))}
            <Reveal delay={0.3} y={18}>
              <div className="flex h-full flex-col justify-between border border-slate-ink bg-slate-ink p-6 text-cream sm:p-7">
                <div>
                  <p className="micro text-[9.5px] text-marigold">Location</p>
                  <p className="mt-5 text-[20px] leading-snug font-semibold tracking-tight">
                    {CONFIG.address.line1}
                  </p>
                  <p className="mt-2 text-[15px] text-cream/65">{CONFIG.address.line2}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-cream/65">
                    {CONFIG.address.landmark}
                  </p>
                </div>
                <div className="mt-7">
                  <Btn to="/contact" variant="outlineLight">
                    যোগাযোগ করুন
                  </Btn>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* faq */}
      <Section plate="০৫" label="Questions" tone="paper">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Common Questions"
              title="অভিভাবকদের প্রশ্ন"
              intro="সময়, ব্যাচ, ভর্তি ও যোগাযোগ নিয়ে যা সবচেয়ে বেশি জিজ্ঞেস করা হয়।"
            />
          </div>
          <div className="lg:col-span-8">
            <Reveal y={16}>
              <Faq items={FAQS} />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
