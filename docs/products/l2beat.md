---
name: l2beat
category: l2
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/l2beat
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# l2beat — x402 paid API

L2Beat/ETHBEAT API: Ethereum L2 scaling summary, TVS and activity metrics.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/l2beat`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/scaling-summary`

L2Beat scaling summary across chains.

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-summary`

### `GET /v1/scaling-tvs`

Total value secured for all tracked scaling projects.

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-tvs`

### `GET /v1/scaling-tvs/{slug}`

TVS time series for one scaling project slug.

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | Project slug, e.g. arbitrum, optimism, base |

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-tvs/arbitrum`

### `GET /v1/scaling-tvs/{slug}/breakdown`

TVS breakdown for one scaling project.

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | Project slug, e.g. arbitrum |

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-tvs/arbitrum/breakdown`

### `GET /v1/scaling-activity`

Activity metrics for all tracked scaling projects.

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-activity`

### `GET /v1/scaling-activity/{slug}`

Activity metrics for one scaling project slug.

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | Project slug, e.g. arbitrum |

Example:

`GET https://specfleet.kopachelli.workers.dev/l2beat/v1/scaling-activity/arbitrum`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
