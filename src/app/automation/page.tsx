import type { Metadata } from "next";
import AutomationPage from "../../components/AutomationPage";
import { getCurrentYear } from "../year";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "Business Automation in Pakistan | DevelopNearly";
const description =
  "Business automation in Pakistan with instant alerts for every order, orders saved to Google Sheets, automatic emails, reports and invoices, set up around how your business works";

export const metadata: Metadata = pageMetadata({ title, description, path: "/automation" });

const faqs = [
  { q: "How much does it cost?", a: "Every project is different, so we never give one price for everyone, tell us what you need, see a free sample and we send a clear fixed quote for your work only" },
  { q: "Do I pay before the work starts?", a: "No, you see a free sample or preview first and pay only after delivery when you are happy with the work" },
  { q: "Can I ask for changes?", a: "Yes, every project includes 3 free revisions" },
  { q: "Do you work with clients outside Pakistan?", a: "Yes, we work with creators and businesses from anywhere in the world, fully online" },
  { q: "How do we talk?", a: "WhatsApp or email, whichever you like, with fast replies and updates at every step" },
];

export default async function Automation() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("Business automation", description, "/automation"), faqSchema(faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <AutomationPage year={year} />
    </>
  );
}
