---
name: nvd
category: security
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nvd
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# nvd — x402 paid API

NIST National Vulnerability Database CVE search API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nvd`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/cves`

Search NVD CVEs by keyword, CVE ID, or date range.

| param | type | required | description |
|---|---|---|---|
| `keywordSearch` | string | no | Keyword to search CVE descriptions |
| `cveId` | string | no | Exact CVE ID, e.g. CVE-2021-44228 |
| `resultsPerPage` | string | no | Results per page, default 20 |
| `startIndex` | string | no | Pagination offset |
| `pubStartDate` | string | no | Published start date, ISO 8601 |
| `pubEndDate` | string | no | Published end date, ISO 8601 |

Example:

`GET https://specfleet.kopachelli.workers.dev/nvd/v1/cves?keywordSearch=openssl&resultsPerPage=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
