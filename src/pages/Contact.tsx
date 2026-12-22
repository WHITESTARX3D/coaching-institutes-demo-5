import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { Section, SectionHead, Btn, FigureCaption } from "../components/ui";
import { Reveal, prefersReduced, gsap } from "../lib/motion";
import { Faq } from "../components/blocks";
import { CONFIG, waLink, telLink, FAQS } from "../data/site";
import { useSeo } from "../lib/seo";
import { useEffect, useRef } from "react";

/** Hand-drawn locality schematic — no external map service required. */
function LocalityMap() {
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
          duration: 1.8,
          delay: i * 0.12,
          ease: "power1.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      gsap.fromTo(
        el.querySelector("[data-pin]"),
        { scale: 0, transformOrigin: "center" },
        {
          scale: 1,
          duration: 0.6,
          delay: 1.4,
          ease: "back.out(2)",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 800 520"
      className="h-auto w-full"
      role="img"
      aria-label="হড়া এলাকার সরলৈখিক মানচিত্র — ভিজ্ঞান পাঠশালার অবস্থান"
    >
      <rect width="800" height="520" fill="#FFFDF7" />
      <g stroke="#DED6C3" strokeWidth="1">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="520" />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
        ))}
      </g>

      {/* roads */}
      <g fill="none" strokeLinecap="round">
        <path data-draw d="M0 330 C 200 320, 340 300, 800 250" stroke="#141B2E" strokeWidth="16" opacity="0.12" />
        <path data-draw d="M0 330 C 200 320, 340 300, 800 250" stroke="#141B2E" strokeWidth="2.5" strokeDasharray="10 8" />
        <path data-draw d="M300 0 C 320 160, 360 300, 420 520" stroke="#141B2E" strokeWidth="12" opacity="0.1" />
        <path data-draw d="M300 0 C 320 160, 360 300, 420 520" stroke="#141B2E" strokeWidth="2.5" strokeDasharray="10 8" />
        <path data-draw d="M60 60 L 740 460" stroke="#1F7A4D" strokeWidth="2" opacity="0.45" strokeDasharray="6 7" />
      </g>

      {/* blocks */}
      <g fill="none" stroke="#DED6C3" strokeWidth="1.5">
        <rect x="90" y="380" width="150" height="90" />
        <rect x="540" y="60" width="170" height="100" />
        <rect x="520" y="360" width="140" height="90" />
      </g>

      {/* labels */}
      <g fontFamily="Hind Siliguri, sans-serif" fontSize="17" fill="#6B6659">
        <text x="105" y="432">হড়া বাজার</text>
        <text x="556" y="118">বাসস্ট্যান্ড</text>
        <text x="536" y="414">স্থানীয় বাজার</text>
        <text x="24" y="316" fontSize="15" fill="#6B6659">
          প্রধান সড়ক
        </text>
      </g>

      {/* pin */}
      <g transform="translate(392 236)">
        <g data-pin>
          <circle r="46" fill="#F5B301" opacity="0.18" />
          <circle r="30" fill="#F5B301" opacity="0.32" />
          <path
            d="M0 -34 C 17 -34 30 -21 30 -4 C 30 16 0 40 0 40 C 0 40 -30 16 -30 -4 C -30 -21 -17 -34 0 -34 Z"
            fill="#141B2E"
          />
          <circle cy="-4" r="10" fill="#F5B301" />
        </g>
      </g>
      <g fontFamily="Hind Siliguri, sans-serif">
        <text x="446" y="228" fontSize="21" fontWeight="600" fill="#141B2E">
          ভিজ্ঞান পাঠশালা
        </text>
        <text x="446" y="256" fontSize="15" fill="#6B6659">
          হড়া, উত্তর ২৪ পরগনা
        </text>
      </g>

      {/* compass */}
      <g transform="translate(730 450)" stroke="#141B2E" fill="none" strokeWidth="1.5">
        <circle r="26" opacity="0.35" />
        <path d="M0 -20 L7 6 L0 0 L-7 6 Z" fill="#F5B301" stroke="none" />
        <text
          x="0"
          y="-32"
          fontSize="12"
          fill="#141B2E"
          stroke="none"
          textAnchor="middle"
          fontFamily="Space Grotesk, sans-serif"
        >
          N
        </text>
      </g>
    </svg>
  );
}

export default function Contact() {
  useSeo(
    "যোগাযোগ | ভিজ্ঞান পাঠশালা — হড়া, পশ্চিমবঙ্গ",
    "ভিজ্ঞান পাঠশালার যোগাযোগ তথ্য: ঠিকানা, ফোন, হোয়াটসঅ্যাপ, ইমেইল ও সময়সূচি। হড়া, উত্তর ২৪ পরগনা, পশ্চিমবঙ্গ।",
  );

  const cards = [
    {
      icon: MapPin,
      label: "ঠিকানা",
      value: `${CONFIG.address.line1}, ${CONFIG.address.line2}`,
      sub: CONFIG.address.landmark,
      href: undefined as string | undefined,
    },
    {
      icon: Phone,
      label: "ফোন",
      value: CONFIG.phoneDisplay,
      sub: "সকাল ১০টা – রাত ৮টা",
      href: telLink(),
    },
    {
      icon: MessageCircle,
      label: "হোয়াটসঅ্যাপ",
      value: "এখনই বার্তা পাঠান",
      sub: "দ্রুত উত্তরের জন্য",
      href: waLink("নমস্কার, ভিজ্ঞান পাঠশালা সম্পর্কে তথ্য জানতে চাই।"),
    },
    {
      icon: Mail,
      label: "ইমেইল",
      value: CONFIG.email,
      sub: "লিখিত অনুরোধের জন্য",
      href: `mailto:${CONFIG.email}`,
    },
    {
      icon: Clock,
      label: "সময়সূচি",
      value: CONFIG.hours,
      sub: CONFIG.hoursEn,
      href: undefined,
    },
  ];

  return (
    <>
      <PageHero
        plate="০১"
        label="Contact"
        breadcrumb={{ to: "/contact", bn: "যোগাযোগ" }}
        eyebrow="Contact Information"
        title="যোগাযোগ করুন"
        intro="ভর্তি, ক্লাসের সময় বা কোর্স সম্পর্কে যেকোনো প্রশ্ন — ফোন, হোয়াটসঅ্যাপ বা ইমেইলে সরাসরি যোগাযোগ করুন। আমরা যত দ্রুত সম্ভব উত্তর দেব।"
      />

      {/* contact cards */}
      <Section plate="০২" label="Reach Us" tone="paper">
        <div className="py-14 sm:py-16 lg:py-20">
          <SectionHead
            eyebrow="Direct lines"
            title="সহজে যোগাযোগ"
            intro="কোনো একটি বেছে নিন — প্রতিটি সরাসরি কাজ করে।"
          />
          <ul className="mt-9 grid gap-px border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, i) => {
              const Icon = c.icon;
              const body = (
                <>
                  <span className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center bg-cream text-slate-ink transition-colors duration-300 group-hover:bg-marigold">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-hair transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-marigold-deep"
                    />
                  </span>
                  <span className="micro mt-6 block text-[9.5px] text-muted">
                    {c.label}
                  </span>
                  <span className="mt-2.5 block text-[16.5px] leading-snug font-semibold break-words">
                    {c.value}
                  </span>
                  <span className="mt-2 block text-[14px] text-muted">{c.sub}</span>
                </>
              );
              return (
                <li key={c.label} className="h-full">
                  <Reveal delay={Math.min(i, 5) * 0.05} y={16}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex h-full flex-col bg-paper p-6 transition-colors duration-300 hover:bg-cream"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="group flex h-full flex-col bg-paper p-6">
                        {body}
                      </div>
                    )}
                  </Reveal>
                </li>
              );
            })}
            <li className="h-full">
              <Reveal delay={0.3} y={16}>
                <div className="flex h-full flex-col justify-between bg-slate-ink p-6 text-cream">
                  <div>
                    <span className="micro text-[9.5px] text-marigold">Admission</span>
                    <p className="mt-4 text-[19px] leading-snug font-semibold">
                      ভর্তি সংক্রান্ত তথ্য নিন
                    </p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-cream/65">
                      ফরম পূরণ করলে আমরা আপনার নম্বরে যোগাযোগ করব।
                    </p>
                  </div>
                  <div className="mt-6">
                    <Btn to="/admission" variant="solid">
                      ভর্তি ফরম
                    </Btn>
                  </div>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </Section>

      {/* map */}
      <Section plate="০৩" label="Locality" tone="light">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Where we are"
              title="কোথায় আমরা"
              intro="হড়া বাজার এলাকা, স্থানীয় বাসস্ট্যান্ড থেকে কিছু দূরে। প্রথমবার আসলে ফোন করে সহজেই পৌঁছে যাওয়া যাবে।"
            />
            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn
                  href={waLink("নমস্কার, পাঠশালার ঠিকানা সম্পর্কে জানতে চাই।")}
                  variant="green"
                >
                  পথ জিজ্ঞেস করুন
                </Btn>
                <Btn href={telLink()} variant="outline">
                  কল করুন
                </Btn>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <address className="mt-7 border-l-2 border-marigold bg-paper px-5 py-4 text-[15.5px] leading-[1.9] not-italic text-ink">
                <strong className="font-semibold">ভিজ্ঞান পাঠশালা</strong>
                <br />
                {CONFIG.address.line1}
                <br />
                {CONFIG.address.line2}
              </address>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal y={22}>
              <figure className="border border-hair bg-paper p-3 sm:p-4">
                <div className="overflow-hidden border border-hair">
                  <LocalityMap />
                </div>
                <FigureCaption n="চিত্র ০১">
                  সরলৈখিক মানচিত্র — প্রধান সড়ক ও স্থানীয় ল্যান্ডমার্ক অনুযায়ী অবস্থান।
                </FigureCaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* faq + cta */}
      <Section plate="০৪" label="Questions" tone="dark">
        <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHead
              tone="dark"
              eyebrow="Still wondering"
              title="আরও কিছু জানতে চান?"
              intro="সাধারণ প্রশ্নগুলোর উত্তর এখানে আছে। অন্য কিছু থাকলে সরাসরি ফোন করুন।"
            />
            <Reveal delay={0.14}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn href={telLink()} variant="solid">
                  {CONFIG.phoneDisplay}
                </Btn>
                <Btn to="/admission" variant="outlineLight">
                  ভর্তি ফরম
                </Btn>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal y={16}>
              <Faq items={FAQS} tone="dark" />
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
