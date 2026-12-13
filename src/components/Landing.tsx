"use client";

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

const thumbs = projects.filter((p) => p.image);
const rowA = thumbs.filter((p) => p.kind === "video");
const rowB = [...thumbs.filter((p) => p.kind === "website"), ...rowA.slice().reverse()];

function Marquee({ items, reverse = false }: { items: typeof thumbs; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="flex w-max gap-4 sm:gap-6" style={{ animation: `marquee ${reverse ? 70 : 60}s linear infinite${reverse ? " reverse" : ""}` }}>
      {list.map((p, i) => (
        <div key={`${p.slug}-${i}`} className="relative h-36 w-64 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-48 sm:w-[22rem]">
          <Image src={p.image!} alt="" fill sizes="(max-width: 640px) 256px, 352px" className="object-cover" />
        </div>
      ))}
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
    points: ["Business websites & landing pages", "Online stores", "WhatsApp & Google-ready"],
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
    image: "/work/zelnivo.webp",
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
  { icon: ShieldCheck, title: "Pay after delivery", text: "No upfront payment. You pay only when you are happy" },
  { icon: Sparkles, title: "A quote made for you", text: "Every project is different, so you get one clear, fixed quote" },
];

const FAQS = [
  { q: "How much does it cost?", a: "Every project is different, so we never give one price for everyone. Tell us what you need, see a free sample, and we send a clear fixed quote for your work only" },
  { q: "Do I pay before the work starts?", a: "No. You see a free sample or preview first, and you pay only after delivery when you are happy with the work" },
  { q: "Can I ask for changes?", a: `Yes, every project includes ${REVISIONS} free revisions` },
  { q: "Do you work with clients outside Pakistan?", a: "Yes, we work with creators and businesses from anywhere in the world, fully online" },
  { q: "How do we talk?", a: "WhatsApp or email, whichever you like. You get fast replies and updates at every step" },
];

function Faq() {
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
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex -rotate-6 scale-125 flex-col justify-center gap-4 opacity-80 sm:gap-6">
            <Marquee items={rowA} />
            <Marquee items={rowB} reverse />
            <Marquee items={rowA.slice(3).concat(rowA.slice(0, 3))} />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,9,13,0.72)_0%,rgba(8,9,13,0.6)_45%,rgba(8,9,13,0.9)_80%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />

          <div className="relative z-10 mx-auto w-full max-w-5xl px-5 text-center sm:px-8">
            <p className="mx-auto inline-flex animate-hero-fade-up items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 sm:text-sm">
              <ShieldCheck className="h-4 w-4" />
              Free sample first · Pay only after delivery
            </p>
            <h1
              style={{ animationDelay: "0.08s" }}
              className="mt-7 animate-hero-fade-up font-display text-[clamp(2.6rem,8vw,5.8rem)] font-bold leading-[0.98] tracking-tight"
            >
              Videos that get <span className="text-gradient-blue">watched.</span>
              <br />
              Websites that <span className="text-gradient-blue">sell.</span>
            </h1>
            <p style={{ animationDelay: "0.16s" }} className="mx-auto mt-6 max-w-2xl animate-hero-fade-up text-base leading-relaxed text-white/75 sm:text-xl">
              DevelopNearly edits videos, builds websites and sets up AI assistants for creators and businesses that want to grow online
            </p>
            <div style={{ animationDelay: "0.24s" }} className="mt-9 flex animate-hero-fade-up flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={waLink(START_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#2563eb] px-8 text-base font-semibold text-white shadow-[0_16px_50px_rgba(37,99,235,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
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
            <ul style={{ animationDelay: "0.32s" }} className="mt-9 flex animate-hero-fade-up flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
              {["Video editing", "Websites", "AI assistants"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-bright" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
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
                    <Image src={s.image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${s.color} via-panel/40 to-transparent`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-panel to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur">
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
                    <span className="absolute right-6 top-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563eb] text-white shadow-[0_10px_30px_rgba(37,99,235,0.45)]">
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

        {/* CTA */}
        <section aria-label="Start your project" className="px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-bright/30 bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#0b1b4d] px-6 py-14 text-center sm:px-12 sm:py-16">
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
              <h2 className="relative font-display text-3xl font-bold leading-tight sm:text-5xl">Let us show you, not just tell you</h2>
              <p className="relative mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
                Send us your project and get a free sample. If you love it, we finish the rest
              </p>
              <a
                href={waLink(START_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="relative mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-white px-8 text-base font-bold text-[#1d4ed8] shadow-xl transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Get my free sample
              </a>
            </div>
          </Reveal>
        </section>

        <Faq />
        <Contact choice={choice} />
      </main>
      <Footer year={year} />
      <WhatsAppFloat />
    </div>
  );
}
