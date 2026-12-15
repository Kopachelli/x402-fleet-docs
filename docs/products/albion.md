---
name: albion
category: albion
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/albion
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# albion — x402 paid API

Albion Online data API: current prices and price history for items across cities

- **Base URL:** `https://specfleet.kopachelli.workers.dev/albion`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/prices/{item}`

Current market prices for an Albion item (e.g. T4_BAG, T6_2H_DAGGER_CROSSED)

| param | type | required | description |
|---|---|---|---|
| `item` | string | no | Albion item ID e.g. T4_BAG |
| `locations` | string | no | city filter e.g. Caerleon,Bridgewatch |

Example:

`GET https://specfleet.kopachelli.workers.dev/albion/v1/prices/T4_BAG?locations=Caerleon`

### `GET /v1/history/{item}`

Price history for an Albion item

| param | type | required | description |
|---|---|---|---|
| `item` | string | no | Albion item ID |
| `locations` | string | no | city filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/albion/v1/history/T4_BAG?locations=Caerleon`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
