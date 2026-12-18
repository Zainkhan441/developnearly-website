import type { Metadata } from "next";
import SiteApp from "../../components/SiteApp";
import { getCurrentYear } from "../year";
import { SERVICES } from "../../data/services";
import { faqSchema, jsonLdScript, pageMetadata, serviceSchema } from "../../data/seo";

const title = "Documentary and Faceless YouTube Video Editor | DevelopNearly";
const description = "Documentary and faceless YouTube video editing from your script and voiceover, with visuals matched to every sentence, captions, sound design and a free sample edit";

export const metadata: Metadata = pageMetadata({ title, description, path: "/video" });

export default async function Page() {
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [serviceSchema("Documentary and faceless YouTube video editing", description, "/video"), faqSchema(SERVICES.video.faqs)],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <SiteApp year={year} initialService="video" />
    </>
  );
}
