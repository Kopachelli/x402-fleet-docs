---
name: socrata-oakland
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-oakland
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-oakland — x402 paid API

Oakland open data (data.oaklandca.gov) curated datasets: Service requests received by the Oakland Call Center (OAK 311), Downtown Oakland On-street Parking Inventory, Downtown Oakland Off-street Parking Facilities…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-oakland`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/service-requests-received-by-the-oakland-call-ce`

Service requests received by the Oakland Call Center (OAK 311) (data.oaklandca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-oakland/v1/service-requests-received-by-the-oakland-call-ce?limit=2`

### `GET /v1/downtown-oakland-on-street-parking-inventory`

Downtown Oakland On-street Parking Inventory (data.oaklandca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-oakland/v1/downtown-oakland-on-street-parking-inventory?limit=2`

### `GET /v1/downtown-oakland-off-street-parking-facilities`

Downtown Oakland Off-street Parking Facilities (data.oaklandca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-oakland/v1/downtown-oakland-off-street-parking-facilities?limit=2`

### `GET /v1/jack-london-on-street-parking-inventory`

Jack London On-Street Parking Inventory (data.oaklandca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-oakland/v1/jack-london-on-street-parking-inventory?limit=2`

### `GET /v1/residential-parking-permit-zones`

Residential Parking Permit Zones (data.oaklandca.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-oakland/v1/residential-parking-permit-zones?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
