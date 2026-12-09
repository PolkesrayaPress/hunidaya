# HUN-PRIV-01 | v1.9.0-alpha2
STANDARD; baseline 1.9.0-alpha1, SHA256 d9651eba900c1a6b08704fdc7e7917159fd704617c18c0828a71a65b5d040434.
AC01: user selects export JSON (aplikasi HUNIDAYA, profil or sesi array); valid UTF-8, 1..2 MiB; encrypt original bytes with explicit consent and confirmed passphrase >=12 characters (max 128); no automatic access to stored data.
AC02: decrypt valid versioned backup to original bytes, only user-selected file; require explicit consent; no automatic import, overwrite or deletion. Wrong password, modified/truncated/oversize/unknown version rejected; no plaintext on failure.
AC03: standalone local-only page, strict CSP, no external resources/network, storage, autofetch or plaintext preview; clear password and reset output, explicit download. No claim of secure erasure or protection against malicious device/origin.
AC04: link from existing security view, local precache; preserve existing CSS/JS, domain, data schema, URLs, hero, footer, quiz; version labels updated.
AC05: unit tests on new code, negative fixtures, isolated browser when possible, syntax and diff, CRC/hash; README, threat model, install/rollback. Full PWA and integration mandatory before stable; no sensitive real data, migration, deployment or automatic restore. Required gates G1,G2,G3,G4,G5,G6,G7,G8; candidate only if missing runtime.
