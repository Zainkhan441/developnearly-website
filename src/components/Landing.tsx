"use client";

import ExplainerVideo from "./ExplainerVideo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Clapperboard,
  Gift,
  Globe,
  Handshake,
  MessageSquareText,
  PenLine,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
  BellRing,
  Sheet,
  ShoppingCart,
  Megaphone,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";
import { projects } from "../data/projects";
import { REVISIONS } from "../data/services";
import { waLink } from "../data/whatsapp";
import { defaultChoice } from "./SiteApp";
import BeforeAfter from "./BeforeAfter";
import ClientStrip from "./ClientStrip";
import Contact from "./Contact";
import Footer from "./Footer";
import Nav from "./Nav";
import Reveal from "./Reveal";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppIcon from "./WhatsAppIcon";
import Work from "./Work";

const START_MSG = "Hi DevelopNearly! I'd like a free sample for my project.";

export const thumbs = projects.filter((p) => p.image);
export const rowA = thumbs.filter((p) => p.kind === "video");
export const rowB = [...thumbs.filter((p) => p.kind === "website"), ...rowA.slice().reverse()];

export function Marquee({ items, reverse = false }: { items: typeof thumbs; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="flex w-max gap-4 sm:gap-6" style={{ animation: `marquee ${reverse ? 70 : 60}s linear infinite${reverse ? " reverse" : ""}` }}>
      {list.map((p, i) => (
        <div key={`${p.slug}-${i}`} className="relative h-36 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-48 sm:w-[22rem]">
          <Image src={p.image!} alt={p.imageAlt ?? p.title} loading="lazy" fill sizes="(max-width: 640px) 256px, 352px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}


function MiniChat() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.35),transparent_60%)] p-5">
      <span className="ml-auto max-w-[75%] rounded-2xl rounded-br-md bg-[#2563eb] px-3.5 py-2 text-[13px] text-[#fff]">Ye suit M size mein hai?</span>
      <span className="max-w-[80%] rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2 text-[13px] text-white">Ji haan! M aur L dono available hain, order kar doon?</span>
      <span className="flex w-16 gap-1.5 rounded-2xl bg-white/10 px-3.5 py-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-white/70" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </span>
    </div>
  );
}

export const CHOICES = [
  { href: "/video", icon: Clapperboard, title: "Video Editing", text: "YouTube, Shorts, Reels & ads", tone: "from-[#2563eb] to-[#1e40af]", image: "/work/a380.webp" },
  { href: "/websites", icon: Globe, title: "Website", text: "Business sites & online stores", tone: "from-[#0ea5e9] to-[#0369a1]", image: "/work/alaska-restaurant.webp" },
  { href: "/chatbots", icon: Bot, title: "AI Assistant", text: "Replies to customers 24/7", tone: "from-[#7c3aed] to-[#4c1d95]", image: "" },
  { href: "/automation", icon: Zap, title: "Automation", text: "Orders & alerts on autopilot", tone: "from-[#10b981] to-[#047857]", image: "" },
  { href: "/marketing", icon: Megaphone, title: "Marketing", text: "Posts, ads & Google Maps", tone: "from-[#e11d48] to-[#9f1239]", image: "" },
  { href: "/software", icon: LayoutDashboard, title: "Business Software", text: "QR menus, bookings & stock", tone: "from-[#d97706] to-[#92400e]", image: "" },
];

function Chooser() {
  return (
    <div style={{ animationDelay: "0.2s" }} className="mx-auto mt-9 max-w-4xl animate-hero-fade-up rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-3 backdrop-blur-md sm:p-4">
      <p className="px-2 pb-3 pt-1 text-left text-sm font-semibold text-white/80 sm:text-base">What do you need?</p>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
        {CHOICES.map((c) => (
          <Link
            key={c.title}
            href={c.href}
            className="group relative flex min-h-32 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/40 sm:min-h-40"
          >
            {c.image ? (
              <Image src={c.image} alt={`${c.title} service by DevelopNearly`} loading="lazy" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover opacity-40 transition-all duration-500 group-hover:scale-110 group-hover:opacity-60" />
            ) : null}
            <span className={`absolute inset-0 bg-gradient-to-br ${c.tone} opacity-70 mix-blend-multiply transition-opacity group-hover:opacity-50`} />
            <span className={`absolute inset-0 bg-gradient-to-t ${c.tone} opacity-40`} />
            <span className="absolute right-2.5 top-2.5 flex h-9 w-9 sm:right-3 sm:top-3 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#fff]/20 backdrop-blur transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
              <c.icon className="h-5 w-5 text-[#fff]" />
            </span>
            <span className="relative pr-9 font-display text-lg font-bold leading-tight text-[#fff] sm:pr-0 sm:text-xl">{c.title}</span>
            <span className="relative mt-1 text-xs text-[#fff]/85 sm:text-sm">{c.text}</span>
            <ArrowRight className="relative mt-2 h-4 w-4 text-[#fff] transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}

const SERVICE_CARDS = [
  {
    href: "/video",
    icon: Clapperboard,
    tag: "VIDEO EDITING",
    title: "Videos people watch till the end",
    text: "YouTube videos, Shorts, Reels and ad videos for creators and brands, edited for retention",
    points: ["Faceless YouTube & documentaries", "Shorts, Reels & TikToks", "Ad videos for businesses"],
    image: "/work/a380.webp",
    color: "from-[#2563eb]/40",
  },
  {
    href: "/websites",
    icon: Globe,
    tag: "WEBSITES",
    title: "Websites that turn visitors into customers",
    text: "Fast, mobile-friendly websites, landing pages and online stores for businesses",
    points: ["Business websites & online stores", "Booking systems & dashboards", "WhatsApp & Google-ready"],
    image: "/work/alaska-restaurant.webp",
    color: "from-[#0ea5e9]/40",
  },
  {
    href: "/chatbots",
    icon: Bot,
    tag: "AI ASSISTANTS",
    title: "An assistant that replies 24/7",
    text: "A smart AI assistant trained on your business, answering your customers day and night",
    points: ["Answers in your customers' language", "Shows your products & details", "Sends you new orders and leads"],
    image: "",
    color: "from-[#7c3aed]/40",
  },
];

const STEPS = [
  { icon: MessageSquareText, title: "Tell us what you need", text: "Send a message on WhatsApp or fill the form, it takes a minute" },
  { icon: Gift, title: "Get a free sample", text: "We make a free sample or preview, so you see our quality first" },
  { icon: PenLine, title: "We finish it your way", text: `Ask for changes, ${REVISIONS} revisions are free` },
  { icon: Handshake, title: "Pay after delivery", text: "You pay only when the work is done and you love it" },
];

const PROMISES = [
  { icon: Gift, title: "Free sample first", text: "See real work for your project before you decide anything" },
  { icon: ShieldCheck, title: "Pay after delivery", text: "No upfront payment, you pay only when you are happy" },
  { icon: Sparkles, title: "A quote made for you", text: "Every project is different, so you get one clear, fixed quote" },
];

const FAQS = [
  { q: "How much does it cost?", a: "Every project is different, so we never give one price for everyone, tell us what you need, see a free sample and we send a clear fixed quote for your work only" },
  { q: "Do I pay before the work starts?", a: "No, you see a free sample or preview first and pay only after delivery when you are happy with the work" },
  { q: "Can I ask for changes?", a: `Yes, every project includes ${REVISIONS} free revisions` },
  { q: "Do you work with clients outside Pakistan?", a: "Yes, we work with creators and businesses from anywhere in the world, fully online" },
  { q: "How do we talk?", a: "WhatsApp or email, whichever you like, with fast replies and updates at every step" },
];

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" aria-label="Frequently asked questions" className="scroll-mt-24 border-t border-white/5">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">Questions, answered</h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              <button
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-white sm:px-6 sm:text-lg"
              >
                {f.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-bright transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i ? <p className="px-5 pb-5 text-[15px] leading-relaxed text-mist sm:px-6">{f.a}</p> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Landing({ year }: { year: number }) {
  const choice = defaultChoice("video");
  return (
    <div className="min-h-full bg-ink font-sans text-white">
      <Nav />
      <main id="main-content">
        {/* HERO */}
        <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pt-32">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex -rotate-6 scale-125 flex-col justify-center gap-4 opacity-60 sm:gap-6">
            <Marquee items={rowA} />
            <Marquee items={rowB} reverse />
            <Marquee items={rowA.slice(3).concat(rowA.slice(0, 3))} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.8)_50%,rgba(255,255,255,0.6)_100%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#60a5fa]/35 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-40 h-[30rem] w-[30rem] rounded-full bg-[#a78bfa]/35 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/3 h-[22rem] w-[40rem] rounded-full bg-[#f9a8d4]/30 blur-[120px]" />

          <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
            <p className="mx-auto inline-flex animate-hero-fade-up items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 sm:text-sm">
              <ShieldCheck className="h-4 w-4" />
              Free sample first, pay only after delivery
            </p>
            <h1
              style={{ animationDelay: "0.08s" }}
              className="mt-7 animate-hero-fade-up font-display text-[clamp(2.6rem,8vw,5.8rem)] font-bold leading-[0.98] tracking-tight"
            >
              Videos that get <span className="text-gradient-blue">watched</span>
              <br />
              Websites that <span className="text-gradient-blue">sell</span>
            </h1>
            <p style={{ animationDelay: "0.16s" }} className="mx-auto mt-6 max-w-2xl animate-hero-fade-up text-base leading-relaxed text-white/75 sm:text-xl">
              DevelopNearly edits videos, builds websites and sets up AI assistants for creators and businesses that want to grow online
            </p>
            <Chooser />
            <div style={{ animationDelay: "0.24s" }} className="mt-8 flex animate-hero-fade-up flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={waLink(START_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-8 text-base font-semibold text-[#fff] shadow-[0_16px_50px_rgba(79,70,229,0.4)] transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Get a free sample
              </a>
              <a
                href="#work"
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur transition-all hover:border-white/40 hover:bg-white/10"
              >
                <Play className="h-5 w-5 text-bright" />
                See our work
              </a>
            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section id="services" aria-label="What we do" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-center text-xs font-semibold tracking-[0.22em] text-bright">WHAT WE DO</p>
            <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">One team for everything online</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SERVICE_CARDS.map((s, i) => (
              <Reveal key={s.href} delay={i * 0.08} className="h-full">
                <Link
                  href={s.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel transition-all duration-300 hover:-translate-y-1.5 hover:border-bright/50 hover:shadow-[0_24px_60px_rgba(37,99,235,0.2)]"
                >
                  <div className="relative h-52 overflow-hidden">
                    {s.image ? (
                      <Image src={s.image} alt={`${s.title} by DevelopNearly`} loading="lazy" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <MiniChat />
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-t ${s.color} via-panel/40 to-transparent`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#fff] backdrop-blur">
                      <s.icon className="h-4 w-4 text-bright" />
                      {s.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-2xl font-bold leading-tight">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-mist">{s.text}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-[15px] text-white/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-bright" strokeWidth={3} />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-2 font-semibold text-bright">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <Work kind="video" />
        <BeforeAfter />
        <ClientStrip />

        <AutomationSection />

        <PromisesAndProcess />

        <CtaBand />

        <Faq />
        <Contact choice={choice} />
      </main>
      <Footer year={year} />
      <WhatsAppFloat />
    </div>
  );
}

export function AutomationSection({ asH1 = false }: { asH1?: boolean }) {
  return (
    <>
        {/* AUTOMATION */}
      <section id="automation" aria-label="Business automation" className="scroll-mt-24 border-t border-white/5">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] text-emerald-600">BUSINESS AUTOMATION</p>
            {asH1 ? (
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Business automation in Pakistan, stop doing the same work every day</h1>
            ) : (
              <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Stop doing the same work every day</h2>
            )}
            <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
              New order or new lead? You get an alert on your phone in seconds, it is saved in your Google Sheet and your customer gets a thank you email, all by itself while you focus on your business
            </p>
            <ul className="mt-6 space-y-3">
              {["Instant alert on your phone for every new order or lead", "Orders and leads saved to Google Sheets automatically", "Thank you, follow-up and reminder emails to your customers", "Daily or weekly sales and lead reports in your inbox", "Invoices and receipts made automatically as PDF", "Sales and stock sheets that do the maths for you, filled from a simple phone form", "Works with your website, your AI assistant or your order form"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-[15px] text-white/90">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <a
              href={waLink("Hi DevelopNearly! I'd like to automate my business work (orders, alerts, follow-ups).")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-emerald-500 px-7 text-sm font-semibold text-ink transition-colors hover:bg-emerald-400"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Tell us what to automate
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative rounded-3xl border border-white/10 bg-panel p-6 sm:p-8">
              {[
                { icon: ShoppingCart, title: "New order", text: "Floral dress from your website", c: "bg-[#2563eb]" },
                { icon: Sheet, title: "Saved to Google Sheets", text: "Row added automatically", c: "bg-emerald-500" },
                { icon: BellRing, title: "Alert sent to you", text: "On your phone, in one second", c: "bg-[#25D366]" },
                { icon: MessageSquareText, title: "Customer thanked", text: "Thank you email sent", c: "bg-[#7c3aed]" },
              ].map((r, i, arr) => (
                <div key={r.title} className="relative flex items-center gap-4 py-3">
                  {i < arr.length - 1 ? <span aria-hidden="true" className="absolute left-6 top-14 h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-white/30 to-transparent" /> : null}
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${r.c} text-white shadow-lg`}>
                    <r.icon className="h-6 w-6" />
                  </span>
                  <span className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <span className="block font-semibold">{r.title}</span>
                    <span className="block text-sm text-mist">{r.text}</span>
                  </span>
                  <Check className="h-5 w-5 text-emerald-600" strokeWidth={3} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
          <Reveal>
            <div className="rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.22em] text-emerald-600">BUILT AROUND YOU</p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl">Your business, your way</h3>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-mist">
                Every business works differently, so we set everything up the way you need it
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { t: "Alerts where you want them", d: "Phone notification, email or Telegram" },
                  { t: "Your data where you want it", d: "Google Sheets, Excel or your own dashboard" },
                  { t: "Your own messages", d: "Written in your words and your language" },
                  { t: "Something else in mind?", d: "Tell us your idea and we build it for you" },
                ].map((r) => (
                  <div key={r.t} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" strokeWidth={3} />
                    <span>
                      <span className="block font-semibold">{r.t}</span>
                      <span className="block text-sm text-mist">{r.d}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <ExplainerVideo
        id="automation-video"
        eyebrow="SEE IT IN 60 SECONDS"
        title="How automation works"
        text="Meet Sam, a store owner who stopped answering the same questions all day"
        src="/videos/automation-explainer.mp4"
        poster="/videos/automation-poster.jpg"
      />

    </>
  );
}

export function PromisesAndProcess() {
  return (
    <>
        {/* PROMISES */}
      <section aria-label="Our promise" className="border-t border-white/5">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:grid-cols-3 sm:px-8">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2563eb]/15 text-bright">
                  <p.icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-mist">{p.text}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" aria-label="How it works" className="scroll-mt-24 border-t border-white/5 bg-panel/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="text-center text-xs font-semibold tracking-[0.22em] text-bright">HOW IT WORKS</p>
            <h2 className="mt-4 text-center font-display text-4xl font-bold tracking-tight sm:text-5xl">Simple, from first message to delivery</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="h-full">
                <div className="relative h-full rounded-3xl border border-white/10 bg-ink p-7">
                  <span className="font-display text-6xl font-bold text-white/[0.06]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="absolute right-6 top-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563eb] text-[#fff] shadow-[0_10px_30px_rgba(37,99,235,0.45)]">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-mist">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

export function CtaBand() {
  return (
    <>
        {/* CTA */}
      <section aria-label="Start your project" className="px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-bright/30 text-[#fff] bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#0b1b4d] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#fff]/15 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold leading-tight sm:text-5xl">Let us show you, not just tell you</h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-base text-[#fff]/85 sm:text-lg">
              Send us your project and get a free sample, if you love it we finish the rest
            </p>
            <a
              href={waLink(START_MSG)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#fff] px-8 text-base font-bold text-[#1d4ed8] shadow-xl transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Get my free sample
            </a>
          </div>
        </Reveal>
      </section>

    </>
  );
}
