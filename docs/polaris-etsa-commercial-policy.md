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
