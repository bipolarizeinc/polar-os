"use client";

import { useState } from "react";
import styles from "./welcome.module.css";

export function DirectedIntro() {
  const [open, setOpen] = useState(false);

  return (
    <details className={styles.directedIntro} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Watch the P.O.L.A.R. introduction</summary>
      {open && (
        <div className={styles.videoFrame}>
          <video src="/media/polar-intro.mp4" controls playsInline preload="none" aria-label="P.O.L.A.R. introduction" />
        </div>
      )}
    </details>
  );
}
