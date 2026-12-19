---
name: inaturalist
category: biodiversity
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/inaturalist
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# inaturalist — x402 paid API

iNaturalist: search wildlife observations and taxa, get observation detail.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/inaturalist`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/observations`

Search iNaturalist observations by query (taxon, place, etc).

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. wolf or a taxon name |
| `per_page` | string | no | results per page (max ~200) |
| `photos` | string | no | true to include only photo observations |
| `order` | string | no | sort order e.g. desc |
| `order_by` | string | no | sort field e.g. created_at, id |

Example:

`GET https://specfleet.kopachelli.workers.dev/inaturalist/v1/observations?q=wolf&per_page=5&photos=true`

### `GET /v1/taxa`

Search iNaturalist taxa by name.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | taxon name query |
| `per_page` | string | no | results per page |
| `rank` | string | no | rank filter e.g. species, genus |
| `locale` | string | no | locale e.g. en |

Example:

`GET https://specfleet.kopachelli.workers.dev/inaturalist/v1/taxa?q=wolf&per_page=5`

### `GET /v1/observations/{id}`

Get a single observation by ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | observation ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/inaturalist/v1/observations/24880634`

### `GET /v1/taxa/{id}`

Get a single taxon by ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | taxon ID, e.g. 43598 |

Example:

`GET https://specfleet.kopachelli.workers.dev/inaturalist/v1/taxa/43598`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
