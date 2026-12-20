import type { Metadata } from "next";
import ExtraServicePage from "../../components/ExtraServicePage";
import { getCurrentYear } from "../year";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "Social Media Marketing and Ads in Pakistan | DevelopNearly";
const description = "Weekly social media posts, Facebook and Instagram ads and Google Business Profile setup for businesses in Pakistan, so new customers find you";

export const metadata: Metadata = pageMetadata({ title, description, path: "/marketing" });

const faqs = [
  { q: "How much does it cost?", a: "Every business is different, tell us what you need and we send a clear fixed quote, the ad budget is your choice and goes straight to Facebook" },
  { q: "Do you post for me too?", a: "Yes, we can post for you, or send the ready designs so you post them yourself" },
  { q: "Do I pay before the work starts?", a: "No, you see a free sample or preview first and pay only after delivery when you are happy with the work" },
  { q: "How do we talk?", a: "WhatsApp or email, whichever you like, with fast replies and updates at every step" },
];

export default async function Page() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("Social media marketing", description, "/marketing"), faqSchema(faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <ExtraServicePage year={year} kind="marketing" />
    </>
  );
}
