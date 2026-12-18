import type { Metadata } from "next";
import SiteApp from "../../components/SiteApp";
import { getCurrentYear } from "../year";
import { SERVICES } from "../../data/services";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "AI Assistant and WhatsApp Chatbot for Businesses in Pakistan | DevelopNearly";
const description = "An AI assistant for your website and WhatsApp that answers customers day and night, shows products with prices and takes orders, with a free demo for your business first";

export const metadata: Metadata = pageMetadata({ title, description, path: "/chatbots" });

export default async function Page() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("AI assistant and WhatsApp chatbot for businesses", description, "/chatbots"), faqSchema(SERVICES.chatbot.faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteApp year={year} initialService="chatbot" />
    </>
  );
}
