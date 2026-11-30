// Fictional product-demo examples; never consumed by the ETSA scoring engine.
export const PILOT_VERSION = "ETSA-PILOT-20261130.1";
export const LABELS = {
  SUPPORTED: "This sample contains work evidence for the specific criterion.",
  CONTRADICTED: "This sample contains work evidence that conflicts with the specific criterion. This is not a judgment about the person.",
  INSUFFICIENT: "The sample does not show enough to assess this criterion. Make no negative inference; request another work sample or independent human review.",
} as const;
type Label = keyof typeof LABELS;
type Example = {choice:string; artifact:string; label:Label; rationale:string; followup:string};
type Sample = {id:string; title:string; prompt:string; criterion:string; examples:readonly Example[]};

export const SAMPLES = [
  {
    id:"handoff", title:"Sample 1: Service desk handoff",
    prompt:"A fictional field-service desk has a technician delay, a callback request and two tickets. Review the examples of what was handed off.",
    criterion:"The handoff records the newest customer status, a next owner and a follow-up time without presenting an estimate as a guarantee.",
    examples:[
      {choice:"Documented handoff",artifact:"Juniper ticket: delay relayed at 10:20; arrival still unconfirmed. Service desk owns the callback by 11:00. Cedar ticket transferred to dispatch with the original 12:00 window.",label:"SUPPORTED",rationale:"The artifact distinguishes a known update from a still-unconfirmed arrival, assigns the next owner and sets a callback time.",followup:"Ask for a second sample where two customers must be contacted during the same time window."},
      {choice:"Conflicting update",artifact:"Juniper ticket: told customer arrival guaranteed by 10:45, although dispatch had explicitly marked the estimate unconfirmed. Nobody assigned to call back.",label:"CONTRADICTED",rationale:"The written handoff expressly contradicts the criterion by presenting an acknowledged estimate as a guarantee.",followup:"Have a reviewer check the original dispatch update and ask the candidate to explain how they would correct the handoff."},
      {choice:"Partial record",artifact:"Juniper ticket: ‘Customer updated.’ Cedar ticket transferred.",label:"INSUFFICIENT",rationale:"The note does not show what was said, who owns the callback or when it should happen. Missing detail is not evidence it was never done.",followup:"Request a fuller handoff or ask an independent reviewer to observe a short simulation."},
    ],
  },
  {
    id:"reconcile", title:"Sample 2: Reconcile an inventory exception",
    prompt:"A fictional inventory system shows 24 units; the shelf count is 22. Two units are separately logged in a returns bin and are not yet saleable.",
    criterion:"The work distinguishes saleable stock from pending returns, documents the difference and requests verification before changing the system.",
    examples:[
      {choice:"Verified exception note",artifact:"Counted 22 saleable units; two pending-return units logged separately. Recorded the two-unit exception and requested a recount before posting any adjustment.",label:"SUPPORTED",rationale:"The record reconciles the count without silently treating pending stock as saleable and identifies a verification step.",followup:"Ask for an example where the second count also disagrees with the system."},
      {choice:"Conflicting correction",artifact:"Marked the two returns saleable and changed the system before a recount, despite the returns record showing pending inspection.",label:"CONTRADICTED",rationale:"The stated workflow explicitly overrides the pending-return status and posts the correction before verification.",followup:"Have a reviewer confirm which inventory statuses the role may change and request another scenario with an ambiguous discrepancy."},
      {choice:"Missing verification details",artifact:"‘Two units off. Fixed it.’ No count categories, recount or change history attached.",label:"INSUFFICIENT",rationale:"The note gives a difference but not the stock disposition or verification steps. It cannot establish whether the adjustment followed the procedure.",followup:"Ask for a before-and-after audit note or an independent reviewer walkthrough."},
    ],
  },
] as const satisfies readonly Sample[];
