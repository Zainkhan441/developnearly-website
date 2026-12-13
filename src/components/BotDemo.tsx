"use client";

import { Clock, MessageCircle, Moon, TrendingUp, Users } from "lucide-react";
import Reveal from "./Reveal";

const STATS = [
  { icon: Moon, value: "24/7", label: "Answers at night, on weekends and on holidays" },
  { icon: Clock, value: "< 3 sec", label: "Reply time, no visitor waits for an answer" },
  { icon: Users, value: "Every chat", label: "Can end with a name, a number or a booking" },
  { icon: TrendingUp, value: "Less work", label: "Your team stops answering the same questions" },
];

/** Chatbot page: a live demo (our own assistant) instead of a portfolio. */
export default function BotDemo() {
  const openChat = () => window.dispatchEvent(new Event("dn-open-chat"));
  return (
    <section id="work" aria-label="Live demo" className="scroll-mt-24 border-y border-white/5 bg-panel/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 flex items-center justify-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-bright">
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
              LIVE DEMO
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Talk to one <span className="text-gradient-blue">right now</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
              The assistant on this website is one of ours. Ask it about our prices, services or anything else, and see how it answers.
              Yours will know your business the same way.
            </p>
            <button
              type="button"
              onClick={openChat}
              className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:shadow-[0_12px_40px_rgba(37,99,235,0.5)]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat with our AI assistant
            </button>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-ink p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563eb]/15 text-bright">
                  <s.icon className="h-5 w-5" />
                </span>
                <p className="mt-5 font-display text-3xl font-bold text-white">{s.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
