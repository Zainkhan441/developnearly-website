"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CHOICES, Marquee, rowA, rowB } from "./Landing";
import DLogo from "./DLogo";

/**
 * First screen of the site (Zain, 14 Dec 2026): a popup that asks which
 * service the visitor wants. Each choice opens a page with ONLY that
 * service, so nobody is confused by everything at once.
 */
export default function Welcome() {
  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink px-4 py-10 font-sans text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex -rotate-6 scale-125 flex-col justify-center gap-4 opacity-60 sm:gap-6">
        <Marquee items={rowA} />
        <Marquee items={rowB} reverse />
        <Marquee items={rowA.slice(3).concat(rowA.slice(0, 3))} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0b1220]/35 backdrop-blur-[6px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#60a5fa]/35 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#a78bfa]/35 blur-[120px]" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className="relative z-10 w-full max-w-3xl animate-hero-fade-up rounded-[2rem] border border-white/60 bg-ink/95 p-5 text-center shadow-[0_40px_120px_rgba(15,23,42,0.35)] sm:p-9"
      >
        <div className="flex justify-center"><DLogo withWordmark /></div>
        <div><p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600 sm:text-sm">
          <ShieldCheck className="h-4 w-4" />
          Free sample first, pay only after delivery
        </p></div>
        <h1 id="welcome-title" className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          What do you <span className="text-gradient-blue">need</span>?
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-mist sm:text-base">Choose one and we will show you everything about it</p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
          {CHOICES.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              className="group relative flex min-h-36 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(37,99,235,0.3)] focus-visible:outline-2 sm:min-h-44 sm:p-5"
            >
              {c.image ? (
                <Image src={c.image} alt="" fill sizes="(max-width: 640px) 50vw, 360px" className="object-cover opacity-40 transition-all duration-500 group-hover:scale-110 group-hover:opacity-60" />
              ) : null}
              <span className={`absolute inset-0 bg-gradient-to-br ${c.tone} opacity-75 mix-blend-multiply transition-opacity group-hover:opacity-55`} />
              <span className={`absolute inset-0 bg-gradient-to-t ${c.tone} opacity-45`} />
              <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff]/20 backdrop-blur transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 sm:h-12 sm:w-12">
                <c.icon className="h-5 w-5 text-[#fff] sm:h-6 sm:w-6" />
              </span>
              <span className="relative pr-10 font-display text-lg font-bold leading-tight text-[#fff] sm:text-2xl">{c.title}</span>
              <span className="relative mt-1 text-xs text-[#fff]/85 sm:text-sm">{c.text}</span>
              <ArrowRight className="relative mt-2 h-4 w-4 text-[#fff] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
