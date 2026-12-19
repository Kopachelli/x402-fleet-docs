---
name: socrata-fultoncounty
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-fultoncounty
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-fultoncounty — x402 paid API

Fulton County (Atlanta) open data (data.fultoncountyga.gov) curated datasets: Food Service Inspection Violations, Food Service Inspections, Budget and Expenditures…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-fultoncounty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/food-service-inspection-violations`

Food Service Inspection Violations (data.fultoncountyga.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-fultoncounty/v1/food-service-inspection-violations?limit=2`

### `GET /v1/food-service-inspections`

Food Service Inspections (data.fultoncountyga.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-fultoncounty/v1/food-service-inspections?limit=2`

### `GET /v1/budget-and-expenditures`

Budget and Expenditures (data.fultoncountyga.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-fultoncounty/v1/budget-and-expenditures?limit=2`

### `GET /v1/transportation-projects-funded-through-the-trans`

Transportation Projects funded through the Transportation Special Purpose Local Option Sales Tax (TSPLOST) (data.fultoncountyga.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-fultoncounty/v1/transportation-projects-funded-through-the-trans?limit=2`

### `GET /v1/food-service-inspection-violation-comments`

Food Service Inspection Violation Comments (data.fultoncountyga.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-fultoncounty/v1/food-service-inspection-violation-comments?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
