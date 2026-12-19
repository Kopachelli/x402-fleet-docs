---
name: eutils
category: ncbi
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/eutils
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# eutils — x402 paid API

Use when an agent needs to search or summarize biomedical literature and gene/protein records - PubMed, Gene, Protein, SNP, Taxonomy, ClinVar, PMC - through NCBI's authoritative E-utilities rather than scraping web pages.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/eutils`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/esearch`

Search any NCBI Entrez database, returns matching IDs.

| param | type | required | description |
|---|---|---|---|
| `db` | string | no | database: pubmed, gene, protein, snp, taxonomy, clinvar, pmc, sra |
| `term` | string | no | search term e.g. diabetes or BRCA1[Gene] |
| `retmax` | string | no | max IDs (default 20) |
| `retstart` | string | no | result offset |
| `retmode` | string | no | json, xml, text |

Example:

`GET https://specfleet.kopachelli.workers.dev/eutils/v1/esearch?db=pubmed&term=diabetes&retmax=5`

### `GET /v1/esummary`

Summaries for IDs returned by esearch (comma-separated).

| param | type | required | description |
|---|---|---|---|
| `db` | string | no | database |
| `id` | string | no | comma-separated IDs |
| `retmode` | string | no | json, xml, text |

Example:

`GET https://specfleet.kopachelli.workers.dev/eutils/v1/esummary?db=pubmed&id=10025960`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
