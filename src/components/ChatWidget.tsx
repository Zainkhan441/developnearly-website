"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import DLogo from "./DLogo";

type Msg = { role: "user" | "assistant"; content: string };

const LINK_RE = /(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g;

function linkLabel(url: string): string {
  if (url.includes("wa.me")) return "Chat on WhatsApp";
  if (url.includes("#work")) return "See our work";
  if (url.includes("drive.google.com") || url.includes("youtu")) return "Watch video";
  if (url.includes(".vercel.app") || url.includes(".store")) return "View website";
  if (url.includes("@") && !url.startsWith("http")) return url;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Plain text with URLs and emails turned into short, clickable links. */
function RichText({ text }: { text: string }) {
  const parts = text.split(LINK_RE);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part;
        const clean = part.replace(/[.,;:!?]+$/, "");
        const tail = part.slice(clean.length);
        const isEmail = clean.includes("@") && !clean.startsWith("http");
        const href = isEmail ? `mailto:${clean}` : clean;
        const wa = clean.includes("wa.me");
        return (
          <span key={i}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={
                wa
                  ? "mx-0.5 inline-block rounded-full bg-[#25d366] px-3 py-1 text-xs font-semibold text-white no-underline hover:brightness-110"
                  : "font-medium text-bright underline underline-offset-2 hover:text-white"
              }
            >
              {linkLabel(clean)}
            </a>
            {tail}
          </span>
        );
      })}
    </>
  );
}

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi! I'm the DevelopNearly assistant. Ask me about our video editing, websites, prices or the free sample.",
};

const SUGGESTIONS = ["What do you offer?", "How much does it cost?", "How do I get a free sample?"];

/**
 * Floating chat assistant. Sits bottom-right; on desktop it is raised above
 * the WhatsApp button, which keeps the bottom-right corner there (on phones
 * the WhatsApp button lives bottom-left).
 */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("dn-open-chat", show);
    return () => window.removeEventListener("dn-open-chat", show);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    // Wake the backend so the first answer is quick.
    fetch("/api/chat").catch(() => {});
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    const fail = "Sorry, I can't answer right now. Please message us on WhatsApp at +92 313 1134962.";
    // A short, human-feeling pause before the reply appears.
    const minDelay = new Promise((r) => setTimeout(r, 2000));
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => m !== GREETING) }),
      });
      if (!res.ok || !res.body) throw new Error("bad response");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let text = "";
      let started = false;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        if (!text.trim()) continue;
        if (!started) {
          await minDelay;
          started = true;
          setBusy(false);
          setMessages((m) => [...m, { role: "assistant", content: text }]);
        } else {
          const current = text;
          setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: current }]);
        }
      }
      if (!started) {
        await minDelay;
        setMessages((m) => [...m, { role: "assistant", content: fail }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: fail }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="DevelopNearly assistant"
          className="fixed bottom-20 right-4 z-[60] flex h-[min(520px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_20px_60px_rgba(0,0,0,0.55)] sm:bottom-[10.5rem] sm:right-5"
        >
          <div className="flex items-center gap-3 border-b border-line bg-panel-2 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15">
              <DLogo className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-display text-sm font-semibold text-white">DevelopNearly Assistant</p>
              <p className="text-xs text-mist">Usually replies instantly</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-mist transition hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === "user" ? "rounded-br-md bg-primary text-white" : "rounded-bl-md bg-white/[0.06] text-white/90"
                  }`}
                >
                  {m.role === "assistant" ? <RichText text={m.content} /> : m.content}
                </p>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <p className="flex gap-1 rounded-2xl rounded-bl-md bg-white/[0.06] px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-mist" />
                </p>
              </div>
            )}
            {messages.length === 1 && !busy && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-primary/40 px-3 py-1.5 text-xs text-bright transition hover:bg-primary/10"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line px-3 py-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={800}
              placeholder="Ask about our services…"
              aria-label="Your message"
              className="flex-1 rounded-xl border border-line bg-ink px-3.5 py-2.5 text-sm text-white placeholder:text-mist focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-bright disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Ask the DevelopNearly assistant"}
        title="Ask us anything"
        className="fixed bottom-4 right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-[0_8px_30px_rgba(59,130,246,0.45)] transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-24 sm:right-5 sm:h-14 sm:w-14"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />}
      </button>
    </>
  );
}
