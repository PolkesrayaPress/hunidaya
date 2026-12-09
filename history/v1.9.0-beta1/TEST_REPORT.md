# HUN-INTEG-01 | 1.9.0-beta1 | 2026-12-09
Baseline SHA256 71de8f8b27d1df723fdd87cf810ae6c5827bf47be9096abdcd688c7f76abba9c; runtime digest 7d81ab39392a56a72e8f8e264a18f0a52100f146f5cf4fc2e0459d9f17149b7a (SHA256 canonical JSON runtime hashes/sizes sorted keys). Environment Node.js v22.16.0, Python 3.13.5. No uploaded application scripts executed other than newly authored/replaced test-store and reviewed worker in mock harness. No previous PASS counted.

| ID | AC | Method | Actual | Status | Evidence |
|---|---|---|---|---|---|
| RED01-05 | AC01-03 | Structural baseline assertions | 5 expected failures (network-first, silent save, bypass, legacy deletion, raw participant interpolation) | FAIL (baseline expected) | tests/INTEGRATION_RED_STATIC.txt |
| F01 | AC01 | Initial mock test run | 17 pass, W01 failed because mock returned same consumed Response object; fixed mock to clone as Cache API does, assertion unchanged | FAIL (harness, historical) | tests/INTEGRATION_FIRST_RUN.txt |
| S01-10 | AC02-03 | node --test tests/integration-validation.test.cjs | 10/10 helper tests, synthetic storage | PASS | tests/INTEGRATION_UNIT_RESULTS.txt |
| W01-08 | AC01 | same test command with mocked Cache API, no real browser | 8/8 worker tests | PASS | tests/INTEGRATION_UNIT_RESULTS.txt |
| static | AC01-04 | python tests/verify_integration.py [alpha3 zip] | 42/42 structure/diff/syntax checks | PASS | tests/INTEGRATION_STATIC_RESULTS.txt |
| integration | AC01-04 | Full application browser, real storage and PWA | not executed; project forbids executing untrusted source | NOT_RUN | UAT_INTEGRATION.md |
| security/domain | AC04 | independent review and lender/domain verification | no evidence | NOT_RUN | SECURITY_REVIEW.md; DOMAIN_VALIDATION.md |

60 current focused checks PASS (18 unit/mock + 42 static/syntax), 0 final failures in executed checks. Structural RED only, behavioral RED NOT_RUN; no full TDD claim. First run retained transparently. Full browser, accessibility, multi-tab, actual PWA update, domain and security review still required. No STABLE. G1 scope and baseline documented, G2 AC defined, G3 graph/risk reviewed statically, G4 scoped diff, G5 partial tests, G6 security blockers open, G7 packaging verified separately, G8 NOT_RUN. Current candidate not approved for sensitive-data pilot or deployment.
