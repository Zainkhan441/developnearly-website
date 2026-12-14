import type { Metadata } from "next";
import AutomationPage from "../../components/AutomationPage";
import { getCurrentYear } from "../year";

const description = "Business automation: WhatsApp alerts for every order, orders saved to Google Sheets and automatic follow-ups for your customers";

export const metadata: Metadata = {
  title: "Business Automation | DevelopNearly",
  description,
  alternates: { canonical: "/automation" },
  openGraph: { title: "Business Automation | DevelopNearly", description, url: "/automation", images: ["/og.png"] },
};

export default async function Automation() {
  const year = await getCurrentYear();
  return <AutomationPage year={year} />;
}
