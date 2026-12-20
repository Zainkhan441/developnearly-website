"use client";

import { BarChart3, CalendarCheck, Check, LayoutDashboard, MapPin, Megaphone, Package, QrCode, Smartphone, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Footer from "./Footer";
import Nav from "./Nav";
import Reveal from "./Reveal";
import ServiceSwitcher from "./ServiceSwitcher";
import WhatsAppFloat from "./WhatsAppFloat";
import WhatsAppIcon from "./WhatsAppIcon";
import { CtaBand, Faq, PromisesAndProcess } from "./Landing";
import { ServiceCrossLinks } from "./SeoSections";
import { waLink } from "../data/whatsapp";

export type ExtraItem = { icon: LucideIcon; title: string; text: string };

export type ExtraServiceContent = {
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  points: string[];
  items: ExtraItem[];
  waText: string;
  cta: string;
  accent: string;
};

export const EXTRA_CONTENT: Record<"marketing" | "software", ExtraServiceContent> = {
  marketing: {
    path: "/marketing",
    eyebrow: "MARKETING",
    h1: "Marketing that brings customers to your business",
    intro: "We make your posts, run your ads and put your business on Google Maps, so new customers find you every week",
    points: [
      "Weekly posts and Reels designed for your page",
      "Facebook and Instagram ads set up and managed",
      "Google Business Profile so you show on Google Maps",
      "You choose the budget, the ad money goes straight to Facebook",
    ],
    items: [
      { icon: Sparkles, title: "Social media posts", text: "Offer posts, sale designs and short Reels, ready every week" },
      { icon: Megaphone, title: "Facebook and Instagram ads", text: "Ads made, targeted to your city and checked so your money is not wasted" },
      { icon: MapPin, title: "Google Business Profile", text: "Your shop on Google Maps with address, timings, photos and phone number" },
      { icon: BarChart3, title: "Simple monthly report", text: "How many people saw your ads and how many messaged you" },
    ],
    waText: "Hi DevelopNearly! I want help with marketing for my business (posts, ads or Google Maps).",
    cta: "Talk about marketing",
    accent: "#e11d48",
  },
  software: {
    path: "/software",
    eyebrow: "BUSINESS SOFTWARE",
    h1: "Software made for the way your business works",
    intro: "Menus, bookings, stock and accounts, all in simple systems you open on your phone, so the daily work gets easier",
    points: [
      "Made for your business, not a ready template",
      "Works on phone and computer, no install needed",
      "Free demo first, pay only after delivery",
      "We teach you and your staff how to use it",
    ],
    items: [
      { icon: QrCode, title: "QR menu", text: "Customers scan the QR on the table and see your full menu with prices" },
      { icon: CalendarCheck, title: "Booking system", text: "Customers pick a time online and you see every booking in one place" },
      { icon: Package, title: "Stock and accounts", text: "Sales, stock and profit that calculate themselves from a simple form" },
      { icon: LayoutDashboard, title: "Admin panel and dashboard", text: "See orders, customers and sales of your business at a glance" },
      { icon: Smartphone, title: "Phone app version", text: "Your website installs on the phone like an app, with its own icon" },
    ],
    waText: "Hi DevelopNearly! I need software for my business (menu, booking, stock or dashboard).",
    cta: "Tell us what you need",
    accent: "#d97706",
  },
};

/** A simple service page (Marketing, Business Software): one service only. */
export default function ExtraServicePage({ year, kind }: { year: number; kind: "marketing" | "software" }) {
  const c = EXTRA_CONTENT[kind];
  return (
    <div className="min-h-full bg-ink font-sans text-white">
      <Nav only />
      <main id="main-content" className="pt-20 sm:pt-24">
        <section aria-label={c.eyebrow} className="border-t border-white/5">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.22em]" style={{ color: c.accent }}>{c.eyebrow}</p>
              <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{c.h1}</h1>
              <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{c.intro}</p>
              <ul className="mt-6 space-y-3">
                {c.points.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px] text-white/90">
                    <Check className="mt-0.5 h-5 w-5 shrink-0" style={{ color: c.accent }} strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(c.waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full px-7 text-sm font-semibold text-[#fff] transition-opacity hover:opacity-90"
                style={{ backgroundColor: c.accent }}
              >
                <WhatsAppIcon className="h-5 w-5" />
                {c.cta}
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                {c.items.map((it) => (
                  <div key={it.title} className="rounded-2xl border border-white/10 bg-panel p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl text-[#fff]" style={{ backgroundColor: c.accent }}>
                      <it.icon className="h-5 w-5" />
                    </span>
                    <span className="mt-4 block font-display text-lg font-bold">{it.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist">{it.text}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        <PromisesAndProcess />
        <CtaBand />
        <Faq />
        <ServiceCrossLinks />
      </main>
      <Footer year={year} />
      <WhatsAppFloat />
      <ServiceSwitcher current={c.path} />
    </div>
  );
}
