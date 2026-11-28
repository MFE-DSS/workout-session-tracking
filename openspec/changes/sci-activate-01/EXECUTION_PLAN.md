# SCI-ACTIVATE-01 Implementation Plan
> Executor: superpowers:executing-plans, inline. Required TDD and one independent whole-branch review.
**Goal:** Admit only an explicitly configured trusted SCI runtime to the existing QA launcher.
**Architecture:** Separate optional descriptor in QAConfig, anchored RO profile verification, existing SCI profile validator; child env reconstruction with no ambient/feature-env SCI injection.
**Spec:** BUILD_SCOPE.md and design.md.
**Tech Stack:** Python standard library, existing QA/SCI validation modules, pytest.

## Global Constraints
Only server.py and its test plus documents. Root regular0440 single-link profile, safe parents/ACL, RO mount, exact source/fingerprint/limits, non-test formal qualification. No deployed file/flag, image, DATA/APK/OTA; no SCI/domain changes.
## Review Focus
- Caller-constructed QAConfig cannot bypass descriptor provenance through feature_environment.
- Check/open races, intermediate symlinks, ACLs/hardlinks and RO mount assumptions.
- Missing/unknown descriptor keys or malformed profile never fall back to ambient env.
- Source/policy verification reuses existing validation, never trusts profile labels alone.
- Redaction and unchanged existing feature/version/ownership/supervisor behavior.

## Task 1: Explicit descriptor admission and child environment
- [ ] Add external-boundary tests for valid/absent/removed descriptor and malicious alternatives; check_scope then witness RED.
- [ ] Implement only server.py helpers/field/config binding. Verify GREEN.
- [ ] Cover root/ACL/RO/link/race/type/source/digest/test-profile rejection, existing profiles coexistence, re-admission and generic errors.
Expected: targeted suite green, unsafe inputs refused, no child launched by validate-only.

## Task 2: Verification and independent review
- [ ] Required scope tier checks, scoped broad QA suite, security and OpenSpec.
- [ ] Whole-diff independent review. Correct Important/Critical with RED→GREEN once; retain any nonblocking findings.
Expected: exact scoped diff ready for publication, native future package qualification still HOLD.

## Task 3: Delivery and closeout
- [ ] Commit/push PR, exact protectedCI, merge commit under GOV-MERGE-01.
- [ ] Verify canonicalCI, archive/closeout and ancestry-guarded own cleanup.
Expected: CLOSED+CLEANED, no new image or activation; next operation identified at actual delivered SHA.
