"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CalendarCheck,
  Clapperboard,
  Globe,
  HelpCircle,
  Camera,
  LayoutTemplate,
  MessagesSquare,
  Mic,
  MessageCircleQuestion,
  MonitorSmartphone,
  Music2,
  RefreshCw,
  ShoppingBag,
  Smartphone,
  UserRound,
  PenLine,
  Wallet,
  Sparkles,
  Gem,
  Clock,
  MonitorPlay,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ChannelKey, Choice, LengthKey, QualityKey, ServiceKey } from "../data/services";
import { CHANNEL_OPTIONS, CUSTOM, LENGTH_OPTIONS, LONG_FORM_PURPOSES, QUALITY_OPTIONS, SERVICES, TIMING_OPTIONS } from "../data/services";
import DLogo from "./DLogo";
import PayAfterBadge from "./PayAfterBadge";

/**
 * Full-screen welcome questions shown before anything else on the site:
 * video or website, what it is for, how polished, video length (long videos
 * only) and budget — and for chatbots, where it should work and when it
 * should go live, then budget. The site itself is not rendered until all
 * are answered, so the visitor only ever sees the version of the site that
 * matches their answers.
 */

const PURPOSE_ICONS: Record<string, LucideIcon> = {
  answers: MessageCircleQuestion,
  orders: ShoppingBag,
  bookings: CalendarCheck,
  youtube: MonitorPlay,
  shorts: Smartphone,
  reels: Camera,
  tiktok: Music2,
  facebook: Users,
  podcast: Mic,
  business: BriefcaseBusiness,
  other: HelpCircle,
  landing: LayoutTemplate,
  store: ShoppingBag,
  portfolio: UserRound,
  redesign: RefreshCw,
  notsure: HelpCircle,
};

const WEB_PURPOSE_ICONS: Record<string, LucideIcon> = { business: Globe };

function Option({
  icon: Icon,
  label,
  hint,
  onClick,
  autoFocus,
  big = false,
}: {
  icon: LucideIcon;
  label: string;
  hint?: string;
  onClick: () => void;
  autoFocus?: boolean;
  big?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus({ preventScroll: true });
  }, [autoFocus]);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-bright/60 hover:bg-[#2563eb]/15 hover:shadow-[0_16px_40px_rgba(37,99,235,0.25)] focus-visible:border-bright focus-visible:outline-none ${
        big ? "min-h-24 p-5 sm:p-6" : "min-h-16 p-4"
      }`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl bg-[#2563eb]/15 text-bright transition-colors duration-300 group-hover:bg-[#2563eb] group-hover:text-white ${
          big ? "h-14 w-14" : "h-11 w-11"
        }`}
      >
        <Icon className={big ? "h-7 w-7" : "h-5 w-5"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-display font-bold text-white ${big ? "text-xl sm:text-2xl" : "text-base"}`}>{label}</span>
        {hint ? <span className={`mt-0.5 block text-mist ${big ? "text-sm sm:text-base" : "text-xs sm:text-sm"}`}>{hint}</span> : null}
      </span>
      <ArrowRight className="h-5 w-5 shrink-0 text-mist transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
    </button>
  );
}

/** "Write your own" row: a text or number field with a Continue button. */
function CustomField({
  label,
  placeholder,
  type,
  prefix,
  onSubmit,
}: {
  label: string;
  placeholder: string;
  type: "text" | "number";
  prefix?: string;
  onSubmit: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const valid = type === "number" ? Number(value) >= 10 : value.trim().length >= 2;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <div>
        <Option icon={PenLine} label={label} hint="Type it yourself" onClick={() => setOpen(true)} />
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onSubmit(value.trim());
      }}
      className="rounded-2xl border border-bright/50 bg-[#2563eb]/10 p-4 sm:col-span-2"
    >
      <label className="block font-display text-base font-bold text-white" htmlFor="welcome-custom">
        {label}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          {prefix ? (
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-mist">{prefix}</span>
          ) : null}
          <input
            ref={inputRef}
            id="welcome-custom"
            type={type}
            inputMode={type === "number" ? "numeric" : undefined}
            min={type === "number" ? 10 : undefined}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            maxLength={type === "text" ? 60 : undefined}
            className={`min-h-12 w-full rounded-xl border border-white/10 bg-ink py-3 pr-4 text-[15px] text-white placeholder:text-mist/60 focus:border-bright focus:outline-none ${prefix ? "pl-9" : "pl-4"}`}
          />
        </div>
        <button
          type="submit"
          disabled={!valid}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default function Welcome({
  initialService,
  onDone,
}: {
  initialService?: ServiceKey;
  onDone: (choice: Choice) => void;
}) {
  const [service, setService] = useState<ServiceKey | null>(initialService ?? null);
  const [purpose, setPurpose] = useState<string | null>(null);
  const [purposeNote, setPurposeNote] = useState<string | undefined>(undefined);
  const [quality, setQuality] = useState<QualityKey | null>(null);
  const [length, setLength] = useState<LengthKey | null>(null);
  const [channels, setChannels] = useState<ChannelKey | null>(null);
  const [timing, setTiming] = useState<string | null>(null);
  const isChatbot = service === "chatbot";
  const finish = (choice: Choice) =>
    onDone({
      ...choice,
      quality: quality ?? "pro",
      ...(length ? { length } : {}),
      ...(isChatbot ? { channels: channels ?? "website", timing: timing ?? "asap" } : {}),
    });
  const needsLength = service === "video" && (purpose === null || LONG_FORM_PURPOSES.has(purpose));
  // Chatbot branch: service, purpose, where it works, when it goes live, budget (5 steps).
  // Video/website keep their existing steps: service, purpose, quality, length (video only), budget.
  const step =
    service === null
      ? 0
      : purpose === null
        ? 1
        : isChatbot
          ? channels === null
            ? 2
            : timing === null
              ? 3
              : 4
          : quality === null
            ? 2
            : needsLength && length === null
              ? 3
              : 4;
  const firstStep = initialService ? 1 : 0;
  const totalSteps = (isChatbot ? 5 : 4 + (needsLength ? 1 : 0)) - firstStep;
  const stepNumber = step - firstStep + 1 - (step === 4 && !isChatbot && !needsLength ? 1 : 0);

  // Lock page scroll while the questions are open.
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const back = () => {
    if (step === 4) {
      if (isChatbot) setTiming(null);
      else if (needsLength) setLength(null);
      else setQuality(null);
    } else if (step === 3) {
      if (isChatbot) setChannels(null);
      else setQuality(null);
    } else if (step === 2) {
      setPurpose(null);
      setPurposeNote(undefined);
    } else if (step === 1 && !initialService) setService(null);
  };

  const info = service ? SERVICES[service] : null;

  const titles = [
    { title: "What do you need?", sub: "Answer a few quick questions and we will show you the right packages" },
    { title: info?.purposeQuestion ?? "", sub: "Pick the one that fits best" },
    {
      title: service === "chatbot" ? "Where should it work?" : service === "web" ? "What level of design do you want?" : "How polished should your videos be?",
      sub: service === "chatbot" ? "Pick where your customers will talk to it" : "Every level is done with care, this just sets the style",
    },
    {
      title: service === "chatbot" ? "When do you need it live?" : "How long are your videos usually?",
      sub: "A rough idea is enough, it helps us plan the work",
    },
    { title: "What is your budget?", sub: "We will show you the packages that fit it, no surprises" },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      className="fixed inset-0 z-[100] overflow-y-auto bg-ink"
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[50rem] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[26rem] w-[26rem] rounded-full bg-[#1d4ed8]/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto flex min-h-full max-w-2xl flex-col px-4 py-6 sm:px-6 sm:py-10">
        <div className="flex items-center justify-between">
          <DLogo withWordmark />
          <span className="text-xs font-semibold tracking-[0.2em] text-mist">
            STEP {stepNumber} OF {totalSteps}
          </span>
        </div>

        {/* progress */}
        <div className="mt-6 flex gap-2" aria-hidden="true">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-bright to-primary transition-all duration-500"
                style={{ width: i < stepNumber ? "100%" : "0%" }}
              />
            </span>
          ))}
        </div>

        <div className="flex flex-1 flex-col justify-center py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${step}-${service ?? ""}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 ? (
                <div className="mb-6 flex justify-center">
                  <PayAfterBadge />
                </div>
              ) : null}
              <h1 id="welcome-title" className="text-center font-display text-[clamp(2rem,6vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
                {step === 0 ? (
                  <>
                    What do you <span className="text-gradient-blue">need</span>?
                  </>
                ) : (
                  titles[step].title
                )}
              </h1>
              <p className="mx-auto mt-3 max-w-md text-center text-base text-mist sm:text-lg">{titles[step].sub}</p>

              <div className="mt-9">
                {step === 0 && (
                  <div className="grid gap-4">
                    <Option
                      big
                      autoFocus
                      icon={Clapperboard}
                      label="I want my videos edited"
                      hint="YouTube, Shorts, Reels, TikTok, podcasts, ads · free sample edit"
                      onClick={() => setService("video")}
                    />
                    <Option
                      big
                      icon={MonitorSmartphone}
                      label="I want a website"
                      hint="Business site, landing page, online store"
                      onClick={() => setService("web")}
                    />
                    <Option
                      big
                      icon={Bot}
                      label="I want an AI assistant for my business"
                      hint="An advanced assistant for your business that answers customers day and night and takes their orders for you"
                      onClick={() => setService("chatbot")}
                    />
                  </div>
                )}

                {step === 1 && info && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {info.purposes.filter((p) => p.id !== "other").map((p, i) => (
                      <Option
                        key={p.id}
                        autoFocus={i === 0}
                        icon={(service === "web" ? WEB_PURPOSE_ICONS[p.id] : undefined) ?? PURPOSE_ICONS[p.id] ?? HelpCircle}
                        label={p.label}
                        hint={p.hint}
                        onClick={() => setPurpose(p.id)}
                      />
                    ))}
                    <CustomField
                        label="Something else? Write it"
                        placeholder={
                          service === "video"
                            ? "e.g. wedding video, course videos"
                            : service === "chatbot"
                              ? "e.g. restaurant orders, clinic bookings"
                              : "e.g. school website, booking site"
                        }
                        type="text"
                        onSubmit={(v) => {
                          setPurposeNote(v);
                          setPurpose(CUSTOM);
                        }}
                      />
                  </div>
                )}

                {step === 2 && service === "chatbot" && (
                  <div className="grid gap-3">
                    {CHANNEL_OPTIONS.map((c, i) => (
                      <Option
                        key={c.id}
                        autoFocus={i === 0}
                        icon={c.id === "website" ? Globe : c.id === "whatsapp" ? Smartphone : MessagesSquare}
                        label={c.label}
                        hint={c.hint}
                        onClick={() => setChannels(c.id)}
                      />
                    ))}
                  </div>
                )}

                {step === 2 && service && service !== "chatbot" && (
                  <div className="grid gap-3">
                    {QUALITY_OPTIONS[service].map((q, i) => (
                      <Option
                        key={q.id}
                        autoFocus={i === 0}
                        icon={q.id === "standard" ? Sparkles : q.id === "pro" ? BriefcaseBusiness : Gem}
                        label={q.label}
                        hint={q.hint}
                        onClick={() => setQuality(q.id)}
                      />
                    ))}
                  </div>
                )}

                {step === 3 && service === "chatbot" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {TIMING_OPTIONS.map((t, i) => (
                      <Option key={t.id} autoFocus={i === 0} icon={Clock} label={t.label} onClick={() => setTiming(t.id)} />
                    ))}
                  </div>
                )}

                {step === 3 && service !== "chatbot" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {LENGTH_OPTIONS.map((l, i) => (
                      <Option key={l.id} autoFocus={i === 0} icon={Clock} label={l.label} onClick={() => setLength(l.id)} />
                    ))}
                  </div>
                )}

                {step === 4 && info && service && purpose && (
                  <div className="grid gap-3">
                    {info.budgetOptions.map((b, i) => (
                      <Option
                        key={b.label}
                        autoFocus={i === 0}
                        icon={Wallet}
                        label={b.label}
                        onClick={() =>
                          finish({ service, purpose, purposeNote, budgetLabel: b.label, budgetValue: b.target })
                        }
                      />
                    ))}
                    <CustomField
                      label="Enter your own budget (USD)"
                      placeholder="e.g. 400"
                      type="number"
                      prefix="$"
                      onSubmit={(v) => {
                        const n = Math.round(Number(v));
                        finish({ service, purpose, purposeNote, budgetLabel: `$${n.toLocaleString("en-US")}`, budgetValue: n });
                      }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex min-h-11 items-center justify-between">
          {step > firstStep ? (
            <button
              type="button"
              onClick={back}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-mist transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          ) : (
            <span />
          )}
          <a
            href="https://wa.me/923131134962?text=Hi%20DevelopNearly!%20I%20want%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mist underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Prefer to talk? WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
