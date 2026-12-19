---
name: socrata-sonoma
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-sonoma
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-sonoma — x402 paid API

Sonoma County open data (data.sonomacounty.ca.gov) curated datasets: Point In Time Unsheltered Homeless Census Data By Age, Point In Time Unsheltered Homeless Census Data By Gender, Animal Shelter Intake and Outcome…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-sonoma`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/point-in-time-unsheltered-homeless-census-data-b`

Point In Time Unsheltered Homeless Census Data By Age (data.sonomacounty.ca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sonoma/v1/point-in-time-unsheltered-homeless-census-data-b?limit=2`

### `GET /v1/point-in-time-unsheltered-homeless-census-data-b-2`

Point In Time Unsheltered Homeless Census Data By Gender (data.sonomacounty.ca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sonoma/v1/point-in-time-unsheltered-homeless-census-data-b-2?limit=2`

### `GET /v1/animal-shelter-intake-and-outcome`

Animal Shelter Intake and Outcome (data.sonomacounty.ca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sonoma/v1/animal-shelter-intake-and-outcome?limit=2`

### `GET /v1/sonoma-county-rebuilding-permits`

Sonoma County Rebuilding Permits (data.sonomacounty.ca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sonoma/v1/sonoma-county-rebuilding-permits?limit=2`

### `GET /v1/homeless-dedicated-housing`

Homeless Dedicated Housing (data.sonomacounty.ca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sonoma/v1/homeless-dedicated-housing?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
