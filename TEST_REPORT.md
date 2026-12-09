# HUNIDAYA v1.9.0-RC1 | Test report

Runtime digest: `c84437fe7aaf086973a0fb698cfb6083b3e79d9086f666d5542051d622be98f8`. Baseline `512fb2484c0ce9c1276e6c07979d8a753df6df70185f563814b1f56c22d19c8d`.

42 focused checks PASS, including 8 isolated Chromium navigation configurations. Baseline desktop intentional failure 0 px gap. Candidate desktop 8 px; mobile vertical 5 px. No header overflow or underline in the tested configurations.

| ID | Check | Status |
|---|---|---|
| B01 | Baseline hash matches checkpoint | PASS |
| B02 | Runtime hash manifest matches all 26 files | PASS |
| R01 | Only expected runtime paths changed | PASS |
| R02 | Exact HTML change only hero sentence and version | PASS |
| R03 | Backup and worker only version | PASS |
| R04 | CSS appended without editing existing selectors or color tokens | PASS |
| R05 | Local hero photo, attribution and fallback intact | PASS |
| R06 | New CSS parses without errors | PASS |
| JS9 | node --check assets/action-icons.js | PASS |
| JS10 | node --check assets/backup-crypto.js | PASS |
| JS11 | node --check assets/backup-ui.js | PASS |
| JS12 | node --check assets/mentor-dashboard.js | PASS |
| JS13 | node --check assets/mentor-guard.js | PASS |
| JS14 | node --check assets/planning.js | PASS |
| JS15 | node --check assets/quiz.js | PASS |
| JS16 | node --check assets/readiness.js | PASS |
| JS17 | node --check assets/reserve.js | PASS |
| JS18 | node --check assets/test-store.js | PASS |
| JS19 | node --check assets/ux.js | PASS |
| JS20 | node --check sw.js | PASS |
| JS21 | node --check index.html script 6 | PASS |
| JS22 | node --check index.html script 7 | PASS |
| JS23 | node --check index.html script 8 | PASS |
| JS24 | node --check index.html script 9 | PASS |
| JS25 | node --check index.html script 10 | PASS |
| JS26 | node --check index.html script 11 | PASS |
| JS27 | node --check index.html script 12 | PASS |
| JS28 | node --check index.html script 13 | PASS |
| JS29 | node --check index.html script 17 | PASS |
| REFindex.html | Local references in index.html | PASS |
| REFbackup.html | Local references in backup.html | PASS |
| SW01 | Precache entries resolve and cover runtime | PASS |
| UI-360-light | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-360-dark | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-390-light | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-390-dark | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-768-light | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-768-dark | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-1440-light | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| UI-1440-dark | Five nav links: desktop gap >=8px; mobile row gap >=5px; no nav overflow/underline | PASS |
| DIST01 | All planned upload paths exist, batches <=90 | PASS |
| DIST02 | UPDATE overlay reconstructs developer runtime | PASS |

Full browser integration, Web Locks, PWA installation/upgrade/offline, actual GitHub upload, domain expert and independent security reviews: NOT_RUN. Source legacy scripts not executed. Browser test uses actual HTML/CSS, static SVG fixtures and disabled network; not a test of dynamic icon injection or live production. Candidate only; historical results are not carried forward as current PASS.
