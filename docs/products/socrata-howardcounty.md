---
name: socrata-howardcounty
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-howardcounty
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-howardcounty — x402 paid API

Howard County open data (opendata.howardcountymd.gov) curated datasets: Building, Electrical, Fire, Grading, Mechanical, Plumbing & Sign Permits, Stormwater Management Inspections: January 2015 - Present, Recreation & Parks Combined Recreational Licensed Childcare Totals: Fall 2015 - Summer 2016…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-howardcounty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/building-electrical-fire-grading-mechanical-plum`

Building, Electrical, Fire, Grading, Mechanical, Plumbing & Sign Permits (opendata.howardcountymd.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-howardcounty/v1/building-electrical-fire-grading-mechanical-plum?limit=2`

### `GET /v1/stormwater-management-inspections-january-2015-p`

Stormwater Management Inspections: January 2015 - Present (opendata.howardcountymd.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-howardcounty/v1/stormwater-management-inspections-january-2015-p?limit=2`

### `GET /v1/recreation-parks-combined-recreational-licensed`

Recreation & Parks Combined Recreational Licensed Childcare Totals: Fall 2015 - Summer 2016 (opendata.howardcountymd.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-howardcounty/v1/recreation-parks-combined-recreational-licensed?limit=2`

### `GET /v1/recreation-parks-combined-recreational-licensed-2`

Recreation & Parks Combined Recreational Licensed Childcare Totals Fall 2016 - Winter 2017 (opendata.howardcountymd.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-howardcounty/v1/recreation-parks-combined-recreational-licensed-2?limit=2`

### `GET /v1/recreation-and-parks-recreational-licensed-child`

Recreation and Parks Recreational Licensed Childcare Totals: Spring 2017 (opendata.howardcountymd.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-howardcounty/v1/recreation-and-parks-recreational-licensed-child?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
