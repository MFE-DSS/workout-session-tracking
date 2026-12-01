# Additive closed v4 runtime attestation

## Why
The qualified source0d3f9fd/imageb1163487 cannot be admitted by the old closed v3 tuple. Its refusal is correct and preserved. A new explicit authority is required before a later separately authorized QA operation.

## What Changes
Only the two observer modules and their two tests listed in AUTHORIZATION.json, plus this governance. Add closed policy/request/observation4.0.0, inheriting all strict v3 guards and preserving v2/v3 pins and refusal semantics. No candidate.json positive attestation before live observation.

## Brainstorming / Options / Risques / Choix retenu
Replacing v3 pins would break rollback; accepting free tuples would expand trust. The operator approved an additive exact v4 tuple, reusing strict guards. Main risks: downgrade, missing health becoming healthy, version mixing, substituted files and false prospective attestation. Explicit negative tests and independent review cover these boundaries.

## Non-goals
No OVH, root acts, QA volume/container changes, SCI, backend, mobile, new image, APK/OTA, migrations or personal data.
