import type { Metadata } from "next";
import Link from "next/link";
import { PILOT_VERSION } from "../../lib/etsa/pilot-evidence";
import product from "../product.module.css";
import { PilotWalkthrough } from "./PilotWalkthrough";
import styles from "./pilot.module.css";
import { etsaShareImage } from "../share-image";

const description = "Explore two fictional work samples and see how ETSA presents evidence and limits. No account, payment, or personal information.";
const share = { title: "Try the ETSA™ evidence walkthrough", description };

export const metadata:Metadata={
  title:"Try ETSA™ | Guided Product Pilot",
  description,
  openGraph: { ...share, url: "/etsa/pilot", images: [etsaShareImage] },
  twitter: { ...share, card: "summary_large_image", images: [etsaShareImage] },
  alternates:{canonical:"/etsa/pilot"},
  robots:{index:false,follow:true},
};

export default function PilotPage(){
  return <main className={product.product}>
    <header className={product.nav}><Link href="/etsa">ETSA<span>™</span></Link><nav aria-label="ETSA pilot"><a href="#samples">Work samples</a><a href="#feedback">Feedback prompts</a></nav><Link href="/etsa">Back to ETSA</Link></header>
    <div className={styles.wrap}>
      <section className={styles.intro}>
        <p className={product.kicker}>Enterprise Talent & Skills Alignment System · {PILOT_VERSION}</p>
        <h1>Try the evidence walkthrough.</h1>
        <p>Explore two fictional work samples. For each, choose an example and compare the work evidence with a clear criterion. Switch between examples to see why a reviewer might reach a different conclusion.</p>
        <p className={styles.privacy}><strong>No account, payment, or personal information required.</strong> This is not the full assessment. The walkthrough does not score you, submit your choices, contact BPEI, or affect placement.</p>
      </section>
      <section id="samples" aria-label="Fictional work samples"><PilotWalkthrough/></section>
      <section id="feedback" className={styles.feedback}>
        <p className={product.kicker}>Tester feedback prompts</p>
        <h2>What should we change first?</h2>
        <ol>
          <li>Could you explain the difference between conflicting evidence and not enough evidence after trying both samples?</li>
          <li>Could you point to the exact part of each work sample that justifies its label? If not, which one was unclear?</li>
          <li>Did the page work on your device without confusion or a dead end? If something failed, note your device and the step, without including personal information.</li>
          <li>If you were the reviewer, would the suggested follow-up be enough to take the next step? What evidence would you ask for instead?</li>
        </ol>
        <p>There is no feedback form here. If someone invited you to test, share feedback directly with them and leave out personal or employer records.</p>
      </section>
      <footer className={styles.feedback}><Link href="/etsa">Explore the full ETSA experience</Link><Link href="/flagships/blueprint">Explore the optional Bipolarized Blueprint™</Link></footer>
    </div>
  </main>;
}
