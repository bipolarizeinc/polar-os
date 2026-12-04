"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { intakeReceiptStatus } from "../../lib/intake-receipt";
import { intakeDisplayService } from "../../lib/intake-labels";
import styles from "../intake.module.css";

type Analysis = {
  routingRationale: string;
  clarityScore: number;
  readinessScore: number;
  contradictionFlags: string[];
  risks: string[];
  priorities: string[];
  blueprintBrief: {
    concept: string;
    audience: string;
    problem: string;
    outcome: string;
    immediateNextStep: string;
  };
};

type Result = {
  extractionId: string;
  intakeMode?: "quick" | "full";
  recoveryToken?: string;
  recommendedModule: string;
  analysis?: Analysis;
  persisted: true;
};

type IntakeContext = { division: string; service: string; source: string };

const fields = [
  ["thing", "WHAT IS YOUR THING?", "Describe the idea, business, invention, project, problem, or transformation."],
  ["audience", "WHO IS IT FOR?", "Who needs it, uses it, buys it, or benefits from it?"],
  ["problem", "WHAT PROBLEM DOES IT SOLVE?", "What is broken, missing, inefficient, misunderstood, or ready to change?"],
  ["blocker", "WHAT IS BLOCKING IT RIGHT NOW?", "Name the confusion, risk, missing structure, resources, technology, funding, or bottleneck."],
  ["desiredOutcome", "WHAT SHOULD IT BECOME?", "Describe the functional outcome, business model, revenue goal, impact, or future."],
  ["existingAssets", "WHAT ALREADY EXISTS?", "Research, documents, prototypes, websites, branding, systems, partners, or prior work."],
  ["requestedHelp", "WHAT KIND OF WORK ARE YOU LOOKING FOR?", "It is completely acceptable to be unsure."],
  ["constraints", "TIMELINE, BUDGET, OR CONSTRAINTS", "Deadlines, budget range, legal concerns, confidentiality needs, or non-negotiables."],
  ["additionalContext", "ANYTHING ELSE POLAR SHOULD KNOW?", "Contradictions, context, history, or details that do not fit neatly anywhere else."],
] as const;

export default function IntakePage() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [context, setContext] = useState<IntakeContext>({ division: "", service: "", source: "" });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setContext({
      division: params.get("division") ?? "",
      service: params.get("service") ?? "",
      source: params.get("source") ?? "",
    });
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const data = Object.fromEntries(new FormData(event.currentTarget).entries());
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await response.json().catch(() => ({}));

      const receipt = intakeReceiptStatus(response.status, body);
      if (receipt !== "received") {
        if (receipt === "not-sent") {
          setError("Your intake was not sent to BPEI. Your answers are still here. Try again without reloading the page.");
        } else if (receipt === "invalid") {
          setError("Your intake was not sent. Check the required fields and try again. Your answers are still here.");
        } else {
          setError("We couldn’t confirm your intake was received. Your answers are still here. If the problem persists, contact BPEI before trying again.");
        }
        return;
      }

      setResult(body as Result);
    } catch {
      setError("We couldn’t confirm your intake was received. Check your connection without reloading; your answers are still here.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <main className={styles.shell}>
        <section className={styles.confirmation}>
          <p className={styles.status}>INTAKE RECEIVED</p>
          <h1>{result.extractionId}</h1>
          <p>First-pass routing: <strong>{result.recommendedModule}</strong></p>
          {result.intakeMode === "quick" && <p>This is a starting point, not the completed Blueprint or a final assessment. BPEI uses the intake to understand what you need and clarify the next step.</p>}
          <p>Your intake is saved.</p>

          {result.analysis && (
            <>
              {result.intakeMode !== "quick" && <div className={styles.identityGrid}>
                <div className={styles.question}><span>CLARITY SCORE</span><strong>{result.analysis.clarityScore}%</strong></div>
                <div className={styles.question}><span>READINESS SCORE</span><strong>{result.analysis.readinessScore}%</strong></div>
              </div>}
              <div className={styles.question}><span>ROUTING RATIONALE</span><p>{result.analysis.routingRationale}</p></div>
              <div className={styles.question}>
                <span>FIRST-PASS BLUEPRINT BRIEF</span>
                <p><strong>Concept:</strong> {result.analysis.blueprintBrief.concept}</p>
                <p><strong>Audience:</strong> {result.analysis.blueprintBrief.audience}</p>
                <p><strong>Problem:</strong> {result.analysis.blueprintBrief.problem}</p>
                <p><strong>Outcome:</strong> {result.analysis.blueprintBrief.outcome}</p>
                <p><strong>Next step:</strong> {result.analysis.blueprintBrief.immediateNextStep}</p>
              </div>
              {result.intakeMode !== "quick" && !!result.analysis.contradictionFlags.length && (
                <div className={styles.question}><span>CONTRADICTIONS REQUIRING RESOLUTION</span>{result.analysis.contradictionFlags.map((flag) => <p key={flag}>• {flag}</p>)}</div>
              )}
              <div className={styles.question}><span>POLAR PRIORITIES</span>{result.analysis.priorities.map((priority) => <p key={priority}>• {priority}</p>)}</div>
            </>
          )}

          {result.recoveryToken && (
            <div className={styles.question}>
              <span>SECURE RECOVERY TOKEN</span>
              <code>{result.recoveryToken}</code>
              <small>Save this token with your extraction ID. For security, POLAR cannot display it again.</small>
            </div>
          )}

          <div className={styles.identityGrid}>
            {result.recoveryToken && <Link href="/command-center" className={styles.button}>ENTER COMMAND CENTER</Link>}
            <Link href="/" className={styles.button}>RETURN TO POLAR OS</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.status}>P.O.L.A.R. BLUEPRINT EXTRACTION // ACTIVE</p>
        <h1>TELL US ABOUT <em>YOUR THING.</em></h1>
        <p>Start with three answers. No pitch deck needed. We’ll use this to understand your starting point. Idea Extraction is the first step of the $499 Bipolarized Blueprint™. This free intake is not a purchase. Already selected an individual service? We’ll route your request to that service.</p>
        {(context.division || context.service) && (
          <p className={styles.status}>ROUTING CONTEXT // {[context.division, intakeDisplayService(context.service)].filter(Boolean).join(" · ")}</p>
        )}
      </header>

      <form className={styles.form} onSubmit={submit}>
        <label><input type="checkbox" name="adultConfirmed" value="yes" required /> I confirm I am 18 or older.</label>
        <input type="hidden" name="requestedDivision" value={context.division} />
        <input type="hidden" name="requestedService" value={context.service} />
        <input type="hidden" name="referralSource" value={context.source} />
        <input type="hidden" name="intakeMode" value="quick" />
        <label className={styles.question}>
          <span>01 // WHAT ARE YOU BUILDING?</span>
          <small>Describe the idea, business, or project in your own words.</small>
          <textarea name="thing" required rows={3} maxLength={5000} />
        </label>
        <label className={styles.question}>
          <span>02 // WHAT’S BLOCKING YOU?</span>
          <small>Tell us what’s keeping you from the next step.</small>
          <textarea name="blocker" required rows={3} maxLength={5000} />
        </label>
        <div className={styles.identityGrid}>
          <label>03 // WHAT EMAIL SHOULD WE USE?<input name="email" type="email" required autoComplete="email" maxLength={320} /></label>
        </div>
        <details className={styles.optionalDetails}>
          <summary>Add more details (optional)</summary>
          <div className={styles.optionalFields}>
            <div className={styles.identityGrid}>
              <label>NAME<input name="founderName" autoComplete="name" maxLength={200} /></label>
              <label>COMPANY OR PROJECT<input name="companyName" maxLength={200} /></label>
            </div>
            {fields.filter(([name]) => name !== "thing" && name !== "blocker").map(([name, title, guidance]) => (
              <label className={styles.question} key={name}>
                <span>{title}</span>
                <small>{guidance}</small>
                <textarea name={name} rows={3} maxLength={5000} />
              </label>
            ))}
          </div>
        </details>

        {error && <p role="alert" className={styles.error}>{error}</p>}
        <p>We use what you send to review this request and reply about it. Share only what we need to understand the project. Do not include passwords, government IDs, payment-card data, or someone else’s private information. See our <Link href="/privacy">Privacy Policy</Link>.</p>
        <button className={styles.button} disabled={submitting} type="submit">
          {submitting ? "POLAR IS ANALYZING..." : "SEND MY STARTING POINT"}
        </button>
      </form>
    </main>
  );
}
