# Threat model | HUN-PRIV-01
Asset: exported JSON from Mode pendamping or Uji pengguna. Boundary: user-selected file -> standalone page -> Web Crypto -> user-initiated local download. No actual user data was processed during development. No localStorage access, network API, automatic import, persistent password or plaintext preview in the new tool. Page hosting and existing service worker remain trusted; CSP is defense-in-depth, not isolation against malicious same-origin scripts or a compromised service worker/device.

Format HUNIBAK1: 8-byte ASCII magic/version, 16-byte random salt, 12-byte random IV, AES-256-GCM ciphertext and 128-bit tag; all 36 header bytes authenticated as AAD. PBKDF2-HMAC-SHA256 600,000 iterations; key non-extractable. Random per file salt and IV; no algorithm negotiation or attacker-controlled KDF costs. Limit plaintext 2 MiB, encrypted 2 MiB + 52 bytes; accept valid UTF-8 JSON with aplikasi HUNIDAYA and profil or sesi array. This is an envelope check only, not schema validation, authorship or authenticity of the original data. It restores exact bytes as a file, not app state. No deletion/overwrite. Passphrase length 12–128 Unicode code points; no normalization; strong unique passphrase remains essential. UI clears fields and revokes download URLs, not guaranteed memory erasure. Original and decrypted JSON remain sensitive. Forgotten passphrase cannot be reset by the application. Test decryption locally before relying on a backup. No compliance certification, independent cryptographic review or full runtime assurance.

| Threat | Control | Residual risk |
|---|---|---|
| Stolen encrypted file | AES-GCM, random salt/IV, password KDF | Offline guessing, length leakage |
| Wrong key/tampering | GCM authentication; no output on failure | Deliberate destruction still possible |
| Malicious large files/format | Fixed parameters, size limits before reads/KDF | Browser memory/performance not benchmarked |
| Shared device | Explicit consent, warnings, no plaintext preview | Original file, browser storage, download folder, clipboard and device remain exposed |
| Compromised origin/device | Separate page, self-only scripts, connect-src none | Malicious service worker, host or extension can bypass intent |
| Lost password | Warning and recovery verification | No reset/recovery; preserve protected originals until tested |
| Concurrent storage | Existing guard unchanged | Web Locks browser integration still BLOCKED; legacy tabs and browser without locks |

References checked 2026-12-09: MDN Web Crypto SubtleCrypto, https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto ; AES-GCM IV guidance https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams ; OWASP Password Storage Cheat Sheet https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html (PBKDF2 work factor used as a reference, not compliance claim). Prefer native crypto without new dependencies. Independent security review required before reliance on real data. No authority granted to migrate/encrypt existing localStorage or add history.
