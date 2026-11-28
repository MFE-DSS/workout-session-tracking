# Execution ledger
- Setup: fresh canonical d2d2613d, clean isolated branch; mandate and exact scope recorded before product edits. User selected autonomous inline execution.
- RED: external 20-check response above 65,536 bytes refused by original get; saved RED.log. check_scope ISOLATED. Implementing bounded complete scans without weakening the predicate.
- GREEN: original suite 79/79; scoped QA broad 503/503, no full sweep.
- Independent review: no Critical, three Important (trickling/decompressed responses, false-green cap tests, strict malformed JSON), one Minor exact served-byte witness. All in-scope findings enter one correction pass. RED review witnesses: seven failures saved REVIEW_RED.log.
- Final: Ruling: absolute deadline uses an exclusive POSIX main-thread timer; other execution contexts or pre-existing timers refuse conservatively — HTTPX inactivity timeouts cannot bound trickling/header reads; current Mac/Linux acquisition CLI is compatible — cost if wrong: acquisition HOLD in unsupported embedding, never weakened verification.
- Final: fixed HTTP read deadline, decompression admission, strict constants and cap test independence — raw chunk/encoding/blocked-header and blocked-body witnesses RED→GREEN; 87/87 targeted at correction point. Exact served 66,278 bytes preserved. RecursionError normalized. No deferred review findings.
- Final verification: 89 targeted and 513 broad PASS; Ruff/budget/Bandit-ll/spec/OpenSpec strict/whitespace PASS. Independent findings corrected; no unrelated files touched.
