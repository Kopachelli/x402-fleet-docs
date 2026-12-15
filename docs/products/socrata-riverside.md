---
name: socrata-riverside
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-riverside
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-riverside — x402 paid API

Riverside County open data (data.countyofriverside.us) curated datasets: General Parcel Locations with Land Use Codes, Animal Services --  Animal Impound Report, Open Data - Open Budget - Operating Revenues…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-riverside`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/general-parcel-locations-with-land-use-codes`

General Parcel Locations with Land Use Codes (data.countyofriverside.us)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-riverside/v1/general-parcel-locations-with-land-use-codes?limit=2`

### `GET /v1/animal-services-animal-impound-report`

Animal Services --  Animal Impound Report (data.countyofriverside.us)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-riverside/v1/animal-services-animal-impound-report?limit=2`

### `GET /v1/open-data-open-budget-operating-revenues`

Open Data - Open Budget - Operating Revenues (data.countyofriverside.us)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-riverside/v1/open-data-open-budget-operating-revenues?limit=2`

### `GET /v1/riverside-county-business-patterns`

Riverside County Business Patterns (data.countyofriverside.us)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-riverside/v1/riverside-county-business-patterns?limit=2`

### `GET /v1/inventory-of-parcels-subject-to-power-of-sale-ju`

Inventory of Parcels Subject to Power of Sale - July 1, 2016 (data.countyofriverside.us)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-riverside/v1/inventory-of-parcels-subject-to-power-of-sale-ju?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
