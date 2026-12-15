---
name: socrata-collegestation
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-collegestation
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-collegestation — x402 paid API

College Station open data (data.cstx.gov) curated datasets: City of College Station Outstanding Debt Obligations (Tax backed and Business Debt), Open Budget Revenue - Current Year Totals, City of College Station - Business Type Debt Obligations…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-collegestation`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/city-of-college-station-outstanding-debt-obligat`

City of College Station Outstanding Debt Obligations (Tax backed and Business Debt) (data.cstx.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-collegestation/v1/city-of-college-station-outstanding-debt-obligat?limit=2`

### `GET /v1/open-budget-revenue-current-year-totals`

Open Budget Revenue - Current Year Totals (data.cstx.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-collegestation/v1/open-budget-revenue-current-year-totals?limit=2`

### `GET /v1/city-of-college-station-business-type-debt-oblig`

City of College Station - Business Type Debt Obligations (data.cstx.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-collegestation/v1/city-of-college-station-business-type-debt-oblig?limit=2`

### `GET /v1/permit-inspections-master-dataset`

Permit Inspections - Master Dataset (data.cstx.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-collegestation/v1/permit-inspections-master-dataset?limit=2`

### `GET /v1/open-budget-expenditures-master-dataset`

Open Budget Expenditures - Master Dataset (data.cstx.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-collegestation/v1/open-budget-expenditures-master-dataset?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
