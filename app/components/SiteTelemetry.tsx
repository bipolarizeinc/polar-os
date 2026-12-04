"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { encodePrivacyChoice, measuredPath, parsePrivacyChoice, privacyChangeEvent, privacyPreferenceKey, showPrivacyControls, type PrivacyChoice } from "../lib/site-privacy";
import styles from "./SitePrivacy.module.css";

function getChoice() {
  try {
    return parsePrivacyChoice(window.localStorage.getItem(privacyPreferenceKey));
  } catch {
    return null;
  }
}
function getServerChoice() { return undefined; }

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(privacyChangeEvent, listener);
  window.addEventListener("focus", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(privacyChangeEvent, listener);
    window.removeEventListener("focus", listener);
  };
}

let suppressMeasurementForThisPage = false;

function measurementAllowed() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !suppressMeasurementForThisPage && browser.globalPrivacyControl !== true && getChoice() === "allow";
}

function filterEvent<T extends {url: string}>(event: T): T | null {
  if (!measurementAllowed() || !measuredPath(window.location.pathname)) return null;
  const path = measuredPath(event.url);
  if (!path) return null;
  const url = new URL(path, window.location.origin).href;
  // Only the top-level public path is sent; no URL search parameters or fragments.
  return { ...event, url };
}

export function SiteTelemetry() {
  const path = usePathname();
  const choice = useSyncExternalStore(subscribe, getChoice, getServerChoice);
  const [open, setOpen] = useState(false);
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const [message, setMessage] = useState("");
  const settings = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const gpc = choice !== undefined && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  useEffect(() => { if (open) heading.current?.focus(); }, [open]);

  function save(next: PrivacyChoice) {
    if (next === "essential") suppressMeasurementForThisPage = true;
    try {
      window.localStorage.setItem(privacyPreferenceKey, encodePrivacyChoice(next));
      suppressMeasurementForThisPage = next === "essential";
      setStorageUnavailable(false);
      setMessage(next === "essential" ? "Optional measurement is off." : "Optional measurement is allowed on public pages.");
    } catch {
      suppressMeasurementForThisPage = true;
      setStorageUnavailable(true);
      setMessage("This browser could not save a choice. Optional measurement stays off.");
    }
    window.dispatchEvent(new Event(privacyChangeEvent));
    setOpen(false);
    settings.current?.focus();
  }

  if (!showPrivacyControls(path)) return null;
  const showPanel = open || (choice === null && !storageUnavailable);
  return <>
    {choice === "allow" && !gpc && !storageUnavailable && measuredPath(path) && <><Analytics beforeSend={filterEvent}/><SpeedInsights beforeSend={filterEvent}/></>}
    <nav className={styles.links} aria-label="Website policies">
      <Link href="/cookies">Cookie policy</Link>
      <Link href="/refunds">Refund information</Link>
      <Link href="/privacy-requests">Privacy requests and deletion</Link>
      <button type="button" ref={settings} aria-expanded={showPanel} aria-controls={showPanel ? "cookie-preferences" : undefined} onClick={() => setOpen(value => !value)}>Cookie settings</button>
      <span role="status" className={styles.srOnly}>{message}</span>
    </nav>
    {showPanel && <section className={styles.panel} id="cookie-preferences" aria-labelledby="cookie-preferences-title">
      <h2 id="cookie-preferences-title" ref={heading} tabIndex={-1}>Cookie preferences</h2>
      <p>Essential storage keeps sign-in and your choices working. Optional traffic and speed measurement is off unless you allow it. Your choice does not affect access or prices.</p>
      {gpc && <p>Your browser’s Global Privacy Control is keeping optional measurement off.</p>}
      <div className={styles.actions}>
        <button type="button" onClick={() => save("essential")}>Reject optional</button>
        {!gpc && <button type="button" onClick={() => save("allow")}>Allow optional</button>}
        {open && choice && <button type="button" onClick={() => { setOpen(false); settings.current?.focus(); }}>Close settings</button>}
      </div>
    </section>}
  </>;
}
