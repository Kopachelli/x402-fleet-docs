---
name: socrata-santaclaracounty
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-santaclaracounty — x402 paid API

Santa Clara County open data (data.sccgov.org) curated datasets: SCC_DEH_Food_Data_BUSINESS, SCC_DEH_Food_Data_INSPECTIONS, Senior Dining Café Program Food Assistance…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/scc-deh-food-data-business`

SCC_DEH_Food_Data_BUSINESS (data.sccgov.org)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty/v1/scc-deh-food-data-business?limit=2`

### `GET /v1/scc-deh-food-data-inspections`

SCC_DEH_Food_Data_INSPECTIONS (data.sccgov.org)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty/v1/scc-deh-food-data-inspections?limit=2`

### `GET /v1/senior-dining-caf-program-food-assistance`

Senior Dining Café Program Food Assistance (data.sccgov.org)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty/v1/senior-dining-caf-program-food-assistance?limit=2`

### `GET /v1/food-facility-inspection-data-2017`

Food Facility Inspection Data 2017 (data.sccgov.org)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty/v1/food-facility-inspection-data-2017?limit=2`

### `GET /v1/food-facility-inspection-data-2020`

Food Facility Inspection Data 2020 (data.sccgov.org)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-santaclaracounty/v1/food-facility-inspection-data-2020?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
