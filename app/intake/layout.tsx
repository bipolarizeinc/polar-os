import type { Metadata } from "next";
import { LegalFooter } from "../components/LegalFooter";

export const metadata: Metadata = {
  title: "Tell Us About Your Thing",
  description:
    "Start the BI POLARIZE P.O.L.A.R. intake. Tell us what you are building, fixing, launching, or trying to make functional, and we will route it to the right BPEI division.",
  alternates: { canonical: "/intake/start" },
  openGraph: {
    title: "Tell Us About Your Thing | BI POLARIZE",
    description: "Start with the thing. BPEI reviews your starting point and routes you to the appropriate service.",
    url: "/intake/start",
  },
};

export default function IntakeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}<LegalFooter /></>;
}
