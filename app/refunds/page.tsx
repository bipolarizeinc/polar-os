import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "../components/MarketingShell";

export const metadata: Metadata = { title: "Refund information", alternates: { canonical: "/refunds" } };

export default function PolicyPage() {
  return <MarketingShell>
    <section className="parity-policy-content">
      <h1>Refund information</h1>
      <p>BI POLARIZE ENTERPRISES, INC. sells defined online offers and separately scoped services. Refund and cancellation terms for your order are the ones disclosed at checkout or in the written terms for the engagement. This page does not change those terms or limit rights you have under applicable law.</p>
      <h2>Upcoming: initial ETSA™ assessment and first report ($49)</h2>
      <p>The upfront purchase for the initial ETSA assessment is not open yet. Once it opens, the one-time $49 includes the initial assessment and its first report. If BPEI receives your refund request before your first answer in that assessment is saved, you are eligible for a full refund. Opening the assessment or viewing instructions alone does not affect eligibility. After your first answer is saved, this full-refund offer no longer applies. If you were charged twice, lost access after paying, or have rights under applicable law, you can still contact us for review.</p>
      <p>The reassessment report unlock is a separate purchase after you complete a reassessment. Its terms are unchanged, and this first-answer refund rule does not apply to it. This rule also does not apply to the free ETSA pilot or the separately purchased <Link href="/flagships/blueprint">Bipolarized Blueprint™</Link>.</p>
      <h2>Ask for a review</h2>
      <p>For a cancellation or refund request, charge you do not recognize, duplicate payment, or paid access that did not work, email <a href="mailto:YourThing@PolarPaw.Online?subject=Order%20or%20refund%20request">YourThing@PolarPaw.Online</a> from the address used for the order. Include your receipt or invoice reference and a short description. Do not send card numbers, passwords, or recovery tokens.</p>
      <p>If a payment may have gone through but you cannot confirm it, check your receipt or contact us before paying again. If you purchased through a separate platform, tell us where you ordered so we can identify the correct route.</p>
      <p>See our <Link href="/terms">Terms of Use</Link> or <Link href="/contact">contact BPEI</Link>.</p>
    </section>
  </MarketingShell>;
}
