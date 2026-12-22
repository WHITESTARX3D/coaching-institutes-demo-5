import { Section, Btn } from "../components/ui";
import { Reveal } from "../lib/motion";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  useSeo("পাতাটি পাওয়া যায়নি | ভিজ্ঞান পাঠশালা");

  return (
    <Section plate="০৪" label="Not Found" tone="paper">
      <div className="flex min-h-[58vh] flex-col justify-center py-20">
        <Reveal y={16}>
          <p className="micro text-[10px] text-marigold-deep">Error 404</p>
          <h1 className="mt-5 max-w-2xl text-[clamp(2rem,7vw,3.5rem)] leading-[1.18] font-semibold tracking-tight">
            পাতাটি খুঁজে পাওয়া গেল না।
          </h1>
          <p className="mt-5 max-w-lg text-[16px] leading-[1.9] text-muted">
            ঠিক করা লিংকটি সম্ভবত ভুল অথবা পাতাটি সরিয়ে ফেলা হয়েছে। নিচের
            বোতাম দিয়ে হোমে ফিরে যান অথবা কোর্স তালিকা দেখুন।
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn to="/" variant="solid">
              হোমে ফিরে যান
            </Btn>
            <Btn to="/courses" variant="outline">
              কোর্স তালিকা
            </Btn>
            <Btn to="/contact" variant="ghost">
              যোগাযোগ করুন
            </Btn>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
