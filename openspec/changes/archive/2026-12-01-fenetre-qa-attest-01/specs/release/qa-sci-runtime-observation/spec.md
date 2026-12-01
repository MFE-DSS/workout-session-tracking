## ADDED Requirements

### Requirement: Admit only the exact version-four operational tuple
The observer client and host collector SHALL support policy/request/observation4.0.0 exclusively for the source, image, configuration, profile and three mounts pinned in FENETRE-QA-ATTEST-01 BUILD_AMENDMENT.md. All version-three file, resource, identity, network, freshness and independent HTTPS guards SHALL apply unchanged. v2 and v3 SHALL retain their complete policies, refusals and rollback usability.

#### Scenario: Exact prospective version-four synthetic proof
- **WHEN** a synthetic paired collector/client proof matches every closed v4 authority and independent check
- **THEN** the contract accepts the synthetic proof without declaring the actual QA deployed or attested

#### Scenario: Divergence or downgrade
- **WHEN** any authority, permission, health, timestamp, identity or version differs, including an old request for the new tuple
- **THEN** admission fails without changing v2/v3 or falling back to another contract

#### Scenario: Health absent
- **WHEN** State.Health is absent or null
- **THEN** no healthy status is invented and v4 requires explicit null provenance plus independent HTTPS and operational checks before admission

#### Scenario: Technical authorization only
- **WHEN** code and tests pass all delivery gates
- **THEN** no collector is installed, no root act changes and no QA, SCI, DATA or release operation occurs without separate authority
