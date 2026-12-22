import { useState, type FormEvent } from "react";
import { Check, MessageCircle, Phone, AlertCircle } from "lucide-react";
import { waLink, telLink } from "../data/site";

type Fields = {
  student: string;
  parent: string;
  grade: string;
  phone: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  student: "",
  parent: "",
  grade: "",
  phone: "",
  subject: "",
  message: "",
};

const GRADES = [
  "ষষ্ঠ শ্রেণি",
  "সপ্তম শ্রেণি",
  "অষ্টম শ্রেণি",
  "নবম শ্রেণি",
  "দশম শ্রেণি",
  "প্রতিযোগিতামূলক গণিত",
];

const SUBJECTS = [
  "বিজ্ঞান ও গণিত",
  "শুধু বিজ্ঞান",
  "শুধু গণিত",
  "প্রতিযোগিতামূলক গণিত",
];

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.student.trim().length < 2)
    e.student = "ছাত্রছাত্রীর নাম লিখুন (অন্তত ২ অক্ষর)।";
  if (v.parent.trim().length < 2) e.parent = "অভিভাবকের নাম লিখুন।";
  if (!v.grade) e.grade = "শ্রেণি নির্বাচন করুন।";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13)
    e.phone = "সঠিক ১০ সংখ্যার মোবাইল নম্বর লিখুন।";
  if (!v.subject) e.subject = "বিষয়ের আগ্রহ নির্বাচন করুন।";
  return e;
}

const fieldCls =
  "w-full border border-hair bg-paper px-4 py-3 text-[15.5px] text-ink outline-none transition-all duration-200 placeholder:text-muted/55 focus:border-slate-ink focus:shadow-[3px_3px_0_0_#F5B301]";

const labelCls = "micro mb-2 block text-[10px] text-muted";

export default function AdmissionForm({ compact = false }: { compact?: boolean }) {
  const [v, setV] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Fields | null>(null);

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: ev.target.value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      first?.focus();
      first?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    setSent(v);
  }

  if (sent) {
    const msg = `নমস্কার, ভর্তি সংক্রান্ত তথ্য চাই।
ছাত্রছাত্নী: ${sent.student}
অভিভাবক: ${sent.parent}
শ্রেণি: ${sent.grade}
মোবাইল: ${sent.phone}
বিষয়: ${sent.subject}${sent.message ? `\nবার্তা: ${sent.message}` : ""}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-lab bg-paper p-6 sm:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lab text-white">
          <Check size={24} strokeWidth={2.4} />
        </span>
        <h3 className="mt-5 text-[22px] font-semibold tracking-tight sm:text-[26px]">
          আপনার তথ্য পৌঁছে গেছে।
        </h3>
        <p className="mt-3 text-[15.5px] leading-[1.85] text-muted">
          ধন্যবাদ {sent.student}-এর অভিভাবক। আমরা যত দ্রুত সম্ভব{" "}
          <span className="num font-medium text-ink">{sent.phone}</span> নম্বরে
          যোগাযোগ করব। জরুরি হলে নিচের বোতাম থেকে সরাসরি হোয়াটসঅ্যাপে বার্তা
          পাঠান।
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-px border border-hair bg-hair sm:grid-cols-2">
          {[
            ["ছাত্রছাত্নী", sent.student],
            ["অভিভাবক", sent.parent],
            ["শ্রেণি", sent.grade],
            ["বিষয়", sent.subject],
          ].map(([k, val]) => (
            <div key={k} className="bg-paper px-4 py-3">
              <dt className="micro text-[9.5px] text-muted">{k}</dt>
              <dd className="mt-1.5 text-[15px] font-medium">{val}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={waLink(msg)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-lab bg-lab px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#186440]"
          >
            <MessageCircle size={16} /> হোয়াটসঅ্যাপে পাঠান
          </a>
          <a
            href={telLink()}
            className="inline-flex items-center gap-2 border border-slate-ink/30 px-5 py-3 text-[14.5px] font-medium text-slate-ink transition-colors hover:bg-slate-ink hover:text-cream"
          >
            <Phone size={16} /> এখনই কল করুন
          </a>
          <button
            type="button"
            onClick={() => {
              setSent(null);
              setV(EMPTY);
            }}
            className="inline-flex items-center px-3 py-3 text-[14.5px] text-muted underline underline-offset-4 hover:text-ink"
          >
            নতুন করে ফর্ম পূরণ করুন
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-hair bg-paper p-5 sm:p-8">
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-hair pb-4">
        <h3 className="text-[20px] font-semibold tracking-tight sm:text-[23px]">
          ভর্তি সংক্রান্ত তথ্য
        </h3>
        <span className="micro text-[9.5px] text-muted">Form 01</span>
      </div>

      <div className={`grid gap-5 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        <div>
          <label className={labelCls} htmlFor="ad-student">
            ছাত্রছাত্নীর নাম *
          </label>
          <input
            id="ad-student"
            className={fieldCls}
            value={v.student}
            onChange={set("student")}
            data-invalid={!!errors.student}
            aria-invalid={!!errors.student}
            placeholder="যেমন: অনিক দাস"
            autoComplete="name"
          />
          <FieldError msg={errors.student} />
        </div>

        <div>
          <label className={labelCls} htmlFor="ad-parent">
            অভিভাবক / অভিভাবিকার নাম *
          </label>
          <input
            id="ad-parent"
            className={fieldCls}
            value={v.parent}
            onChange={set("parent")}
            data-invalid={!!errors.parent}
            aria-invalid={!!errors.parent}
            placeholder="যেমন: সুব্রত দাস"
            autoComplete="name"
          />
          <FieldError msg={errors.parent} />
        </div>

        <div>
          <label className={labelCls} htmlFor="ad-grade">
            শ্রেণি *
          </label>
          <select
            id="ad-grade"
            className={fieldCls}
            value={v.grade}
            onChange={set("grade")}
            data-invalid={!!errors.grade}
            aria-invalid={!!errors.grade}
          >
            <option value="">— নির্বাচন করুন —</option>
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <FieldError msg={errors.grade} />
        </div>

        <div>
          <label className={labelCls} htmlFor="ad-phone">
            যোগাযোগ নম্বর *
          </label>
          <input
            id="ad-phone"
            type="tel"
            inputMode="tel"
            className={`${fieldCls} num`}
            value={v.phone}
            onChange={set("phone")}
            data-invalid={!!errors.phone}
            aria-invalid={!!errors.phone}
            placeholder="98300 00000"
            autoComplete="tel"
          />
          <FieldError msg={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="ad-subject">
            বিষয়গত আগ্রহ *
          </label>
          <select
            id="ad-subject"
            className={fieldCls}
            value={v.subject}
            onChange={set("subject")}
            data-invalid={!!errors.subject}
            aria-invalid={!!errors.subject}
          >
            <option value="">— নির্বাচন করুন —</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldError msg={errors.subject} />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="ad-message">
            বার্তা (ঐচ্ছিক)
          </label>
          <textarea
            id="ad-message"
            rows={4}
            className={`${fieldCls} resize-none`}
            value={v.message}
            onChange={set("message")}
            placeholder="সন্তানের বর্তমান পড়াশোনা, দুর্বল বিষয় বা সময়সূচি সম্পর্কে লিখুন।"
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-hair pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[13px] leading-relaxed text-muted">
          ফরমটি পূরণ করলে আপনার তথ্য শুধু যোগাযোগের জন্যই ব্যবহৃত হবে।
        </p>
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2.5 border border-marigold bg-marigold px-7 py-3.5 text-[15px] font-semibold text-slate-ink transition-all duration-300 hover:bg-[#ffc21f] hover:shadow-[5px_5px_0_0_#141B2E]"
        >
          তথ্য পাঠান
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </form>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="mt-2 flex items-start gap-1.5 text-[13px] leading-snug text-[#B3261E]">
      <AlertCircle size={14} className="mt-0.5 shrink-0" />
      {msg}
    </p>
  );
}
