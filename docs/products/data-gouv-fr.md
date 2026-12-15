---
name: data-gouv-fr
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/data-gouv-fr
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# data-gouv-fr — x402 paid API

French national open data platform (data.gouv.fr) REST API v1. Search and list datasets, show dataset and organization details, and browse reuses (applications built on the data). Keyless JSON API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/data-gouv-fr`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/datasets`

Search/list datasets on data.gouv.fr. Supports full-text query, organization and tag filters, and facets.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. climat |
| `page` | string | no | page number, default 1 |
| `page_size` | string | no | results per page (max 100) |
| `organization` | string | no | filter by organization id |
| `tags` | string | no | filter by tag name(s) |
| `order_by` | string | no | sort field, e.g. -relevance or -last_modified |

Example:

`GET https://specfleet.kopachelli.workers.dev/data-gouv-fr/v1/datasets?q=climat&page_size=5`

### `GET /v1/dataset/{id}`

Show full metadata for one dataset by its data.gouv.fr id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset id, e.g. 6b098138e0524fbff9c22130 |

Example:

`GET https://specfleet.kopachelli.workers.dev/data-gouv-fr/v1/dataset/6b098138e0524fbff9c22130`

### `GET /v1/organizations`

List/search publishing organizations on data.gouv.fr.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query |
| `page` | string | no | page number |
| `page_size` | string | no | results per page (max 100) |

Example:

`GET https://specfleet.kopachelli.workers.dev/data-gouv-fr/v1/organizations?page_size=5`

### `GET /v1/reuses`

List/search reuses — apps, sites and visualizations built on data.gouv.fr datasets.

| param | type | required | description |
|---|---|---|---|
| `page` | string | no | page number |
| `page_size` | string | no | results per page (max 100) |

Example:

`GET https://specfleet.kopachelli.workers.dev/data-gouv-fr/v1/reuses?page_size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
