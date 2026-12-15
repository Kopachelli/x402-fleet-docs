---
name: socrata-massachusetts
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-massachusetts
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-massachusetts — x402 paid API

Massachusetts education-to-career data (educationtocareer.data.mass.gov): MCAS results, enrollment, early ed, teachers

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-massachusetts`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/mcas-participation`

MCAS participation

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-massachusetts/v1/mcas-participation?limit=2`

### `GET /v1/mcas-achievement`

Legacy MCAS achievement results

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-massachusetts/v1/mcas-achievement?limit=2`

### `GET /v1/postsecondary-enrollment`

Public postsecondary annual enrollment summary

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-massachusetts/v1/postsecondary-enrollment?limit=2`

### `GET /v1/childcare-caseload`

Child care financial assistance caseload

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-massachusetts/v1/childcare-caseload?limit=2`

### `GET /v1/teachers-by-subject`

Elementary and secondary teachers by grade and subject

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-massachusetts/v1/teachers-by-subject?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
