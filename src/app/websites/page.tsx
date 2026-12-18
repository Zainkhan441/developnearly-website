import type { Metadata } from "next";
import SiteApp from "../../components/SiteApp";
import { getCurrentYear } from "../year";
import { SERVICES } from "../../data/services";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "Website Development for Small Businesses in Pakistan | DevelopNearly";
const description = "DevelopNearly builds fast mobile friendly websites and online stores for small businesses in Pakistan, with WhatsApp ordering, a free demo first and payment after delivery";

export const metadata: Metadata = pageMetadata({ title, description, path: "/websites" });

export default async function Page() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("Website development for small businesses", description, "/websites"), faqSchema(SERVICES.web.faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteApp year={year} initialService="web" />
    </>
  );
}
