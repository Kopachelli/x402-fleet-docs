---
name: socrata-batonrouge
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-batonrouge
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-batonrouge — x402 paid API

Baton Rouge open data (data.brla.gov) curated datasets: 311 Citizen Requests for Service, Mosquito and Rodent Service Requests, Legacy Baton Rouge Police Crime Incidents…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-batonrouge`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/311-citizen-requests-for-service`

311 Citizen Requests for Service (data.brla.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-batonrouge/v1/311-citizen-requests-for-service?limit=2`

### `GET /v1/mosquito-and-rodent-service-requests`

Mosquito and Rodent Service Requests (data.brla.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-batonrouge/v1/mosquito-and-rodent-service-requests?limit=2`

### `GET /v1/legacy-baton-rouge-police-crime-incidents`

Legacy Baton Rouge Police Crime Incidents (data.brla.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-batonrouge/v1/legacy-baton-rouge-police-crime-incidents?limit=2`

### `GET /v1/baton-rouge-police-crime-incidents`

Baton Rouge Police Crime Incidents (data.brla.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-batonrouge/v1/baton-rouge-police-crime-incidents?limit=2`

### `GET /v1/ebr-building-permits`

EBR Building Permits (data.brla.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-batonrouge/v1/ebr-building-permits?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
