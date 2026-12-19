---
name: socrata-chicago
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-chicago
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# socrata-chicago — x402 paid API

Chicago Data Portal (data.cityofchicago.org) curated datasets: crimes, 311 requests, food inspections, contracts

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-chicago`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/crimes`

Chicago crimes 2001-present. Fields: date, primary_type, description, location_description, latitude, longitude, ward, community_area

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | SoQL e.g. primary_type='THEFT' |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-chicago/v1/crimes?limit=2&where=primary_type%3D'THEFT'`

### `GET /v1/311`

Chicago 311 service requests. Fields: sr_type, sr_description, created_date, ward, community_area, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-chicago/v1/311?limit=2&where=sr_type%3D'POTHOLE'`

### `GET /v1/food-inspections`

Chicago restaurant food inspections. Fields: dba_name, aka_name, risk, results, inspection_date, address

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-chicago/v1/food-inspections?limit=2&where=results%3D'Fail'`

### `GET /v1/contracts`

Chicago city contracts and purchases. Fields: contract_number, vendor_name, department, amount, start_date, end_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-chicago/v1/contracts?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
