---
name: socrata-pittsburgh
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-pittsburgh
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-pittsburgh — x402 paid API

Pittsburgh open data (fiscalfocus.pittsburghpa.gov) curated datasets: New Revenue Budget, FFP Payroll 2019, 2017-2019 Payroll Report 18feb2019…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-pittsburgh`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/new-revenue-budget`

New Revenue Budget (fiscalfocus.pittsburghpa.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pittsburgh/v1/new-revenue-budget?limit=2`

### `GET /v1/ffp-payroll-2019`

FFP Payroll 2019 (fiscalfocus.pittsburghpa.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pittsburgh/v1/ffp-payroll-2019?limit=2`

### `GET /v1/2017-2019-payroll-report-18feb2019`

2017-2019 Payroll Report 18feb2019 (fiscalfocus.pittsburghpa.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pittsburgh/v1/2017-2019-payroll-report-18feb2019?limit=2`

### `GET /v1/capital-budget-details-2017-2021`

Capital Budget Details 2017-2021 (fiscalfocus.pittsburghpa.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pittsburgh/v1/capital-budget-details-2017-2021?limit=2`

### `GET /v1/capital-budget-prime-2017-2021`

Capital Budget PRIME 2017-2021 (fiscalfocus.pittsburghpa.gov)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pittsburgh/v1/capital-budget-prime-2017-2021?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
