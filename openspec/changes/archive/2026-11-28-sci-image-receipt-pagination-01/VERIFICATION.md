# Verification receipt
Parent: d2d2613d424f62610b5ffac3e66bb829ff9e72e6. Tier ISOLATED; no local full sweep.
RED: exact-size oversized external response refused by original single-page verifier; private RED.log.
GREEN targeted: 89 tests, including independent page/projection/aggregate boundaries, 20×2 pages, last-page requirement, ordering, malformed/changed/incomplete evidence, authority/state rejection, monotonic and blocked-read deadlines, custody/workflow/attempt bindings.
Ruff changed files PASS; budget260 <=548; spec protocol and OpenSpec strict PASS. Bandit required medium/high threshold PASS (three pre-existing low subprocess findings outside changed logic); Gitleaks changed source no leak; Git whitespace PASS.
Scoped broad: 513/513 PASS in 70.28s on the final product diff. Whole-branch independent review and RED→GREEN fixes recorded separately.
No product/image-source fallback; no new cloud build or QA activation. Verifier source will differ from the fixed image source513e16cb; this is deliberate and independently pinned.
