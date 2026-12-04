import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "../components/MarketingShell";

export const metadata: Metadata = { title: "Cookie policy", alternates: { canonical: "/cookies" } };

export default function PolicyPage() {
  return <MarketingShell>
    <section className="parity-policy-content">
      <h1>Cookie policy</h1>
      <p>This notice explains how BI POLARIZE ENTERPRISES, INC. uses cookies and browser storage on PolarPaw.online.</p>
      <h2>Essential storage</h2>
      <p>Sign-in uses cookies to maintain and protect your session. This site uses a first-party browser-storage entry to remember your optional measurement choice for up to six months. You can also clear it in your browser. Clearing sign-in cookies can sign you out. The site also uses browser storage to remember requested features such as intro, sound and motion preferences, and to carry your optional ETSA™ career-discovery selections within a browsing session.</p>
      <h2>Optional site measurement</h2>
      <p>On selected public pages, Vercel Web Analytics measures page traffic and Vercel Speed Insights measures performance. These tools are off unless you allow optional measurement. We do not enable these tools on checkout, intake, account, or assessment pages. The free fictional ETSA™ pilot is also excluded.</p>
      <p>We do not send page URL parameters or fragments in these measurement events. This choice does not disable essential hosting or security logs. When your browser signals Global Privacy Control, our optional measurement stays off.</p>
      <h2>Change your choice</h2>
      <p>Use Cookie settings at the bottom of this page to change your selection at any time. Rejecting optional measurement does not change access or prices. Changing the setting stops future optional measurement; it does not undo events previously sent.</p>
      <p>Separate sites, including the payment provider when you open its checkout, have their own policies and settings.</p>
      <p>See our <Link href="/privacy">Privacy Policy</Link> or <Link href="/privacy-requests">contact us about privacy</Link>.</p>
    </section>
  </MarketingShell>;
}
