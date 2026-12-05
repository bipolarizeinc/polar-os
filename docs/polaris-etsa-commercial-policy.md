# ETSA commercial policy — founder approved 2026-12-04

Initial assessment: USD 49 upfront, before beginning. Includes initial report. Preserve existing assessment records and valid entitlements. Existing reassessment report unlock remains unchanged pending separate policy revision. Human calibration and optional placement consent remain intact.

## Implementation acceptance criteria
- Separate initial-assessment Stripe product and price from reassessment unlock; verify correct live account, USD 4900 and tax treatment.
- Authenticate customer before checkout; bind payment to customer ID; use server-generated metadata and idempotency controls.
- Persist verified paid initial entitlement independently of assessment session. Signed webhook must validate product, amount, currency, payment status and customer binding. Handle replay, refunds and disputes.
- Enforce entitlement before initial session creation at API and database authorization layers; existing sessions grandfathered at migration cutoff, not by client claims. Review direct REST insertion policies and all response/submit endpoints.
- Checkout cancellation, delayed payment, retry and existing customer resume must be safe; no duplicate charges. Preserve existing reassessment flow.
- Test unpaid denial, successful payment, webhook replay, wrong amount/customer, refunds, cross-account access, mobile navigation, and reviewer workflow in non-production before release.
- Do not merge PR 93 until these gates are met or split unrelated changes into a separately verified release.

## Approved initial assessment refund and release gate
- Applies only to the prepaid $49 initial assessment and first report. A refund request received by BPEI before the first assessment answer is saved is eligible for a full refund. Do not change the existing reassessment report unlock or other offers.
- Tie the cutoff to the first successful durable answer write for the purchased initial assessment: set its server-side timestamp once in the same database transaction as the answer, across all permissible write paths. Reading instructions, creating a session, changing an answer, or a later session-status operation must not set or move this timestamp. Do not infer a historical cutoff from mutable response dates or status alone.
- Compare against the server-recorded receipt time of BPEI's refund request, not when staff opens it. Test no answer, just before and after first save, a changed answer, concurrent/retried writes, rollback/failure, cross-account binding, and preexisting records separately. Keep an auditable manual review path when the cutoff cannot be established.
- Keep the public refund page labeled upcoming until the upfront checkout and its fulfillment are verified live. This documentation does not enable checkout, automate a refund, or certify implementation.
