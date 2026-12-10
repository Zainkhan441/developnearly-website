import type { Metadata } from "next";
import SiteApp from "../../components/SiteApp";
import { getCurrentYear } from "../year";

const description =
  "Advanced AI chatbots, customized for your business: take orders, details and customer numbers and answer customers day and night, with 3 free revisions, pay only after delivery";

export const metadata: Metadata = {
  title: "AI Chatbots for Businesses | DevelopNearly",
  description,
  alternates: { canonical: "/chatbots" },
  openGraph: { title: "AI Chatbots | DevelopNearly", description, url: "/chatbots", images: ["/og.png"] },
};

export default async function ChatbotsPage() {
  const year = await getCurrentYear();
  return <SiteApp year={year} initialService="chatbot" />;
}
