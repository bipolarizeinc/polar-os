import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "../components/MarketingShell";

export const metadata: Metadata = { title: "Privacy requests and deletion", alternates: { canonical: "/privacy-requests" } };

export default function PolicyPage() {
  return <MarketingShell>
    <section className="parity-policy-content">
      <h1>Privacy requests and deletion</h1>
      <p>You can ask BI POLARIZE ENTERPRISES, INC. to access, correct, or delete your personal information without signing in to PolarPaw.online.</p>
      <h2>Request deletion</h2>
      <p><a href="mailto:YourThing@PolarPaw.Online?subject=Privacy%20request%3A%20delete%20my%20data">Email a deletion request</a> from the address associated with your account, intake, or assessment if you can. Tell us whether the request covers your account, intake, assessment, or another record. Do not send passwords, recovery tokens, card numbers, government IDs, or assessment answers in this email.</p>
      <p>We may need to verify that you or your authorized representative can make the request. Some records may need to be retained for legal, payment, fraud prevention, security, or dispute purposes. We will explain what we can delete and what we need to keep.</p>
      <h2>Other privacy requests</h2>
      <p><a href="mailto:YourThing@PolarPaw.Online?subject=Privacy%20request">Email a privacy request</a> for access, correction, a copy, or another privacy concern. If you believe a child submitted information, tell us without repeating the child's personal details. See the <Link href="/privacy">Privacy Policy</Link> for more about your choices.</p>
    </section>
  </MarketingShell>;
}
