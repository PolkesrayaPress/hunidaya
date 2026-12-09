# Install/rollback | 1.8.0-alpha1
1. Preserve beta1 ZIP SHA-256 9ed938342f45a152d1a5be08009b7ae3f4e015244264666ffbd07f1b5e63ad53; isolate HTTPS staging. Synthetic data only.
2. Publish runtime together: index.html, sw.js, manifest.webmanifest, assets/ (including readiness.js/css, planning.js, reserve.js), icons/. Docs optional. No production action authorized.
3. Smoke test existing routes and #persiapan, four tools, both themes, mobile and keyboard; Rina/Compare/Goal/FLPP/KPP/mentor/test/exports and PWA offline/upgrade. Verify data retention. Do not deploy if regression occurs.
4. Restore entire beta1 runtime if regression. Close old tabs/PWA, reopen after service worker update. Do not clear origin-wide cache or localStorage. No new data schema. New tool session entries intentionally not persisted.
