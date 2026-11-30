"use client";

import { useState } from "react";
import { LABELS, SAMPLES } from "../../lib/etsa/pilot-evidence";
import styles from "./pilot.module.css";

export function PilotWalkthrough(){
  return <div className={styles.examples}>{SAMPLES.map(sample=><SampleWalkthrough key={sample.id} sample={sample}/>)}</div>;
}

function SampleWalkthrough({sample}:{sample:(typeof SAMPLES)[number]}){
  const [selected,setSelected]=useState<number|null>(null);
  const example=selected===null?null:sample.examples[selected];
  return <section className={styles.sample} aria-labelledby={`${sample.id}-title`}>
    <h2 id={`${sample.id}-title`}>{sample.title}</h2>
    <p>{sample.prompt}</p>
    <p><strong>Criterion:</strong> {sample.criterion}</p>
    <fieldset>
      <legend>Choose a fictional example</legend>
      {sample.examples.map((item,index)=><label key={item.choice}><input type="radio" name={sample.id} checked={selected===index} onChange={()=>setSelected(index)}/>{item.choice}</label>)}
    </fieldset>
    <div aria-live="polite">
      {example&&<div className={styles.finding}>
        <p className={styles.tag}>{example.label}</p>
        <p>{LABELS[example.label]}</p>
        <dl>
          <dt>Work evidence</dt><dd>{example.artifact}</dd>
          <dt>Why this label</dt><dd>{example.rationale}</dd>
          <dt>What a reviewer could do next</dt><dd>{example.followup}</dd>
        </dl>
        <button type="button" className={styles.reset} onClick={()=>setSelected(null)}>Reset this sample</button>
      </div>}
    </div>
  </section>;
}
