---
name: neo
category: nasa
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/neo
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# neo — x402 paid API

NASA NeoWs near-Earth objects: asteroids/comets with close-approach dates, diameters, miss distance, hazard flags. Use when an agent needs asteroid data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/neo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/feed`

NEO feed for a date range; params start_date, end_date (YYYY-MM-DD, max 7 days).

| param | type | required | description |
|---|---|---|---|
| `start_date` | string | no | YYYY-MM-DD |
| `end_date` | string | no | YYYY-MM-DD |

Example:

`GET https://specfleet.kopachelli.workers.dev/neo/v1/feed?start_date=2025-06-01&end_date=2025-06-07`

### `GET /v1/lookup/{id}`

Single NEO by NASA id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/neo/v1/lookup/3542519`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
