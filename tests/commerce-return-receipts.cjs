/* eslint-disable @typescript-eslint/no-require-imports */
const assert=require("node:assert/strict");
const test=require("node:test");
const load=require("./support/load-ts.cjs");
const {intakeReceiptStatus}=load()("app/lib/intake-receipt.ts");
const id="cs_live_LiveFixtureTest";
const slug="bipolarized-blueprint";

test("a successful HTTP response without explicit persistence and a real receipt does not clear intake form",()=>{
  for(const status of [200,202]){
    assert.equal(intakeReceiptStatus(status,{persisted:false,extractionId:"FAKE",recoveryToken:"throwaway"}),"not-sent");
    for(const body of [{},{persisted:"true"},{persisted:true},{persisted:true,extractionId:" "},null]){
      assert.equal(intakeReceiptStatus(status,body),"unconfirmed");
    }
  }
  assert.equal(intakeReceiptStatus(400,{}),"invalid");
  assert.equal(intakeReceiptStatus(502,{error:"Storage request failed"}),"unconfirmed");
  assert.equal(intakeReceiptStatus(500,{persisted:true,extractionId:"FAKE"}),"unconfirmed");
  assert.equal(intakeReceiptStatus(201,{persisted:true,extractionId:"BPX-FIXTURE"}),"received");
});

function fixture({configured=true,error=false,offerMatch=true,lmode=true,matchingId=true,paymentStatus="paid"}={}){
  const calls=[];
  const resolve=load({
    "./commerce":{
      commerceCheckoutConfigured:()=>configured,
      paidServiceOffer:session=>session.payment_status==="paid"&&offerMatch?{slug}:undefined,
    },
    "./stripe":{getStripe:()=>({checkout:{sessions:{retrieve:async requested=>{
      calls.push(requested);
      if(error)throw Error("Fixture failed!");
      return {id:matchingId?id:"cs_live_other",livemode:lmode,payment_status:paymentStatus};
    }}}})}
  })("app/lib/checkout-return.ts").verifyCheckoutReturn;
  return {resolve,calls};
}
test("unverified links, malformed/duplicate input, test mode and unknown offers cannot retrieve Stripe or show fulfillment",async()=>{
  const f=fixture();
  for(const query of [{offer:slug},{offer:slug,session_id:"cs_test_Example"},{offer:slug,session_id:[id,id]},{offer:[slug],session_id:id},{offer:"no-such-service",session_id:id},{offer:slug,session_id:id+"?path"}]){
    assert.equal((await f.resolve(query)).paid,false);
  }
  assert.equal(f.calls.length,0);
});
test("checkout completion is verified only for a live matching paid catalog order",async()=>{
  for(const options of [{configured:false},{error:true},{offerMatch:false},{lmode:false},{matchingId:false},{paymentStatus:"unpaid"}]){
    assert.equal((await fixture(options).resolve({offer:slug,session_id:id})).paid,false);
  }
  const f=fixture();
  assert.equal((await f.resolve({offer:slug,session_id:id})).paid,true);
  assert.deepEqual(f.calls,[id]);
});
