/* eslint-disable @typescript-eslint/no-require-imports */
const test=require("node:test");
const assert=require("node:assert/strict");
const load=require("./support/load-ts.cjs")();
const {SAMPLES,LABELS,PILOT_VERSION}=load("app/lib/etsa/pilot-evidence.ts");
const {isEtsaPilotPath}=load("app/lib/etsa/pilot-path.ts");
test("each fictional example exposes a rubric, work evidence, rationale and review action for all three outcomes",()=>{
  assert.match(PILOT_VERSION,/^ETSA-PILOT-/);
  assert.equal(new Set(SAMPLES.map(sample=>sample.id)).size,2);
  for(const sample of SAMPLES){
    assert.ok(sample.criterion.length>30);
    assert.deepEqual(Array.from(new Set(sample.examples.map(example=>example.label))).sort(),Object.keys(LABELS).sort());
    for(const example of sample.examples){
      assert.ok(example.artifact.length>30&&example.rationale.length>30&&example.followup.length>30);
    }
  }
  assert.match(LABELS.INSUFFICIENT,/no negative inference/);
  assert.match(LABELS.CONTRADICTED,/not a judgment about the person/);
});
test("pilot-only telemetry exclusion works for full URLs, query strings, slash variants, and neighboring routes",()=>{
  for(const path of ["/etsa/pilot","/etsa/pilot/","/etsa/pilot?x=1","https://www.polarpaw.online/etsa/pilot#feedback","/etsa/pilot/route"]){
    assert.equal(isEtsaPilotPath(path),true,path);
  }
  for(const path of ["/","/etsa","/etsa/results","/etsa/pilot-project","https://www.polarpaw.online/?q=/etsa/pilot"]){
    assert.equal(isEtsaPilotPath(path),false,path);
  }
});
