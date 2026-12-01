# FENETRE-QA-ATTEST-01 Implementation Plan
> Execution: superpowers:executing-plans, inline, final independent whole-diff review.
**Goal:** additive closed v4 attestation preserving complete v2/v3 behavior.
**Architecture:** same two observers, explicit version-bound dispatch and exact pins; inherited strict v3 controls.
**Spec:** BUILD_AMENDMENT.md and AUTHORIZATION.json.
**Global Constraints:** exactly four code/test paths; no operational apply, SCI, candidate.json or release changes.
**Review Focus:** policy/request/record mismatch; downgrade through any partial tuple; type coercion in mounts/files; health provenance and independent HTTPS; all v2/v3 negative behavior.

## Task 1: Paired v4 contract
Files: four exact AUTHORIZATION.json paths.
Consumes: canonical v2/v3 fixture/projection APIs. Produces: v4 policy/request/observation admission and refusals.
- [x] Add v4 fixtures and real pure projection/client tests, strict tuple/type/permission/version/health/time negatives.
- [x] check_scope before tests; targeted baseline v2/v3, then new positive v4 must fail for unsupported policy.
- [x] Implement closed v4 pin validator inheriting existing strict v3 guards, version-specific matching, observation acquisition and downgrade protection.
- [x] Targeted GREEN with v2/v3 and negative v4 tests unchanged.

## Task 2: Governed delivery
- [ ] check_scope and prescribed tier; scoped broad REL03 consumers, Ruff/budget/Bandit/Gitleaks, strict OpenSpec/protocol.
- [ ] Independent whole-diff review, fix applicable blocking issues with RED/GREEN.
- [ ] Commit/push/PR under recorded GO, exact protected CI, merge commit with HEAD guard.
- [ ] Canonical CI, archive and closeout; preserve hashes/RED/GREEN/review/OPS proposal and clean only this scope after ancestry checks.

Pre-flight: Task1 produces version-bound observers; Task2 tests the exact same four-path HEAD. No remote runtime invocation required or authorized.

## Amendement CI autorisé — date du1décembre2026
Seul fichier additionnel : tests/test_train1d_epistemic_convergence.py. Ancienne garde regex confond la date01/12/2026 avec un compteur ; preuve CI et parent0d conservée. Ajouter huit témoins RED, appliquer le patch exact, module et broad ciblés, revue additionnelle puis CI du nouveau HEAD entier. Aucun autre fichier produit ni autorité opérationnelle ajoutée.
