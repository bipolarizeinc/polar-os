import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../components/SiteChrome";
import { verifyCheckoutReturn } from "../../lib/checkout-return";
import { offerIntakeUrl } from "../../lib/service-catalog";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Payment Status", robots: { index: false, follow: false } };

export default async function PaymentComplete({ searchParams }: { searchParams: Promise<{ offer?: string | string[]; session_id?: string | string[] }> }) {
  const { offer, paid } = await verifyCheckoutReturn(await searchParams);
  if (paid && offer) {
    return <PageShell><section className="commerce-review">
      <p className="eyebrow">YOUR NEXT STEP</p><h1>Payment confirmed.</h1>
      <p>Stripe confirmed payment for this service. Complete the brief using the same email you used at checkout so BPEI can review the scope.</p>
      <div className="commerce-summary"><h2>{offer.name}</h2><Link className="primary-action" href={offerIntakeUrl(offer)}>COMPLETE YOUR SERVICE BRIEF ↗</Link></div>
      <div className="commerce-actions"><Link href="/contact" className="text-action">CONTACT BPEI →</Link><Link href="/portal" className="text-action">CLIENT LOGIN →</Link></div>
    </section></PageShell>;
  }
  return <PageShell><section className="commerce-review">
    <p className="eyebrow">PAYMENT STATUS</p><h1>Payment not yet verified.</h1>
    <p><strong>Don’t pay again while you check.</strong> Look for your Stripe receipt. If you aren’t sure whether the payment went through, contact BPEI with the receipt reference if you have it. Don’t send card details.</p>
    <div className="commerce-actions"><Link href="/contact?service=Payment%20status%20question" className="primary-action">ASK BPEI TO CHECK PAYMENT ↗</Link></div>
    {offer && <div className="commerce-summary"><h2>Just asking about {offer.name}?</h2><p>This is a service inquiry, not a paid order or payment confirmation.</p><Link className="text-action" href={offerIntakeUrl(offer, "quick")}>SEND A SEPARATE SERVICE INQUIRY →</Link></div>}
  </section></PageShell>;
}
