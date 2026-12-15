---
name: fdic-bankfind
category: fdic
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/fdic-bankfind
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# fdic-bankfind — x402 paid API

FDIC BankFind API: US bank institutions, locations, financials, history, summary and synthetic public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/fdic-bankfind`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/institutions`

Search FDIC-insured institutions by filters, fields, search text and pagination.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression, e.g. STALP:NY AND ACTIVE:1 |
| `fields` | string | no | Comma-separated fields, e.g. CERT,NAME,CITY,STNAME,ACTIVE |
| `search` | string | no | Full-text search string |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/institutions?filters=ACTIVE%3A1&fields=CERT%2CNAME%2CCITY%2CSTNAME%2CACTIVE&limit=5`

### `GET /v1/locations`

FDIC bank branch/location records.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression |
| `fields` | string | no | Comma-separated fields |
| `search` | string | no | Full-text search string |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/locations?filters=ACTIVE%3A1&fields=LOCATION_ID%2CCERT%2CNAME%2CCITY%2CSTALP%2CACTIVE&limit=5`

### `GET /v1/financials`

FDIC bank financial data by report date.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression, e.g. REPDTE:20241231 |
| `fields` | string | no | Comma-separated fields |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/financials?filters=REPDTE%3A20241231&fields=CERT%2CNAME%2CREPDTE%2CTOTREV&limit=5`

### `GET /v1/history`

FDIC historical institution/financial snapshots.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression, e.g. CERT:1 |
| `fields` | string | no | Comma-separated fields |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/history?filters=CERT%3A1&fields=CERT%2CNAME%2CDATE%2CASSET&limit=5`

### `GET /v1/summary`

FDIC summary institution data.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression |
| `fields` | string | no | Comma-separated fields |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/summary?filters=CERT%3A1&fields=CERT%2CNAME%2CASSET&limit=5`

### `GET /v1/sod`

FDIC synthetic/other data for institutions.

| param | type | required | description |
|---|---|---|---|
| `filters` | string | no | FDIC filter expression, e.g. REPDTE:20241231 |
| `fields` | string | no | Comma-separated fields |
| `limit` | string | no | Max rows |
| `offset` | string | no | Row offset |
| `sort_by` | string | no | Sort field |
| `sort_order` | string | no | ASC or DESC |

Example:

`GET https://specfleet.kopachelli.workers.dev/fdic-bankfind/v1/sod?filters=REPDTE%3A20241231&fields=CERT%2CNAME%2CSOD001&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
