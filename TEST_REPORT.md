# TEST REPORT | HUNIDAYA v1.6.5 CANDIDATE

Baseline SHA-256: `d1905dfcf64c07f5e2eb813147409fbc05b066a228cc12f69cb5027caf014de3`

Candidate runtime identity: `index.html` SHA-256 `05ef7206ad78d253a51cb2c76b01ff83b79e3482d2b865442c9974f8cc38d814`; exact runtime hashes in RELEASE_MANIFEST.json. Environment: Python, BeautifulSoup, Pillow, Node.js syntax check. No application script executed. Scope: README, local hero, attribution, footer and version/cache update.

| ID | Status | Actual / criteria |
|---|---|---|
| S01 | PASS | Baseline SHA-256 and CRC verified; no unsafe paths or symlinks. |
| S02 | PASS | WebP decodes at 2048 × 945; bytes identical to uploaded photo. |
| S03 | PASS | Hero source relative, width/height correct, attribution source and license links present; remote image URL removed. |
| S04 | PASS | Photo in service worker precache and version 1.6.5; previous worker logic otherwise unchanged. |
| S05 | PASS | Both public and app footers have all three exact names in order. |
| S06 | PASS | Existing inline JS identical after version-only normalization. |
| S07 | PASS | Original inline style and external CSS prefix unchanged; UX JS identical. |
| S08 | PASS | All static IDs preserved in exact order, no duplicates. |
| S09 | PASS | Manifest and icons byte-identical. |
| S10 | PASS | Security text correctly distinguishes local hero and external font. |
| S11 | PASS | README root includes 16 sections, photo and license, developer names and candidate version; local file references exist. |
| JS01 | PASS | node --check inline-1: exit 0. |
| JS02 | PASS | node --check inline-2: exit 0. |
| JS03 | PASS | node --check inline-3: exit 0. |
| JS04 | PASS | node --check inline-4: exit 0. |
| JS05 | PASS | node --check inline-5: exit 0. |
| JS06 | PASS | node --check inline-6: exit 0. |
| JS07 | PASS | node --check inline-7: exit 0. |
| JS08 | PASS | node --check inline-8: exit 0. |
| JS09 | PASS | node --check ux.js: exit 0. |
| JS10 | PASS | node --check sw.js: exit 0. |
| R01 | NOT_RUN | Actual image rendering / footer layout / light-dark / device accessibility in browser |
| R02 | NOT_RUN | HTTPS installation, cache upgrade, offline and rollback |
| R03 | NOT_RUN | Full functional regression, localStorage persistence and domain validation |
| R04 | BLOCKED | Historical 88-test suite absent from baseline |

21 scoped static/syntax PASS checks. No browser/runtime claims. Prior v1.6.4 results historical only. Final ZIP CRC, path checks and manifest verification reported externally in project checkpoint.
