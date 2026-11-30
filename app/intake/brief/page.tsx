import type { Metadata } from "next";
import ServiceBriefForm from "./ServiceBriefForm";

export const metadata: Metadata = {
  title: "Complete Your BPEI Service Brief",
  description: "Share the details for the service you selected. This form does not take payment.",
  alternates: { canonical: "/intake/brief" },
  robots: { index: false, follow: false },
};

export default function ServiceBriefPage() {
  return <ServiceBriefForm />;
}
