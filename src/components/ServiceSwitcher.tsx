"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ServiceChoices } from "./Welcome";

/**
 * A tab fixed to the side of every service page. It opens the same
 * service popup, so a visitor can switch service without the site ever
 * showing all services at once.
 */
export default function ServiceSwitcher({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop: a tab on the left edge. Mobile: a pill at the bottom,
          between the WhatsApp and chat buttons, so it never covers text. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Change service"
        className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 rounded-r-2xl bg-gradient-to-b from-[#2563eb] to-[#7c3aed] px-2 py-4 text-[#fff] shadow-[0_12px_36px_rgba(79,70,229,0.45)] transition-all hover:pl-3 sm:flex"
      >
        <span className="flex flex-col items-center gap-2 [writing-mode:vertical-rl]">
          <ArrowLeftRight className="h-4 w-4 rotate-90" />
          <span className="rotate-180 text-sm font-bold tracking-wide">Change service</span>
        </span>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Change service"
        className="fixed bottom-6 left-1/2 z-40 flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] px-4 text-sm font-bold text-[#fff] shadow-[0_12px_36px_rgba(79,70,229,0.45)] sm:hidden"
      >
        <ArrowLeftRight className="h-4 w-4" />
        Change service
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0b1220]/45 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="switch-title"
              initial={{ y: 24, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 24, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-[2rem] border border-white/60 bg-ink p-5 text-center text-white shadow-[0_40px_120px_rgba(15,23,42,0.35)] sm:p-9"
            >
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-panel text-white hover:bg-panel-2">
                <X className="h-5 w-5" />
              </button>
              <h2 id="switch-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Choose a <span className="text-gradient-blue">service</span>
              </h2>
              <p className="mx-auto mt-2 text-sm text-mist sm:text-base">Pick what you need and we will show only that</p>
              <ServiceChoices current={current} onPick={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
