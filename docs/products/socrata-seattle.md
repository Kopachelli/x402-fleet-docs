---
name: socrata-seattle
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-seattle
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# socrata-seattle — x402 paid API

Seattle Open Data (data.seattle.gov) curated datasets: fire 911 calls, building permits, police crime, library collections

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-seattle`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/fire-911`

Seattle Fire Department 911 dispatches (real-time, updated every 5 min). Fields: address, type, datetime, disposition

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | SoQL e.g. type='Medic Response' |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-seattle/v1/fire-911?limit=2`

### `GET /v1/building-permits`

Seattle building permits. Fields: permitnum, permitclass, permittypedescr, originaladdress1, issueddate, statuscurrent

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-seattle/v1/building-permits?limit=2`

### `GET /v1/police-crime`

SPD Crime Data 2008-present. Fields: report_number, report_date_time, offense, offense_parent_group, block_address, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-seattle/v1/police-crime?limit=2`

### `GET /v1/library-collection`

Seattle Public Library collection inventory. Fields: bibnum, title, isbn, author, pub_year, callnum

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-seattle/v1/library-collection?limit=2&q=climate`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
