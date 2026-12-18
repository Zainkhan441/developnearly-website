import SiteApp from "../components/SiteApp";
import { getCurrentYear } from "./year";
import { HOME_FAQS, faqSchema, jsonLdScript } from "../data/seo";

export default async function Home() {
  const year = await getCurrentYear();
  const schema = { "@context": "https://schema.org", "@graph": [faqSchema(HOME_FAQS)] };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteApp year={year} />
    </>
  );
}
