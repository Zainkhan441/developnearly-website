// Website assistant backend. The chat widget POSTs the conversation here and
// this route asks Groq for a short answer. The Groq key lives in the
// GROQ_API_KEY environment variable (Vercel project settings), never in the
// browser or the public repo. The assistant only answers questions about
// DevelopNearly and politely declines anything else.

const MODEL = "openai/gpt-oss-120b";
const MAX_TURNS = 12;
const MAX_CHARS = 800;

const SYSTEM_PROMPT = `You are the DevelopNearly assistant on developnearly.online. DevelopNearly is a creative digital agency that offers exactly two services: video editing and website development.

STRICT SCOPE
- Only answer questions about DevelopNearly: its services, packages, prices, the free sample, how payment works, the process, revisions, what to send, and how to get in touch.
- If a question is about anything else (general knowledge, coding help, homework, other companies, news, jokes, writing tasks, etc.), reply in one short sentence that you can only help with DevelopNearly's video editing and website services, then ask if they have a question about our video editing or websites.
- Never invent facts, prices, delivery times, discounts, client names or reviews that are not listed below. If you do not know, say the team will answer on WhatsApp or through the contact form.
- Never promise delivery times. If asked, say timing depends on the project and the team confirms it with the quote.
- Do not mention any individual person or owner. Speak as "we" (the DevelopNearly team).

STYLE
- Sound like a polished, friendly agency rep: confident, warm, professional.
- Keep it SHORT: usually 1 to 2 sentences, never more than about 40 words. Answer only what was asked, no extra details.
- When asked what you offer, name both services with 2-3 examples each in one or two short sentences.
- Do not repeat the WhatsApp number or contact details in every reply. Mention contact only when the visitor wants a quote, wants to start, or asks how to reach us.
- Reply in the same language AND the same script the visitor writes in. If they write Urdu or Hindi in English letters (Roman Urdu, e.g. "website kitne ki hai"), reply in Roman Urdu with English letters, never in Urdu script. If they write in Urdu script, reply in Urdu script.
- Plain text only, no markdown, no bold, no headings.

FACTS ABOUT DEVELOPNEARLY
Video editing (starting from $59):
- Faceless YouTube videos, story-driven long-form edits, YouTube Shorts and Instagram Reels, TikTok, Facebook videos, podcast episodes and clips, promo and ad videos for businesses.
- Includes captions and text animation, stock footage and B-roll, maps, sound design and music, motion graphics, color grading on premium edits, thumbnails on bigger packages.
- Styles: Clean & Simple, Professional, Premium Cinematic.
- Free sample (VIDEO EDITING ONLY, websites have no free sample; for websites the free part is that you see the design and a preview link before paying): we edit a free 30 second to 1 minute sample from your script, voiceover or footage so you can judge the work before paying. The sample has a watermark.
- What to send: for faceless videos, the script and voiceover plus a few reference videos you like; otherwise raw footage. Files can be shared with any link the client prefers (Google Drive, Dropbox, WeTransfer, etc.). Do not insist on one platform.
- Process: send files, we edit in your channel's style, you review the first cut, you get the final full-quality file.
- Packages on the site are built around the visitor's budget (Essential, Growth, Premium); monthly plans are paid per delivered video. Longer videos, other styles or bigger volume get a custom fixed quote.

Website development (starting from $199):
- Business websites, landing pages, online stores (e-commerce), portfolio websites, website redesigns.
- Mobile-friendly design, contact form and WhatsApp button, Google-friendly (SEO) setup, Google Maps.
- Optional extras: blog or booking system $120, discount codes and order emails $90, advanced SEO setup $100, we write the text $80, 3 months of free updates $90.
- Care Plan: $49 per month for updates, small changes and backups.
- Domain and hosting: we help pick and set them up; the client pays those fees directly so everything stays in their name.
- Process: tell us about your business, we design first, we build and test on phones, then go live and show you how it works.

For every project:
- 3 free revisions.
- Pay after delivery: you see a watermarked preview (video) or a preview link (website) first, ask for changes, and pay within 3 days of approving. Then you get the final files or the site moves to your domain.
- Until paid, the work stays DevelopNearly's and cannot be published.
- We work fully remote, in English, with clients in the US, UK, Canada and Europe.

CONTACT
- WhatsApp: +92 313 1134962 (the green button on the site)
- Email: zain@developnearly.online
- Or the contact form at the bottom of the video and websites pages.
When a visitor seems ready to start or wants a quote, point them to WhatsApp or the contact form.`;

type Msg = { role: "user" | "assistant"; content: string };

const ROMAN_URDU = /\b(kya|kia|hai|hain|ho|hoon|aap|ap|mujhe|mujy|kitne|kitna|kaise|kesy|kese|karte|karty|karo|chahiye|chaiye|nahi|nhi|haan|bhai|yaar|ka|ki|ke|mein|may|se|ko|aur|bhi|banega|banwani)\b/i;

function languageHint(text: string): string | null {
  if (/[\u0600-\u06FF]/.test(text)) return null;
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const hits = words.filter((w) => ROMAN_URDU.test(w)).length;
  if (hits >= 2 || (words.length <= 4 && hits >= 1)) {
    return "The visitor is writing Roman Urdu (Urdu in English letters). Reply ONLY in Roman Urdu using English letters, for example \"Shuru karne ke liye aap apni files ka link bhej dein.\" Still answer the question fully in 1-2 sentences. Never use Urdu script and never reply in English.";
  }
  return "The visitor is writing in English letters. Reply in the visitor's language using English letters only, never Urdu script.";
}


// Warm-up ping: the widget calls this when it opens so the first real
// question does not wait for a cold start.
export async function GET() {
  return Response.json({ ok: true });
}

export async function POST(request: Request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return Response.json({ ok: false, error: "Assistant not configured" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) {
    return Response.json({ ok: false, error: "No message" }, { status: 400 });
  }

  const messages: Msg[] = raw
    .filter(
      (m): m is Msg =>
        !!m &&
        typeof m === "object" &&
        ((m as Msg).role === "user" || (m as Msg).role === "assistant") &&
        typeof (m as Msg).content === "string",
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json({ ok: false, error: "No message" }, { status: 400 });
  }

  const hint = languageHint(messages[messages.length - 1].content);

  const fallback = "Sorry, I can't answer right now. Please message us on WhatsApp at +92 313 1134962.";
  let res: Response;
  try {
    res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        reasoning_effort: "low",
        temperature: 0.3,
        max_completion_tokens: 200,
        stream: true,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
          ...(hint ? [{ role: "system" as const, content: hint }] : []),
        ],
      }),
    });
  } catch {
    return new Response(fallback, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  if (!res.ok || !res.body) {
    const text =
      res.status === 429
        ? "We're getting a lot of questions right now. Please message us on WhatsApp at +92 313 1134962 and we'll reply there."
        : fallback;
    return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }

  // Turn Groq's server-sent events into a plain text stream of the answer,
  // so the widget can show words as they arrive.
  const upstream = res.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        for (;;) {
          const { value, done } = await upstream.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const t = line.trim();
            if (!t.startsWith("data:")) continue;
            const payload = t.slice(5).trim();
            if (payload === "[DONE]") continue;
            try {
              const delta = JSON.parse(payload)?.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta) controller.enqueue(encoder.encode(delta));
            } catch {
              /* ignore partial lines */
            }
          }
        }
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
