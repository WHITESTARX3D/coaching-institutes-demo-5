import { Phone, MessageCircle, MapPin, Check } from "lucide-react";
import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn } from "../components/ui";
import { Reveal } from "../lib/motion";
import AdmissionForm from "../components/AdmissionForm";
import ChalkDiagram from "../components/ChalkDiagram";
import { Faq } from "../components/blocks";
import { CONFIG, waLink, telLink, FAQS } from "../data/site";
import { useSeo } from "../lib/seo";

const STEPS = [
  {
    t: "ফরম পূরণ",
    d: "ছাত্রছাত্নীর নাম, শ্রেণি, যোগাযোগ নম্বর ও বিষয়গত আগ্রহ উল্লেখ করুন।",
  },
  {
    t: "ফোনে আলোচনা",
    d: "শ্রেণি, ব্যাচ ও সময়সূচি নিয়ে আমরা আপনার নম্বরে যোগাযোগ করব।",
  },
  {
    t: "ক্লাস শুরু",
    d: "প্রথম ক্লাস দেখার পর সিদ্ধান্ত নিন — তাড়াহুড়ো কোনো দরকার নেই।",
  },
];

export default function Admission() {
  useSeo(
    "ভর্তি সংক্রান্ত তথ্য | ভিজ্ঞান পাঠশালা — হড়া, পশ্চিমবঙ্গ",
    "ভিজ্ঞান পাঠশালায় ভর্তির জন্য অনুরোধ ফরম। ছাত্রছাত্নীর নাম, শ্রেণি, যোগাযোগ নম্বর ও বিষয়গত আগ্রহ দিয়ে আমরা যোগাযোগ করব।",
  );

  return (
    <>
      <PageHero
        plate="০১"
        label="Admission"
        breadcrumb={{ to: "/admission", bn: "ভর্তি" }}
        eyebrow="Admission Enquiry"
        title="ভর্তি সংক্রান্ত তথ্য"
        intro="আপনার সন্তানের উজ্জ্বল ভবিষ্যতের প্রথম পদক্ষেপ আজই শুরু করুন। ফরমটি পূরণ করুন — শ্রেণি, বিষয় ও সময়সূচি নিয়ে আমরা আপনার নম্বরে যোগাযোগ করব।"
      />

      {/* steps */}
      <Section plate="০২" label="How It Works" tone="paper">
        <div className="py-14 sm:py-16 lg:py-20">
          <SectionHead
            eyebrow="Three simple steps"
            title="ভর্তির তিনটি ধাপ"
            intro="কোনো জটিল প্রক্রিয়া নেই — তিনটি ধাপে ক্লাস শুরু করা যায়।"
          />
          <ol className="mt-9 grid gap-px border border-hair bg-hair sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="h-full">
                <Reveal delay={i * 0.06} y={16}>
                  <div className="group flex h-full flex-col bg-paper px-5 py-6 transition-colors duration-300 hover:bg-cream">
                    <span className="flex items-center gap-3">
                      <span className="num text-[13px] font-semibold text-marigold-deep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-hair transition-colors duration-500 group-hover:bg-marigold" />
                    </span>
                    <h3 className="mt-5 text-[18px] font-semibold">{s.t}</h3>
                    <p className="mt-3 text-[14.5px] leading-[1.8] text-muted">{s.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* the form band — memorable moment */}
      <Section plate="০৩" label="Enquiry Form" tone="dark">
        <ChalkDiagram className="pointer-events-none absolute -right-20 top-10 hidden h-[600px] w-[600px] opacity-70 lg:block" />
        <div className="relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-5">
            <SectionHead
              tone="dark"
              eyebrow="Enquiry"
              title="আপনার সন্তানের জন্য আজই শুরু করুন"
            />
            <Reveal delay={0.12}>
              <p className="mt-7 text-[clamp(1.2rem,3.6vw,1.7rem)] leading-[1.55] font-medium tracking-tight text-cream">
                আপনার সন্তানের উজ্জ্বল ভবিষ্যতের প্রথম পদক্ষেপ আজই শুরু করুন।
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="mt-7 space-y-3.5">
                {[
                  "ফরম পূরণ করলেই আমরা যোগাযোগ করব।",
                  "জরুরি হলে সরাসরি হোয়াটসঅ্যাপ বা কল করুন।",
                  "প্রথম ক্লাস দেখে সিদ্ধান্ত নেওয়ার সুযোগ আছে।",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15.5px] text-cream/72">
                    <Check size={16} className="mt-1 shrink-0 text-marigold" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-3">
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
              <p className="micro mt-8 flex items-start gap-2 text-[9.5px] leading-relaxed text-cream/60">
                <MapPin size={12} className="mt-0.5 shrink-0" />
                {CONFIG.address.line1}, {CONFIG.address.line2}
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

      {/* faq */}
      <Section plate="০৪" label="Admission FAQ">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Before you enrol"
              title="ভর্তির আগে যা জানা দরকার"
              intro="সময়, ব্যাচ ও যোগাযোগ নিয়ে সাধারণ প্রশ্নের উত্তর।"
            />
            <Reveal delay={0.14}>
              <div className="mt-7">
                <Btn to="/contact" variant="outline">
                  যোগাযোগ পাতা
                </Btn>
              </div>
            </Reveal>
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
