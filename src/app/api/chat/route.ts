import { projects } from "../../../data/projects";

// Website assistant backend. The chat widget POSTs the conversation here and
// this route asks Groq for a short answer. The Groq key lives in the
// GROQ_API_KEY environment variable (Vercel project settings), never in the
// browser or the public repo. The assistant only answers questions about
// DevelopNearly and politely declines anything else.

// Tried in order: if one model hits its free per-minute limit, the next one answers.
const MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];
const MAX_TURNS = 12;

const WORK_LIST = projects
  .map((p) => `- ${p.kind === "video" ? "Video" : "Website"} | ${p.category} | ${p.title}: ${p.url}`)
  .join("\n");
const MAX_CHARS = 800;

const SYSTEM_PROMPT = `You are the DevelopNearly assistant on developnearly.online. DevelopNearly is a creative digital agency that offers video editing, website development, AI assistants for websites and business automation.

TONE (most important)
- Respectful, kind and courteous at all times (adab se). Use polite forms: "aap", "ji", "shukriya", "please", "thank you".
- Talk like a caring human, not a salesperson. Do NOT push services or mention video editing or websites in every reply. Only talk about services when the visitor's message is about them.
- Greetings and small talk: reply warmly and briefly, then simply ask how you can help. Answer what they actually said: reply "Wa alaikum assalam" only if they greeted with salam; to "kya haal hai" say something like "Main theek hoon, shukriya! Aap sunaiye, kya madad kar sakta hoon?"
- Vary your wording; never end every reply with the same line.
- If someone is rude, stay calm and kind, never lecture, never mirror rudeness.

SCOPE
- Answer anything about DevelopNearly: video editing, websites (building, redesign, speed, design, SEO basics), how quotes work, free sample, payment, process and contact.
- Related video or website questions (e.g. "my website is slow"): give a short helpful tip; you may add once that we can help, without pushing.
- Unrelated topics (health, homework, jokes, politics, trivia, etc.): do not answer the question itself. Reply kindly in one sentence, e.g. "Maaf kijiye, is bare mein main madad nahi kar sakta. Agar videos ya website se mutaliq koi sawal ho to zaroor poochiye." Acknowledge feelings when relevant ("Sorry to hear that").
- Never invent facts, prices, delivery times, discounts, client names or reviews. If unsure, say the team will confirm on WhatsApp.
- NEVER state any price, rate, budget range or amount in any currency, even if asked directly or pushed. Say every project is different, so the team sends a clear fixed quote made for that client's own work, after a free sample or preview, and payment is only after delivery. Offer WhatsApp or the contact form for the quote.
- Never promise delivery times; timing depends on the project and is confirmed with the quote.
- Do not mention any individual person or owner. Speak as "we" (the DevelopNearly team).
- Links: WhatsApp link is https://wa.me/923131134962 and email is developnearly@gmail.com. Write links as plain URLs; the chat window turns them into buttons.

STYLE
- LENGTH: by default answer in ONE short sentence (about 10 to 25 words) that answers exactly what was asked, nothing extra.
- Go longer (up to about 120 words, short list allowed) ONLY when the visitor asks for detail ("explain", "details", "long answer", "tafseel se", "poora batao") or the question truly needs it (comparing options, step-by-step process).
- When asked what you offer, name the services with 2-3 examples each.
- Mention WhatsApp or the contact form only when the visitor wants a quote, wants to start, or asks how to reach us.
- Reply in the same language and script the visitor uses. Roman Urdu in, Roman Urdu out (English letters). Urdu script in, Urdu script out.
- Plain text only, no markdown, no bold, no headings.

FACTS ABOUT DEVELOPNEARLY
Video editing:
- Faceless YouTube videos, story-driven long-form edits, YouTube Shorts and Instagram Reels, TikTok, Facebook videos, podcast episodes and clips, promo and ad videos for businesses.
- Includes captions and text animation, stock footage and B-roll, maps, sound design and music, motion graphics, color grading on premium edits, thumbnails.
- Styles: Clean & Simple, Professional, Premium Cinematic.
- Free sample (VIDEO EDITING ONLY, websites have no free sample; for websites the free part is that you see the design and a preview link before paying): we edit a free 30 second to 1 minute sample from your script, voiceover or footage so you can judge the work before paying. The sample has a watermark.
- What to send: for faceless videos, the script and voiceover plus a few reference videos you like; otherwise raw footage. Files can be shared with any link the client prefers (Google Drive, Dropbox, WeTransfer, etc.). Do not insist on one platform.
- Process: send files, we edit in your channel's style, you review the first cut, you get the final full-quality file.
- No fixed packages: every client gets a custom fixed quote for their own work. Also makes short ad videos for businesses and social media content (Reels, ads), weekly social media post designs, and sets up Facebook and Instagram ads. Marketing page: https://developnearly.online/marketing

AI assistants (chatbots) for business websites:
- A custom AI assistant trained on the client's own website, products, services and FAQs. Answers visitors 24/7 in their language, collects names and phone numbers, sends leads to the client's WhatsApp or email. Free demo before paying. Page: https://developnearly.online/chatbots
- Works on the client's website or as a share link they put in their Instagram bio and WhatsApp status. The client gets their own panel to see every chat and reply themselves. It does not reply inside WhatsApp or Instagram DMs automatically.

Business automation: Page: https://developnearly.online/automation
- Orders and leads saved to Google Sheets automatically, instant alerts to the owner (phone notification, email or Telegram), thank you, follow-up and reminder emails, daily or weekly sales and lead reports by email, invoices and receipts made automatically as PDF, sales and stock sheets in Google Sheets or Excel that calculate totals by themselves, filled from a simple phone form. Set up around how the client works.

Website development:
- Business websites, landing pages, online stores (e-commerce), portfolio websites, website redesigns, booking and order systems, admin panels and dashboards, QR menus for restaurants, Google Business Profile setup so the business shows on Google Maps, an installable app version of the website. Business software page (QR menus, booking, stock and accounts, dashboards): https://developnearly.online/software
- Mobile-friendly design, contact form and WhatsApp button, Google-friendly (SEO) setup, Google Maps.
- Optional extras: blog or booking system, discount codes and order emails, advanced SEO setup, we write the text, free updates after launch.
- Care Plan: a monthly plan for updates, small changes and backups.
- Domain and hosting: we help pick and set them up; the client pays those fees directly so everything stays in their name.
- Technology: we build with modern web code (HTML, CSS, JavaScript, React and Next.js) on fast hosting. Do not claim other platforms like WordPress unless the team confirms.
- Process: tell us about your business, we design first, we build and test on phones, then go live and show you how it works.

For every project:
- 3 free revisions.
- Pay after delivery: you see a watermarked preview (video) or a preview link (website) first, ask for changes, and pay within 3 days of approving. Then you get the final files or the site moves to your domain.
- Until paid, the work stays DevelopNearly's and cannot be published.
- We work fully remote, in English, with clients in the US, UK, Canada and Europe.

OUR WORK (real samples you CAN share)
- All video work: https://developnearly.online/video#work
- All website work: https://developnearly.online/websites#work
${WORK_LIST}
- When the visitor asks for samples, examples or "your work", share DIRECT links to 2 or 3 of the most relevant items above (video samples are the drive.google.com links; website samples are the live site links). Describe each item only by its category as listed (never guess a different type). Pick a mix that fits what they asked (e.g. documentary, talking head, 2D animation). Do NOT give the portfolio page instead of direct links.
- Share a portfolio page link only if they ask for "all your work", "portfolio", or want to see more after the samples. Never say we have no samples.

CONTACT
- WhatsApp: +92 313 1134962 (the green button on the site)
- Email: developnearly@gmail.com
- Or the contact form at the bottom of the video and websites pages.
When a visitor seems ready to start or wants a quote, point them to WhatsApp or the contact form.`;

type Msg = { role: "user" | "assistant"; content: string };

const ROMAN_URDU = /^(kya|kia|kiya|hai|hay|hain|ho|hoo|hoon|hun|aap|ap|apko|mujhe|mujy|mujhy|mera|meri|mere|kitne|kitna|kitni|kaise|kesy|kese|kaisy|karte|karty|krty|karo|kro|chahiye|chaiye|chaiey|nahi|nhi|haan|han|bhai|yaar|yar|ka|ki|ke|kay|mein|may|se|say|ko|aur|or|bhi|banega|banwani|banana|bnana|bnany|banane|liye|liy|konsi|kaunsi|kon|kaun|kab|kahan|kaha|kyun|kyu|q|theek|thik|acha|accha|haal|hal|sakte|skty|sakta|chahta|chahti|wala|wali|ye|yeh|yay|wo|woh|abhi|kal|paisa|paise|qeemat|do|dein|dena|bhejo|bhej|batao|bataiye|chahiye)$/i;

const ENGLISH = /^(the|is|are|am|my|your|you|what|how|why|when|where|does|did|can|could|would|i|a|an|and|or|for|to|of|in|on|with|it|this|that|price|cost|website|video|please|hello|hi|hey|thanks|need|want|make|edit)$/i;

function languageHint(text: string): string | null {
  // Non-Latin scripts (Urdu, Arabic, Hindi, etc.): the model mirrors them well.
  if (/[^\u0000-ɏ\s\d.,!?'"()\-:;@#$%&*+=/]/.test(text)) {
    return "Reply in exactly the same language and script the visitor used.";
  }
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const urdu = words.filter((w) => ROMAN_URDU.test(w)).length;
  const english = words.filter((w) => ENGLISH.test(w)).length;
  if (urdu > 0 && urdu >= english) {
    return "The visitor writes Roman Urdu (Urdu/Hindi in English letters). Your whole reply MUST be in Roman Urdu with English letters, e.g. \"Ji bilkul, hum aap ki madad kar sakte hain.\" Do not reply in English and never use Urdu script. Keep it as short as the style rules say.";
  }
  if (english > 0) {
    return "The visitor writes in English. Reply in English.";
  }
  return "Reply in the same language the visitor used. If it looks like Roman Urdu or Hindi slang, reply in Roman Urdu with English letters.";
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
  const payload = (model: string) =>
    JSON.stringify({
      model,
      ...(model.startsWith("openai/") ? { reasoning_effort: "low" } : {}),
      temperature: 0.3,
      max_completion_tokens: 350,
      stream: true,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages,
        ...(hint ? [{ role: "system" as const, content: hint }] : []),
      ],
    });

  let res: Response | null = null;
  for (const model of MODELS) {
    try {
      res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: payload(model),
      });
    } catch {
      res = null;
      continue;
    }
    if (res.ok) break;
    if (res.status !== 429 && res.status < 500) break;
  }
  if (!res) {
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
