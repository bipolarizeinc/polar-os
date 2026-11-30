import type { Metadata } from "next";
import Link from "next/link";
import { customerDestination } from "../lib/customer-navigation";
import Image from "next/image";
import { CustomerAuthPanel } from "../components/CustomerAuthPanel";
import { DirectedIntro } from "./DirectedIntro";
import styles from "./welcome.module.css";

export const metadata: Metadata = {
  title: "Welcome",
  description: "Enter the BI POLARIZE customer gateway, meet P.O.L.A.R., and access the customer portal.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/welcome" },
};

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ next?: string | string[]; reason?: string | string[]; mode?: string | string[] }> }) {
  const params = await searchParams;
  const destination = customerDestination(typeof params.next === "string" ? params.next : undefined, null);
  const directed = destination !== null || params.reason === "session";
  const initialMode = params.mode === "register" ? "register" : "login";
  const access = (
    <div>
      {params.reason === "session" && <p role="status">Your session has ended. Sign in to continue where you left off.</p>}
      <CustomerAuthPanel nextPath={destination ?? "/dashboard"} initialMode={initialMode} directed={directed} />
      <div className={styles.accessLinks}>
        <Link href="/">← Back to BPEI</Link>
        <Link href="/contact">Need help accessing your account?</Link>
      </div>
    </div>
  );

  if (directed) return (
    <main className={styles.gateway}>
      <section className={styles.directed} id="access">
        <div className={styles.brandLine}>BI POLARIZE ENTERPRISES, INC. // CUSTOMER ACCESS</div>
        <h1>Customer access</h1>
        {access}
        <DirectedIntro />
      </section>
    </main>
  );

  return (
    <main className={styles.gateway}>
      <section className={styles.intro}>
        <Image className={styles.backdrop} src="/brand/approved/BPEI_BRANDED_ENVIRONMENT_HD.png" alt="" fill priority sizes="100vw" />
        <div className={styles.overlay} />
        <div className={styles.introInner}>
          <div className={styles.brandLine}>BI POLARIZE ENTERPRISES, INC. // CUSTOMER ACCESS</div>
          <h1>WELCOME TO<br /><em>THE SYSTEM.</em></h1>
          <p>Meet P.O.L.A.R., then create or enter your customer account. One login unlocks the portal, divisions, ETSA™, services, and customer-facing operating systems.</p>
          <div className={styles.videoFrame}>
            <video src="/media/polar-intro.mp4" poster="/brand/approved/BPEI_POLAR_TECH_INTERFACE_HD.png" controls autoPlay muted playsInline preload="metadata" />
            <div className={styles.videoLabel}><span>P.O.L.A.R. INTRO TRANSMISSION</span><span>01 // VERIFIED</span></div>
          </div>
        </div>
      </section>

      <section className={styles.access} id="access">
        <div className={styles.accessVisual}>
          <Image src="/brand/approved/BPEI_POLAR_TECH_INTERFACE_HD.png" alt="P.O.L.A.R. customer access interface" fill sizes="(max-width: 900px) 100vw, 46vw" />
        </div>
        {access}
      </section>
    </main>
  );
}
