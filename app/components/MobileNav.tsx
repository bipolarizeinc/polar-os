"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./MobileNav.module.css";
import { flagships } from "../brand-data";

const links = [
  ["Home", "/"],
  ["Divisions", "/divisions"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  const close = () => setOpen(false);

  return (
    <div
      className={styles.root}
      onKeyDown={(event) => {
        if (!open || event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        close();
        toggleRef.current?.focus();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className={styles.toggle}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>
      <div id="mobile-navigation" inert={!open} className={styles.panel} data-open={open ? "true" : "false"}>
        <nav aria-label="Mobile navigation">
          <Link href="/" onClick={close}>Home</Link>
          <Link href="/flagships/blueprint" onClick={close}>Build Your Business · $499</Link>
          <Link href="/etsa" onClick={close}>ETSA™ · Discover Your Potential</Link>
          <Link href="/etsa#employers" onClick={close}>Employer Solutions</Link>
          <Link href="/shop#individual" onClick={close}>Shop Individual Services</Link>
          <span className={styles.groupLabel}>OUR METHOD // FIVE-STAGE BUILD PATH</span>
          {flagships.map((item)=><Link className={styles.subLink} key={item.slug} href={`/flagships/${item.slug}`} onClick={close}><small>{item.step}</small>{item.shortName}</Link>)}
          {links.slice(1).map(([label, href]) => (
            <Link key={`${label}-${href}`} href={href} onClick={close}>{label}</Link>
          ))}
          <Link href="/platforms" onClick={close}>Platforms</Link>
          <Link href="/command-center" onClick={close}>Recover Blueprint</Link>
          <Link href="/shop" onClick={close}>Services & Pricing</Link>
          <Link href="/services" onClick={close}>Division Capabilities</Link>
          <Link href="/intake/start" className={styles.cta} onClick={close}>
            TELL US ABOUT YOUR THING
          </Link>
          <Link href="/portal" className={styles.clientLink} onClick={close}>
            CLIENT LOGIN
          </Link>
        </nav>
      </div>
    </div>
  );
}
