# Test report | HUNIDAYA 1.9.0-alpha2 Privacy Hardening CANDIDATE
Batch HUN-PRIV-01, 2026-12-09. Tests use synthetic files only. Candidate runtime digest and evidence hashes in RELEASE_MANIFEST.json. Test IDs and criteria in SPEC_v1.9.0-alpha2.md and tests/backup.test.cjs, tests/verify_backup.py, tests/backup_browser.py. Environment: Node.js v22.16.0, Python sandbox, Chromium/Playwright. Previous results historical only.

| AC | Method | Actual | Status | Evidence |
|---|---|---|---|---|
| AC01/02 | node --test tests/backup.test.cjs | 12/12; byte-identical recovery, random salt/IV, wrong key, tamper, header/IV, truncated, bad JSON, size, password, Unicode | PASS | tests/BACKUP_UNIT_RESULTS.txt |
| AC03/04 | python tests/verify_backup.py | 31/31 structural/syntax assertions, baseline/asset preservation, CSP declaration, no network/storage calls, no auto download | PASS (criteria static only) | tests/BACKUP_STATIC_RESULTS.txt |
| AC03/04 | python tests/backup_browser.py | navigation ERR_BLOCKED_BY_ADMINISTRATOR before test assertions | BLOCKED | tests/BACKUP_BROWSER_RESULTS.txt |
| AC04 | main app integration, PWA offline/upgrade, two-tab UAT | not executed | NOT_RUN | ROLLBACK.md |
| AC05 | archive reopen, CRC, path and manifest hashes | checked at packaging | PASS if verified in packaging ledger | external checkpoint |
| AC05 | independent security review, financial domain validation | not executed | NOT_RUN | THREAT_MODEL_BACKUP.md |

Total 43 executed assertions/tests passed (12 unit, 31 structural/syntax), no runtime claim beyond unit tests. RED log demonstrates missing module only; behavioral RED NOT_RUN. Browser fixture did not execute new UI due to administrator policy. Do not rely on the candidate as the sole copy of real user data. Release gates G5/G6/G8 remain open. No deployment or migration approval.
