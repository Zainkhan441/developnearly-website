import type { Metadata } from "next";
import SiteApp from "../../components/SiteApp";
import { getCurrentYear } from "../year";

const description =
  "Custom AI chatbots for business websites that answer visitors 24/7, book appointments and collect leads, with a free demo";

export const metadata: Metadata = {
  title: "AI Chatbots for Business Websites | DevelopNearly",
  description,
  alternates: { canonical: "/chatbots" },
  openGraph: { title: "AI Chatbots | DevelopNearly", description, url: "/chatbots", images: ["/og.png"] },
};

export default async function ChatbotsPage() {
  const year = await getCurrentYear();
  return <SiteApp year={year} initialService="bot" />;
}
