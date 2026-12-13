import { Bot, CalendarCheck, Sparkles } from "lucide-react";

/**
 * A sample conversation in a phone-sized chat window, used to show what an
 * AI chatbot on a client's website looks like. Pure markup, no JavaScript.
 */
const LINES: Array<{ from: "user" | "bot"; text: string }> = [
  { from: "user", text: "Hi, do you do teeth whitening? How much is it?" },
  { from: "bot", text: "Yes! In-office whitening takes about an hour. Would you like to book a free consultation first?" },
  { from: "user", text: "Yes, Saturday morning if possible" },
  { from: "bot", text: "Saturday 10:30 AM is open. Can I have your name and phone number to confirm it?" },
];

export default function ChatVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md" role="img" aria-label="Example chat between a website visitor and an AI assistant that books an appointment">
      <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-primary/30 blur-[90px]" />
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
        <div className="flex items-center gap-3 border-b border-white/5 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-5 py-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">
            <Bot className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="font-display text-[15px] font-bold text-white">Bright Smile Dental</p>
            <p className="flex items-center gap-1.5 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> AI assistant · replies instantly
            </p>
          </div>
        </div>
        <div className="space-y-3 p-5">
          {LINES.map((l, i) => (
            <div key={i} className={`flex ${l.from === "user" ? "justify-end" : "justify-start"}`}>
              <p
                className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                  l.from === "user" ? "rounded-br-md bg-[#2563eb] text-white" : "rounded-bl-md border border-white/10 bg-ink text-white/90"
                }`}
              >
                {l.text}
              </p>
            </div>
          ))}
          <div className="flex items-center gap-2 pt-1 text-[12px] text-emerald-300">
            <CalendarCheck className="h-4 w-4" /> New lead sent to the clinic: name, phone, Saturday 10:30 AM
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-white/5 bg-ink/60 px-4 py-3">
          <span className="flex-1 rounded-full bg-white/5 px-4 py-2 text-xs text-mist">Type your question…</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
