# HUN-FIN-02 | Regulatory reconciliation | 8 December 2026
Status: PARTIAL; technical comparison of official material, not legal or lender approval. Authority for policy: Kementerian PKP / BP Tapera; actual terms and eligibility: bank penyalur. Owner/domain reviewer approval NOT_RUN.

## FLPP rumah tapak
Primary: https://jdih.pkp.go.id/produk-hukum/kepmen-1722kptsm2026-2026 (Berlaku, 6 August 2026, supersedes 995/2021 and 689/2023); PDF https://jdih.pkp.go.id/produk-hukum/file/2026kptsmpkp1722_1786327915.pdf, Diktum KEDUA and Lampiran A/B (pp. 3, 6, 7). Extracted text read; web screenshot attempts failed for this PDF, so visual confirmation is BLOCKED. Comparison of numeric values with source code, not approval of every eligibility rule.

| Model ID | Cap Rp million | SBUM Rp million | Text reconciliation |
|---|---:|---:|---|
| jawa |166|4| matches |
| mentawai |173|4| matches |
| nt |185|4| matches |
| kalimantan |182|4| matches |
| kalimantan_khusus |185|4| matches |
| sulawesi |173|4| matches |
| kepri |173|4| matches |
| anambas |185|4| matches |
| bali_maluku |185|4| matches |
| jabodetabek |185|4| matches |
| papua |240|10| matches |

Kepmen permits up to 40 years and 5% throughout or a tiered scheme; the app models only the 5% fixed scenario. The BP Tapera product page https://www.tapera.go.id/kpr-flpp/ showed conflicting 20-year opened content and 40-year search excerpt; confirm bank-specific term, DP and age conditions. DP 1% and four MBR income pairs match the opened product page. MBR legal chain (Permen 5/2025, 11/2025, 1/2026) and special categories, including single Tapera participant, not fully reconciled. https://jdih.pkp.go.id/produk-hukum/permen-1-2026. Do not present average six-month input as bank-approved income. SBUM is not assured; model excludes it from classification; comparison assumes full SBUM addition and needs expert validation. Do not extend to apartments or all bank products.

## KPP demand side
https://jdih.pkp.go.id/produk-hukum/permen-13-2025 ; PDF https://jdih.pkp.go.id/produk-hukum/file/2025pmpkp013.pdf Art. 4 pp. 6–7, text and page images inspected. NPWP, NIB, business duration >=6 months, loan >10m and <=500m, purpose supports business, no concurrent government credit, 6% effective/year or equivalent and maximum 5-year subsidy align in scope. Longer tenor subject to lender agreement. Additional criteria (WNI, SIKP, viable business, no concurrent KUR, credit checking, collateral, single contract, etc.) require lender verification; not fully screened by app. Rates 16%/11.5% after subsidy are model assumptions, not official product offers. No parameter changed. Review exact product conditions and equivalent amortization with lender.

## Reserve policy
New educational stress case = max(0, remaining reserve)/monthly outflow if income stops, whole months rounded down. Outflow = average expense - ceased rent + new costs + maintenance + installment. Use highest modeled installment for KPP. No benchmark for adequate emergency fund imposed; classification unchanged. Does not account for unexpected costs or changing expenses, interest, future income. No expert approval. Required fixtures: no reserve, less than one month, exact boundary, incomplete input, invalid rent; current checks in tests/reserve.test.cjs. Do not use as loan decision. Full expert review and bank terms remain blockers.
