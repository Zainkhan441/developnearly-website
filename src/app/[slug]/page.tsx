import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import WhatsAppFloat from "../../components/WhatsAppFloat";
import { NichePageContent } from "../../components/SeoSections";
import { getCurrentYear } from "../year";
import {
  NICHE_PAGES,
  breadcrumbSchema,
  faqSchema,
  jsonLdScript,
  nicheBySlug,
  pageMetadata,
  serviceSchema,
} from "../../data/seo";

export function generateStaticParams() {
  return NICHE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = nicheBySlug(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}` });
}

export default async function NicheRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = nicheBySlug(slug);
  if (!page) notFound();
  const year = await getCurrentYear();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      serviceSchema(page.serviceName, page.description, `/${page.slug}`),
      faqSchema(page.faqs),
      breadcrumbSchema(page.h1, `/${page.slug}`),
    ],
  };
  return (
    <div className="min-h-full bg-ink font-sans text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      <Nav />
      <NichePageContent page={page} year={year} />
      <WhatsAppFloat />
    </div>
  );
}
