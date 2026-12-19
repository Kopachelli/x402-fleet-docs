---
name: samgov-search
category: sam
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/samgov-search
endpoints: 7
networks: "eip155:8453+137+42161+480"
---
# samgov-search — x402 paid API

SAM.gov public search backend (no API key): federal contract opportunities, entity registrations, assistance listings, wage determinations and federal hierarchy.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/samgov-search`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 7
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/opportunities`

Search active SAM.gov contract opportunities.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/opportunities?q=cloud&page=0&size=5`

### `GET /v1/entities`

Search SAM.gov entity registrations.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/entities?q=lockheed&page=0&size=5`

### `GET /v1/assistance`

Search SAM.gov assistance/grant listings (CFDA).

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/assistance?q=research&page=0&size=5`

### `GET /v1/davis-bacon`

Search SAM.gov Davis-Bacon wage determinations.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/davis-bacon?q=construction&page=0&size=5`

### `GET /v1/service-contract-wages`

Search SAM.gov service contract wage determinations.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/service-contract-wages?q=janitorial&page=0&size=5`

### `GET /v1/wage-determinations`

Search SAM.gov wage determinations.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/wage-determinations?q=wage&page=0&size=5`

### `GET /v1/federal-hierarchy`

Search SAM.gov federal hierarchy organizations.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `page` | string | no | Zero-indexed page |
| `size` | string | no | Page size |
| `postedFrom` | string | no | Posted from MM/DD/YYYY |
| `postedTo` | string | no | Posted to MM/DD/YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/samgov-search/v1/federal-hierarchy?q=department&page=0&size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
