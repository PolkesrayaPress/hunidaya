# Rollback v1.6.5 to v1.6.4
1. Keep the original v1.6.4 ZIP (SHA-256 `d1905dfcf64c07f5e2eb813147409fbc05b066a228cc12f69cb5027caf014de3`) and back up actual deployed runtime. Test only in isolated staging with synthetic data; obtain authorization before production actions.
2. Replace runtime with exact v1.6.4 files (index.html, sw.js, manifest, icons and assets). The new Housing.webp may remain unused. Note that v1.6.4 uses an external photo reference and SVG fallback.
3. Close all HUNIDAYA tabs/windows; reopen, verify version, worker activation, five steps, themes, and mentor/research data. Do not clear entire origin caches or localStorage. Export sensitive data only with permission and protect any exported file.
4. If rollback fails, stop and document the issue. Avoid v1.6.2's broad cache-deletion worker. Actual rollback not yet verified.
