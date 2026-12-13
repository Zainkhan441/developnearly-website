"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "./WhatsAppIcon";
import type { Choice } from "../data/services";
import { introMessage, waLink } from "../data/whatsapp";


/**
 * Floating WhatsApp button - always visible, opens a chat with DevelopNearly.
 * It must never cover a tappable control, so:
 * - on small screens it sits bottom-LEFT (FAQ expand buttons, portfolio
 *   arrows and the contact form's right corner all live on the right);
 * - it hides entirely (animated slide-down, no layout shift) while the
 *   contact or FAQ section is in view, since those sections already offer
 *   their own contact controls;
 * - on desktop it keeps its bottom-right spot, also hidden over contact/FAQ.
 */
export default function WhatsAppFloat({ choice }: { choice?: Choice }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sections = ["contact", "faq"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => setHidden(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.05 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={waLink(introMessage(choice))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DevelopNearly on WhatsApp"
      title="Chat on WhatsApp"
      className={`fixed bottom-4 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-[#fff] shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-5 sm:left-auto sm:right-5 sm:h-14 sm:w-14 ${
        hidden ? "pointer-events-none translate-y-20 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  );
}
