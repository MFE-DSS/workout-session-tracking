# Closed version-four observer

The exact tuple and proposed mount names are those in BUILD_AMENDMENT.md. validate_policy dispatches on explicit version; client and collector must agree on request, policy and observation. v4 uses the same strict file, UID/GID, resource, absent-Health, freshness, HTTPS and root-authority validations as v3. New authority constants cannot be supplied by HTTP/SSH requests. v2/v3 remain directly usable for rollback. observe_ovh prevents fallback to older contracts whenever any closed new-tuple identity is selected.

The future collector file hash is an output of delivery, not permission to install it. A live v4 receipt is not produced by these synthetic tests. candidate.json remains unchanged.

## Ordered policy and canonical receipt
The closed policy list and emitted receipt keep the approved ordered mappings. Docker enumeration order is not authority: complete observed mount objects are compared by destination, including count, names, source paths and RW/type fields. Reordered Docker enumeration is accepted; reordered policy is refused. This preserves the existing v3 comparison, avoids a stochastic refusal from Docker ordering, and does not add an admitted mount. Both generations have explicit tests.

## Review fix
The real attest_files acquisition now selects generation-specific constant mount roots and profile digest. The paired collect test invokes this function with only lower-level external I/O doubles; a real FD/bytes test runs under both generations. Old v3 roots cannot substitute for v4. Initial review RED14FAIL/20PASS retained.
