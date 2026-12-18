"use client";

import type { Choice } from "../data/services";
import { purposeOf } from "../data/services";
import BeforeAfter from "./BeforeAfter";
import ClientStrip from "./ClientStrip";
import Contact from "./Contact";
import Faq from "./Faq";
import ExplainerVideo from "./ExplainerVideo";
import FreeOffer from "./FreeOffer";
import Footer from "./Footer";
import Nav from "./Nav";
import Process from "./Process";
import ServiceHero from "./ServiceHero";
import Services from "./Services";
import WhatsAppFloat from "./WhatsAppFloat";
import ServiceSwitcher from "./ServiceSwitcher";
import Why from "./Why";
import { ServiceCrossLinks } from "./SeoSections";
import Work from "./Work";

/** One page per service: only the work, process and FAQs for that service. */
export default function ServicePage({
  choice,
  year,
}: {
  choice: Choice;
  year: number;
}) {
  const service = choice.service;
  return (
    <div className="min-h-full bg-ink font-sans text-white">
      <Nav choice={choice} />
      <main id="main-content">
        <ServiceHero choice={choice} />
        {service === "video" ? <BeforeAfter /> : null}
        {service === "chatbot" ? (
          <ExplainerVideo
            id="assistant-video"
            eyebrow="SEE IT IN 60 SECONDS"
            title="How your AI assistant works"
            text="It answers your customers day and night, shows your products and takes orders by itself"
            src="/videos/ai-assistant-explainer.mp4"
            poster="/videos/ai-assistant-poster.jpg"
          />
        ) : null}
        <FreeOffer choice={choice} />
        {service === "web" ? <ClientStrip /> : null}
        <Work kind={service === "video" ? "video" : "website"} showFirst={purposeOf(choice).showFirst} />
        <Services service={service} />
        <Process service={service} />
        <Why service={service} />
        <Faq choice={choice} />
        <ServiceCrossLinks />
        <Contact choice={choice} />
      </main>
      <Footer year={year} servicePage choice={choice} />
      <WhatsAppFloat choice={choice} />
      <ServiceSwitcher current={service === "video" ? "/video" : service === "web" ? "/websites" : "/chatbots"} />
    </div>
  );
}
