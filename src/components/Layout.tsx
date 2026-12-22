import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X, ArrowUp, Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";
import { gsap, ScrollTrigger, prefersReduced } from "../lib/motion";
import { Logo, Wordmark } from "./Brand";
import { CONFIG, waLink, telLink } from "../data/site";

const NAV = [
  { to: "/", bn: "হোম", en: "Home" },
  { to: "/about", bn: "পরিচিতি", en: "About" },
  { to: "/courses", bn: "কোর্স", en: "Programs" },
  { to: "/teacher", bn: "শিক্ষক", en: "Teacher" },
  { to: "/gallery", bn: "গ্যালারি", en: "Gallery" },
  { to: "/contact", bn: "যোগাযোগ", en: "Contact" },
];

function TopBar() {
  return (
    <div className="hidden bg-slate-ink text-cream lg:block">
      <div className="mx-auto flex h-9 max-w-[1360px] items-center justify-between px-5 pr-12 pl-[116px]">
        <p className="micro text-[10px] text-cream/60">{CONFIG.tagline}</p>
        <div className="flex items-center gap-6">
          <a
            href={telLink()}
            className="micro flex items-center gap-2 text-[10px] text-cream/75 transition-colors hover:text-marigold"
          >
            <Phone size={12} strokeWidth={2} />
            {CONFIG.phoneDisplay}
          </a>
          <a
            href={waLink("নমস্কার, ভিজ্ঞান পাঠশালা সম্পর্কে তথ্য জানতে চাই।")}
            target="_blank"
            rel="noreferrer"
            className="micro flex items-center gap-2 text-[10px] text-marigold transition-opacity hover:opacity-75"
          >
            <MessageCircle size={12} strokeWidth={2} />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [loc.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open || !panelRef.current || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-dl]",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out", delay: 0.08 },
      );
    }, panelRef);
    return () => ctx.revert();
  }, [open]);

  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-hair bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[64px] max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:h-[74px] lg:pr-12 lg:pl-[116px]">
          <Link to="/" aria-label="ভিজ্ঞান পাঠশালা — হোম">
            <Wordmark compact />
          </Link>

          <nav aria-label="প্রধান নেভিগেশন" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-[15px] transition-colors duration-200 ${
                    isActive ? "text-slate-ink" : "text-muted hover:text-slate-ink"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {n.bn}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left bg-marigold transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <Link
              to="/admission"
              className="ml-3 border border-marigold bg-marigold px-5 py-2.5 text-[14.5px] font-medium text-slate-ink transition-all duration-300 hover:bg-[#ffc21f] hover:shadow-[4px_4px_0_0_#141B2E]"
            >
              ভর্তি সংক্রান্ত তথ্য
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="মেনু খুলুন"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center border border-hair text-slate-ink transition-colors hover:border-slate-ink lg:hidden"
          >
            <Menu size={20} strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-slate-deep/60 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          ref={panelRef}
          className={`slateboard absolute inset-y-0 right-0 flex w-full max-w-[400px] flex-col overflow-y-auto text-cream transition-[transform,visibility] ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          style={{
            transitionDuration: "420ms",
            visibility: open ? "visible" : "hidden",
          }}
        >
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
            <span className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" ink="#F7F3E9" />
              <span className="flex flex-col leading-none">
                <span className="text-[17px] font-semibold">ভিজ্ঞান পাঠশালা</span>
                <span className="micro mt-1 text-[9.5px] text-cream/55">
                  Vigyan Pathshala
                </span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="মেনু বন্ধ করুন"
              className="flex h-11 w-11 items-center justify-center border border-white/25 transition-colors hover:bg-white/10"
            >
              <X size={20} strokeWidth={1.8} />
            </button>
          </div>

          <nav aria-label="মোবাইল নেভিগেশন" className="flex flex-col px-5 py-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                data-dl
                className={({ isActive }) =>
                  `flex items-baseline justify-between border-b border-white/10 py-4 text-[19px] transition-colors ${
                    isActive ? "text-marigold" : "text-cream hover:text-marigold"
                  }`
                }
              >
                <span>{n.bn}</span>
                <span className="micro text-[10px] text-cream/60">{n.en}</span>
              </NavLink>
            ))}
            <Link
              to="/admission"
              data-dl
              className="mt-6 border border-marigold bg-marigold px-5 py-3.5 text-center text-[16px] font-semibold text-slate-ink"
            >
              ভর্তি সংক্রান্ত তথ্য
            </Link>
          </nav>

          <div data-dl className="mt-auto border-t border-white/15 px-5 py-5">
            <p className="micro mb-3 text-[10px] text-cream/60">যোগাযোগ</p>
            <a
              href={telLink()}
              className="flex items-center gap-3 py-1.5 text-[15px] transition-colors hover:text-marigold"
            >
              <Phone size={15} /> {CONFIG.phoneDisplay}
            </a>
            <a
              href={waLink("নমস্কার, ভর্তি সংক্রান্ত তথ্য জানতে চাই।")}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 py-1.5 text-[15px] transition-colors hover:text-marigold"
            >
              <MessageCircle size={15} /> হোয়াটসঅ্যাপে লিখুন
            </a>
            <p className="mt-3 text-[13.5px] leading-relaxed text-cream/55">
              {CONFIG.address.line1}, {CONFIG.address.line2}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="slateboard relative overflow-hidden border-t border-white/10 text-cream">
      <div className="relative mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:pr-12 lg:pl-[116px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="flex items-center gap-3">
              <Logo className="h-12 w-12" ink="#F7F3E9" />
              <span className="flex flex-col leading-none">
                <span className="text-[20px] font-semibold">ভিজ্ঞান পাঠশালা</span>
                <span className="micro mt-1.5 text-[10px] text-cream/55">
                  Vigyan Pathshala
                </span>
              </span>
            </span>
            <p className="mt-5 max-w-sm text-[15px] leading-[1.85] text-cream/65">
              {CONFIG.tagline}
            </p>
            <p className="micro mt-5 text-[10px] text-marigold">
              Concept-based Science &amp; Mathematics Coaching
            </p>
          </div>

          <nav aria-label="ফুটার নেভিগেশন" className="lg:col-span-3">
            <p className="micro mb-4 text-[10px] text-cream/60">দ্রুত লিংক</p>
            <ul className="space-y-2.5">
              {[...NAV, { to: "/admission", bn: "ভর্তি তথ্য", en: "Admission" }].map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="link-underline text-[15px] text-cream/75 hover:text-marigold"
                  >
                    {n.bn}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <p className="micro mb-4 text-[10px] text-cream/60">যোগাযোগ</p>
            <ul className="space-y-3.5 text-[15px] text-cream/75">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-marigold" />
                <span className="leading-relaxed">
                  {CONFIG.address.line1}
                  <br />
                  {CONFIG.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-1 shrink-0 text-marigold" />
                <span>{CONFIG.hours}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="mt-1 shrink-0 text-marigold" />
                <a href={telLink()} className="hover:text-marigold">
                  {CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-1 shrink-0 text-marigold" />
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="break-all hover:text-marigold"
                >
                  {CONFIG.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waLink("নমস্কার, ভিজ্ঞান পাঠশালা সম্পর্কে তথ্য জানতে চাই।")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-marigold bg-marigold px-4 py-2.5 text-[14px] font-medium text-slate-ink transition-colors hover:bg-[#ffc21f]"
              >
                <MessageCircle size={15} /> হোয়াটসঅ্যাপ
              </a>
              <a
                href={telLink()}
                className="inline-flex items-center gap-2 border border-cream/35 px-4 py-2.5 text-[14px] text-cream transition-colors hover:bg-cream hover:text-slate-ink"
              >
                <Phone size={15} /> কল করুন
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="micro text-[10px] text-cream/60">
            © {new Date().getFullYear()} {CONFIG.nameEn} · Haroa, West Bengal
          </p>
          <p className="micro text-[10px] text-cream/60">
            {CONFIG.address.landmark}
          </p>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="উপরে ফিরে যান"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" })}
      className={`fixed right-4 bottom-20 z-40 flex h-12 w-12 items-center justify-center border border-slate-ink bg-cream text-slate-ink shadow-[4px_4px_0_0_rgba(20,27,46,0.9)] transition-all duration-300 hover:bg-marigold sm:right-6 sm:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp size={18} strokeWidth={2} />
    </button>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={waLink("নমস্কার, ভিজ্ঞান পাঠশালা সম্পর্কে তথ্য জানতে চাই।")}
      target="_blank"
      rel="noreferrer"
      aria-label="হোয়াটসঅ্যাপে বার্তা পাঠান"
      className="fixed bottom-4 left-4 z-40 flex h-13 w-13 items-center justify-center border border-lab bg-lab p-3.5 text-white shadow-[4px_4px_0_0_rgba(20,27,46,0.85)] transition-transform duration-300 hover:-translate-y-0.5 sm:left-6 sm:bottom-6"
    >
      <MessageCircle size={22} strokeWidth={1.9} />
    </a>
  );
}

export default function Layout() {
  const loc = useLocation();
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", onResize);
    };
  }, [loc.pathname]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform" },
      );
    }, wrap);
    return () => ctx.revert();
  }, [loc.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[70] focus:bg-marigold focus:px-4 focus:py-2 focus:text-slate-ink"
      >
        মূল কন্টেন্টে যান
      </a>
      <Header />
      <div ref={wrap} className="flex-1">
        <main id="main">
          <Outlet />
        </main>
      </div>
      <Footer />
      <BackToTop />
      <WhatsAppFab />
    </div>
  );
}
