import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ChatWidget from "../components/ChatWidget";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevelopNearly | Website Development, AI Assistants and Video Editing in Karachi",
  description:
    "DevelopNearly is a Karachi digital agency building small business websites, AI assistants that take orders and documentary YouTube videos, with a free demo first",
  metadataBase: new URL("https://developnearly.online"),
  alternates: { canonical: "/" },
  keywords: [
    "DevelopNearly",
    "website development Karachi",
    "small business website Pakistan",
    "AI assistant for business Pakistan",
    "AI chatbot for orders",
    "faceless YouTube documentary editor",
  ],
  authors: [{ name: "DevelopNearly", url: "https://developnearly.online" }],
  creator: "DevelopNearly",
  publisher: "DevelopNearly",
  category: "Digital agency",
  robots: { index: true, follow: true },
  verification: { google: "3P-mgcmbJkmBEoGcWmlOFqa8WgSLxYIxobX6wFODlac" },
  openGraph: {
    title: "DevelopNearly | Websites, AI Assistants and Video Editing in Karachi",
    description:
      "Karachi digital agency building small business websites, AI assistants that take orders and documentary YouTube videos, with a free demo first",
    url: "/",
    type: "website",
    siteName: "DevelopNearly",
    locale: "en_PK",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "DevelopNearly digital agency in Karachi, Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevelopNearly | Websites, AI Assistants and Video Editing in Karachi",
    description:
      "Karachi digital agency building small business websites, AI assistants that take orders and documentary YouTube videos, with a free demo first",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://developnearly.online/#organization",
      name: "DevelopNearly",
      url: "https://developnearly.online",
      logo: "https://developnearly.online/og.png",
      email: "developnearly@gmail.com",
      telephone: "+92 313 1134962",
      description:
        "DevelopNearly is a Karachi digital agency that builds websites, edits videos and builds AI solutions",
      sameAs: [
        "https://www.facebook.com/DevelopNearly",
        "https://www.tiktok.com/@developnearly",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+92 313 1134962",
        email: "developnearly@gmail.com",
        contactType: "sales",
        areaServed: ["PK"],
        availableLanguage: ["en", "ur"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://developnearly.online/#website",
      url: "https://developnearly.online",
      name: "DevelopNearly",
      publisher: { "@id": "https://developnearly.online/#organization" },
      inLanguage: "en-PK",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://developnearly.online/#business",
      name: "DevelopNearly",
      url: "https://developnearly.online",
      image: "https://developnearly.online/og.png",
      email: "developnearly@gmail.com",
      telephone: "+92 313 1134962",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK",
      },
      areaServed: [
        { "@type": "City", name: "Karachi" },
        { "@type": "Country", name: "Pakistan" },
      ],
      parentOrganization: { "@id": "https://developnearly.online/#organization" },
      sameAs: [
        "https://www.facebook.com/DevelopNearly",
        "https://www.tiktok.com/@developnearly",
      ],
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI assistant for businesses" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Documentary YouTube video editing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business automation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Social media marketing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business software" } },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
        />
        {/* No-JS fallback: framer-motion renders the hero at opacity 0 until
            JS runs. Without JS, force the hero visible. */}
        <noscript>
          <style>{`.hero-anim, .hero-anim * { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#2563eb] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#fff]"
        >
          Skip to content
        </a>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
