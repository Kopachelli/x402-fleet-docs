---
name: ckan-london
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ckan-london
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# ckan-london — x402 paid API

London Datastore open data portal (data.london.gov.uk), a CKAN-derived JSON API at /api/action. Browse and search Greater London datasets, show dataset metadata, export the full dataset catalogue and check portal status. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ckan-london`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/datasets`

List/browse London Datastore datasets (package_search). Note: this portal's search ignores text filters; use rows/start/sort for paging.

| param | type | required | description |
|---|---|---|---|
| `rows` | string | no | max results, default 10 |
| `start` | string | no | pagination offset |
| `sort` | string | no | optional sort, e.g. metadata_modified desc |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-london/v1/datasets?rows=5`

### `GET /v1/dataset`

Show full metadata for one dataset by id (package_show).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset id, e.g. ep8ny |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-london/v1/dataset?id=ep8ny`

### `GET /v1/datasets-export`

Export the full London Datastore dataset catalogue as a JSON array (v3 export endpoint).

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | optional max records |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-london/v1/datasets-export`

### `GET /v1/status`

Datastore portal status: site title, backend version and config.

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-london/v1/status`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
