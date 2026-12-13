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
  title: "DevelopNearly | YouTube Video Editing & Websites",
  description:
    "DevelopNearly is a creative digital agency that helps creators and businesses grow online",
  metadataBase: new URL("https://developnearly.online"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DevelopNearly | YouTube Video Editing & Websites",
    description:
      "DevelopNearly is a creative digital agency that helps creators and businesses grow online",
    type: "website",
    siteName: "DevelopNearly",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "DevelopNearly, we turn ideas into reality",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevelopNearly | YouTube Video Editing & Websites",
    description:
      "DevelopNearly is a creative digital agency that helps creators and businesses grow online",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DevelopNearly",
  url: "https://developnearly.online",
  email: "zain@developnearly.online",
  description:
    "DevelopNearly is a creative digital agency that helps creators and businesses grow online",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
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
