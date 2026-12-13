"use client";

import type { Choice, ServiceKey } from "../data/services";
import { SERVICES } from "../data/services";
import Landing from "./Landing";
import ServicePage from "./ServicePage";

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

/** Home page shows all services; each service link opens its own page. */
export default function SiteApp({ year, initialService }: { year: number; initialService?: ServiceKey }) {
  if (!initialService) return <Landing year={year} />;
  return <ServicePage choice={defaultChoice(initialService)} year={year} />;
}

/** Privacy and terms pages open directly. */
export function Gate({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
