# release/image-receipt Specification

## Purpose
Acquire complete, bounded GitHub check evidence for the exact source of an existing image. Preserve provenance and required-check authority while refusing incomplete, changing or oversized evidence without a parent-source fallback.

## Requirements

### Requirement: Complete bounded image-source check evidence
The image receipt verifier SHALL read every check on the exact image source in two complete bounded scans, compare IDs and authority fields independently of order, and retain the existing required-check predicate. Equality SHALL NOT be represented as an atomic API snapshot.

#### Scenario: Legitimate complete check evidence exceeds the old single-response cap
- **WHEN** 20 unchanged checks span four pages and each page and cumulative scan budgets are admitted
- **THEN** the verifier validates every page twice and applies the unchanged exact-HEAD success predicate, including requirements on the final page

#### Scenario: Incomplete or changing evidence
- **WHEN** totals, IDs or authority fields differ, a page is missing or malformed, or a byte/count/time budget is exceeded
- **THEN** the verifier refuses provenance without parent fallback or a new image build
