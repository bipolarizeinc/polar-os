import type { Metadata } from "next";
import { etsaShareImage } from "./share-image";
import { LegalFooter } from "../components/LegalFooter";

const share = {
  title: "ETSA™ | BI POLARIZE",
  description: "See your strengths, where to apply them, and what to develop next.",
};

export const metadata: Metadata = {
  title: "ETSA™ | Enterprise Talent & Skills Alignment",
  description:
    "ETSA™ turns structured questions and applied challenges into a talent profile with strengths, evidence confidence, role-alignment hypotheses, and next development steps.",
  alternates: { canonical: "/etsa" },
  openGraph: {
    ...share,
    url: "/etsa",
    images: [etsaShareImage],
  },
  twitter: { ...share, card: "summary_large_image", images: [etsaShareImage] },
};

export default function EtsaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}<LegalFooter /></>;
}
