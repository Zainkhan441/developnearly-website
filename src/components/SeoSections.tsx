import Link from "next/link";
import Footer from "./Footer";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../data/whatsapp";
import { HOME_FAQS, NICHE_PAGES, nicheBySlug, type NichePage } from "../data/seo";

const SERVICES = [
  {
    href: "/websites",
    title: "Website development in Pakistan",
    text: "Fast mobile friendly business websites, online stores and landing pages with WhatsApp ordering and booking built in",
  },
  {
    href: "/chatbots",
    title: "AI assistant for your business",
    text: "An assistant trained on your products and prices that answers customers and takes orders day and night on your website or a share link",
  },
  {
    href: "/video",
    title: "Documentary YouTube video editing",
    text: "Long form documentary and faceless YouTube edits from your script and voiceover, with visuals matched to every sentence",
  },
  {
    href: "/automation",
    title: "Business automation",
    text: "Instant alerts for every order, orders saved to Google Sheets, automatic emails, reports and sheets that do the maths",
  },
  {
    href: "/marketing",
    title: "Social media marketing",
    text: "Weekly posts, Facebook and Instagram ads and Google Maps listing that bring new customers",
  },
  {
    href: "/software",
    title: "Business software",
    text: "QR menus, booking systems, stock and accounts systems and admin dashboards made for your business",
  },
];

const PORTFOLIO = [
  "Alaska Restaurant",
  "New Fine Steel",
  "Dynamic Gym",
  "Zelnivo",
  "Aysh Collection",
  "Knives: 8 EDC Pocket Knives",
  "A380",
  "Tesla Airless Tire",
];

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      {faqs.map((item) => (
        <details key={item.q} className="group rounded-2xl border border-white/10 bg-panel px-5 py-4 open:border-bright/40 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white marker:hidden [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg font-normal text-bright transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mist">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function RelatedLinks({ slugs, title = "Explore more" }: { slugs: string[]; title?: string }) {
  const pages = slugs.map((s) => nicheBySlug(s)).filter(Boolean) as NichePage[];
  if (!pages.length) return null;
  return (
    <section aria-label={title} className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`} className="block h-full rounded-2xl border border-white/10 bg-panel p-5 transition-colors hover:border-bright/50">
                <span className="font-display text-lg font-bold leading-snug text-white">{p.h1}</span>
                <span className="mt-2 block text-sm leading-relaxed text-mist">{p.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServiceCrossLinks() {
  return (
    <section aria-label="More from DevelopNearly" className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">More ways DevelopNearly can help</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="block h-full rounded-2xl border border-white/10 bg-panel p-5 transition-colors hover:border-bright/50">
                <span className="font-display text-lg font-bold text-white">{s.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-mist">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {NICHE_PAGES.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`} className="text-sm font-medium text-bright hover:underline">
                {p.h1}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeSeoContent({ year }: { year: number }) {
  return (
    <>
      <main id="main-content" className="bg-ink font-sans text-white">
        <section aria-label="About DevelopNearly" className="border-t border-white/5">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
            <p className="text-xs font-semibold tracking-[0.22em] text-bright">DEVELOPNEARLY, KARACHI, PAKISTAN</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Websites, AI assistants and documentary video editing from Karachi
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-mist sm:text-lg">
              <p>
                DevelopNearly is a digital agency in Karachi, Pakistan, building websites for small businesses, setting up AI assistants that answer customers and take orders, and editing documentary and faceless YouTube videos for creators
              </p>
              <p>
                Restaurants, salons, clinics, shops and service businesses across Pakistan use our websites to show menus, prices and services clearly, take orders and bookings on WhatsApp and get found on Google, while international clients work with us fully online
              </p>
              <p>
                Every project starts with proof, a free demo website or AI assistant built for your business, or a free sample edit from your own script, and you pay only after delivery when you approve the finished work
              </p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="block h-full rounded-3xl border border-white/10 bg-panel p-6 transition-colors hover:border-bright/50">
                    <span className="font-display text-xl font-bold text-white">{s.title}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-mist">{s.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Recent work" className="border-t border-white/5 bg-panel/40">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Real work you can check</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">
              Our portfolio includes the Alaska Restaurant, New Fine Steel, Dynamic Gym, Zelnivo and Aysh Collection websites, and documentary video edits including Knives, A380 and Tesla Airless Tire, open a service above to see the work itself
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {PORTFOLIO.map((name) => (
                <li key={name} className="rounded-full border border-white/10 bg-ink px-4 py-2 text-sm font-medium text-white/90">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <RelatedLinks slugs={NICHE_PAGES.map((p) => p.slug)} title="Guides and services for your business" />

        <section aria-label="Frequently asked questions" className="border-t border-white/5">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Questions, answered</h2>
            <FaqList faqs={HOME_FAQS} />
            <div className="mt-12 text-center">
              <a
                href={waLink("Hi DevelopNearly! I want to discuss a project. Can I see a free demo?")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-8 text-base font-bold text-[#0b1220] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer year={year} />
    </>
  );
}

export function NichePageContent({ page, year }: { page: NichePage; year: number }) {
  return (
    <>
      <main id="main-content" className="bg-ink font-sans text-white">
        <section className="border-b border-white/5 bg-panel/40">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
            <nav aria-label="Breadcrumb" className="text-sm text-mist">
              <Link href="/" className="text-bright hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href={page.servicePath} className="text-bright hover:underline">{page.serviceName}</Link>
            </nav>
            <p className="mt-8 text-xs font-semibold tracking-[0.22em] text-bright">{page.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">{page.h1}</h1>
            <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-mist sm:text-lg">
              {page.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink(page.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-8 text-base font-bold text-[#0b1220] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Get my free demo
              </a>
              <Link
                href={page.servicePath}
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/15 bg-ink px-8 text-base font-semibold text-white transition-colors hover:border-bright/50"
              >
                See the full service
              </Link>
            </div>
          </div>
        </section>

        <section aria-label={page.includedTitle} className="border-t border-white/5">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{page.includedTitle}</h2>
              <ul className="mt-8 space-y-4">
                {page.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/90">
                    <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bright text-[11px] font-bold text-[#fff]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{page.audienceTitle}</h2>
              <ul className="mt-8 space-y-4">
                {page.audience.map((item) => (
                  <li key={item} className="rounded-2xl border border-white/10 bg-panel p-5 text-[15px] leading-relaxed text-white/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-label="How it works" className="border-t border-white/5 bg-panel/40">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">How it works</h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.process.map((step, i) => (
                <li key={step} className="rounded-3xl border border-white/10 bg-ink p-6">
                  <span className="font-display text-4xl font-bold text-bright">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-3 text-[15px] leading-relaxed text-mist">{step}</p>
                </li>
              ))}
            </ol>
            <h2 className="mt-16 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Real work behind this service</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist">
              Recent DevelopNearly work includes {page.portfolio.join(", ")}, open the service page to see the websites and videos themselves
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {page.portfolio.map((name) => (
                <li key={name} className="rounded-full border border-white/10 bg-ink px-4 py-2 text-sm font-medium text-white/90">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Frequently asked questions" className="border-t border-white/5">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Questions, answered</h2>
            <FaqList faqs={page.faqs} />
          </div>
        </section>

        <RelatedLinks slugs={page.related} title="Related services and guides" />
        <ServiceCrossLinks />
      </main>
      <Footer year={year} />
    </>
  );
}
