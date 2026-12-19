---
name: socrata-ramseycounty
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-ramseycounty
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-ramseycounty — x402 paid API

Ramsey County (St. Paul) open data (data.ramseycountymn.gov) curated datasets: Tax Valuation by Parcel Data, Housing Data by Type and Census Data [Archived], Family Shelter Data…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-ramseycounty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/tax-valuation-by-parcel-data`

Tax Valuation by Parcel Data (data.ramseycountymn.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ramseycounty/v1/tax-valuation-by-parcel-data?limit=2`

### `GET /v1/housing-data-by-type-and-census-data-archived`

Housing Data by Type and Census Data [Archived] (data.ramseycountymn.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ramseycounty/v1/housing-data-by-type-and-census-data-archived?limit=2`

### `GET /v1/family-shelter-data`

Family Shelter Data (data.ramseycountymn.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ramseycounty/v1/family-shelter-data?limit=2`

### `GET /v1/pre-demolition-hazardous-waste-removal-data`

Pre-demolition Hazardous Waste Removal Data (data.ramseycountymn.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ramseycounty/v1/pre-demolition-hazardous-waste-removal-data?limit=2`

### `GET /v1/operating-budget-revenue-data`

Operating Budget Revenue Data (data.ramseycountymn.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ramseycounty/v1/operating-budget-revenue-data?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
