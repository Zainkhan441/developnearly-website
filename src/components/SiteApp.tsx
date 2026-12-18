"use client";

import type { Choice, ServiceKey } from "../data/services";
import { SERVICES } from "../data/services";
import Welcome from "./Welcome";
import ServicePage from "./ServicePage";
import { HomeSeoContent } from "./SeoSections";

/** The default setup for a service page: no questions, the site opens straight away. */
export function defaultChoice(service: ServiceKey): Choice {
  return {
    service,
    purpose: SERVICES[service].purposes[0].id,
    budgetLabel: "",
    budgetValue: 0,
    quality: "pro",
  };
}

/** Home opens the service popup; each choice opens a page with only that service. */
export default function SiteApp({ year, initialService }: { year: number; initialService?: ServiceKey }) {
  if (!initialService)
    return (
      <>
        <Welcome />
        <HomeSeoContent year={year} />
      </>
    );
  return <ServicePage choice={defaultChoice(initialService)} year={year} />;
}

/** Privacy and terms pages open directly. */
export function Gate({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
