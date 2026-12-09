# TEST_REPORT | HUN-FIN-01 | 1.7.0-alpha1
Baseline SHA-256: 6cb3fab21d38bc823fa68469b53d3d1c9049bc441d231e763fc4c0b471f591eb. Final candidate runtime hashes: RELEASE_MANIFEST.json. Date 2026-12-08.

| AC | Evidence and method | Result | Limit |
|---|---|---|---|
| AC1 | T01–05 node --test, synthetic paired rows and known payment; S02–03 diff; UI text static | 5 unit PASS; STATIC integration | Existing evaluate/classify not executed; paired result is information only |
| AC2 | T12–14 isolated new module using mock engine, UI01–04 on extracted HTML panels | 3 unit PASS; 4 fixture PASS | Real engine integration NOT_RUN |
| AC3 | T06–11 isolated new module; UI05–06 | 6 unit PASS; 2 fixture PASS | No savings/inflation prediction, user usability NOT_RUN |
| AC4 | S04–14 exact diff, ID counts, cache paths; UI07 light/dark 390px; UI08 reset | 11 static checks PASS; 3 fixture checks PASS | Full browser, PWA and upgrade NOT_RUN |
| AC5 | S01 baseline, JS01–12 node --check, ZIP CRC/hash | Syntax/structural verification | Full application and official domain approval NOT_RUN |

Actual execution: node 22, Python sandbox, Chromium headless Playwright. `tests/UNIT_RESULTS.txt` 14 unit PASS, `tests/STATIC_RESULTS.json` 26 deterministic diff/syntax checks PASS, `tests/UI_RESULTS.txt` 9 fixture assertions PASS. Isolated UI fixture contains only the two new panels and CSS, mock engine, authored module; no legacy script executed, no network. TDD RED NOT_RUN. All tests use synthetic data. Package evidence is structural, not full regression. No independent audit. Historic 88 tests BLOCKED (suite not present). Domain gate: initial official landing-page checks only, no full reconciliation or expert review. Release CANDIDATE only; production version unknown, no deployment.
