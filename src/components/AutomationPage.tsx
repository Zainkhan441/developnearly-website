"use client";

import Footer from "./Footer";
import Nav from "./Nav";
import WhatsAppFloat from "./WhatsAppFloat";
import ServiceSwitcher from "./ServiceSwitcher";
import { AutomationSection, CtaBand, Faq, PromisesAndProcess } from "./Landing";

/** Automation only: nothing about the other services on this page. */
export default function AutomationPage({ year }: { year: number }) {
  return (
    <div className="min-h-full bg-ink font-sans text-white">
      <Nav only />
      <main id="main-content" className="pt-20 sm:pt-24">
        <AutomationSection />
        <PromisesAndProcess />
        <CtaBand />
        <Faq />
      </main>
      <Footer year={year} />
      <WhatsAppFloat />
      <ServiceSwitcher current="/automation" />
    </div>
  );
}
