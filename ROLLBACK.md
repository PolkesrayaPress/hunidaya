# Rollback v1.6.7 to v1.6.6
1. Keep baseline ZIP SHA-256 `fe556bf641c56556891c1afa8ebb1d0e8d484cde00fa5ee255c05a835a7473e1`; back up the deployed runtime. Use isolated HTTPS staging and synthetic data.
2. Restore exact v1.6.6 runtime files, in particular index.html, assets/ux.css and sw.js. Do not clear origin-wide caches or localStorage.
3. Close old tabs and installed windows; reopen after worker update and verify version, light/dark, photo, footer, routes and stored test profiles.
4. Runtime rollback not tested. No production action authorized or performed.
