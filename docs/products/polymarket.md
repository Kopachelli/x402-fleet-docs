---
name: polymarket
category: polymarket
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/polymarket
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# polymarket — x402 paid API

Polymarket Gamma API: prediction market events, markets, tags and series with prices/volume/liquidity metadata.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/polymarket`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/markets`

List/search Polymarket markets.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `offset` | string | no | Offset |
| `order` | string | no | Sort field |
| `ascending` | string | no | true/false |
| `closed` | string | no | true/false |
| `active` | string | no | true/false |
| `slug` | string | no | Market slug filter |
| `id` | string | no | Market id filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/markets?limit=5&closed=false&active=true`

### `GET /v1/markets/{id}`

Polymarket market detail by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Market id |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/markets/559651`

### `GET /v1/events`

List/search Polymarket events.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `offset` | string | no | Offset |
| `order` | string | no | Sort field |
| `ascending` | string | no | true/false |
| `closed` | string | no | true/false |
| `active` | string | no | true/false |
| `slug` | string | no | Event slug filter |
| `id` | string | no | Event id filter |
| `tag_id` | string | no | Tag id filter |
| `series_id` | string | no | Series id filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/events?limit=5&closed=false&active=true`

### `GET /v1/events/{id}`

Polymarket event detail by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Event id |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/events/30828`

### `GET /v1/tags`

List Polymarket tags/categories.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `offset` | string | no | Offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/tags?limit=10`

### `GET /v1/series`

List Polymarket series.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max results |
| `offset` | string | no | Offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/polymarket/v1/series?limit=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
