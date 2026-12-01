# FENETRE-QA-ATTEST-01 final independent code review

**Verdict — approved for protected CI.** The reviewed changes resolve the prior file acquisition blocker and document the mount-order contract. No critical or important code findings remain.

The review covers the complete uncommitted diff against `0d3f9fdc41c31e3071309b448108d106d777892a`, including the two observers, their two test modules, the registry delta and the associated OpenSpec change.

| Reviewed file | SHA-256 |
|---|---|
| deploy/qa/observe_ovh.py | `f2de5e771636cdbc311fb187f4c2c8f67105aecfdd4e20dcd5c308815a783a75` |
| tools/qa_delivery/ovh_observation.py | `530ebf04d56f6cce98a5c895b4149b664a8423f2753e498174e76e5059a00bc1` |
| tests/test_qa_delivery_ovh_observation.py | `e4129445cb847028b98fd3195c2bfaf6d5223802ea08a05457ea27d377020d32` |
| tests/test_qa_delivery_shared_host.py | `7da024b810fbc1dee4781893078b45de66f38cc1ca3c3fbf312808fd41984161` |

## Critical finding resolved

`deploy/qa/observe_ovh.py:324` selects fixed mount roots and profile digest for the validated policy version. The v4 file reads use the authorized config and profile volumes. The v3 branch retains its original volume names and hashes. The paired test at `tests/test_qa_delivery_shared_host.py:307` now calls the real acquisition function and asserts both generation-specific roots, leaves, digests, owners, groups and modes at the I/O boundary. The complementary test at line 411 exercises actual local file descriptors and hashes for both generations using synthetic bytes. Its fixture substitutes the private artifact digests solely for this file-reading test.

## Important finding resolved

Both policy validators require the declared canonical order. The collector verifies the raw Docker paths, actual mount count, identities and Boolean access modes. It can therefore emit the policy-ordered receipt regardless of Docker enumeration order. The design documents this interpretation and the new test at `tests/test_qa_delivery_ovh_observation.py:1147` covers both generations.

## Minor finding deferred

A direct call to either v4 policy validator with a missing source field can still raise `KeyError`. See `tools/qa_delivery/ovh_observation.py:118` and `deploy/qa/observe_ovh.py:106`. The client and collector entry points catch the exception and refuse the request. This affects the helper's error form only.

## Verification and limits

The independent reviewer ran the scope classifier, which selected ISOLATED, and reran both complete targeted modules. All 247 cases passed. The review-fix RED log records 14 failures before the fix. The final targeted suite covers version matching, partial-identity downgrade, pinned acquisition, permission and type checks, preserved null health, independent HTTPS and before/after freshness. The tracked diff passed `git diff --check`.

The final scoped broad run was still in progress at review time. Protected CI on the final commit, host-specific ACL and Docker behavior, and live OVH attestation remain outside this code-review verdict. Testing used synthetic inputs and made no remote runtime calls.
