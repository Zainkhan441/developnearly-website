import type { Metadata } from "next";
import ExtraServicePage from "../../components/ExtraServicePage";
import { getCurrentYear } from "../year";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "Business Software in Pakistan, QR Menus, Booking and Stock Systems | DevelopNearly";
const description = "QR menus, booking systems, stock and accounts systems, admin dashboards and phone app versions made for small businesses in Pakistan";

export const metadata: Metadata = pageMetadata({ title, description, path: "/software" });

const faqs = [
  { q: "How much does it cost?", a: "Every project is different, so we never give one price for everyone, tell us what you need, see a free demo and we send a clear fixed quote" },
  { q: "Do I need to install anything?", a: "No, it opens in the browser on phone and computer, and it can be added to the phone home screen like an app" },
  { q: "Do I pay before the work starts?", a: "No, you see a free sample or preview first and pay only after delivery when you are happy with the work" },
  { q: "How do we talk?", a: "WhatsApp or email, whichever you like, with fast replies and updates at every step" },
];

export default async function Page() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("Business software", description, "/software"), faqSchema(faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <ExtraServicePage year={year} kind="software" />
    </>
  );
}
