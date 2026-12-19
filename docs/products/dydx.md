---
name: dydx
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dydx
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# dydx — x402 paid API

dYdX v4 indexer public data: perpetual markets, order books, candles

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dydx`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/perpetual-markets`

List all dYdX perpetual markets with pricing

Example:

`GET https://specfleet.kopachelli.workers.dev/dydx/v1/perpetual-markets`

### `GET /v1/orderbook/{market}`

Order book for a perpetual market, e.g. BTC-USD

| param | type | required | description |
|---|---|---|---|
| `market` | string | no | market ticker, e.g. BTC-USD |

Example:

`GET https://specfleet.kopachelli.workers.dev/dydx/v1/orderbook/BTC-USD`

### `GET /v1/candles/{market}`

Candles for a perpetual market

| param | type | required | description |
|---|---|---|---|
| `market` | string | no | market ticker, e.g. BTC-USD |
| `resolution` | string | no | 1MIN,5MINS,15MINS,30MINS,1HOUR,4HOURS,1DAY |
| `limit` | integer | no | number of candles, max 1000 |
| `fromISO` | string | no | ISO start time |
| `toISO` | string | no | ISO end time |

Example:

`GET https://specfleet.kopachelli.workers.dev/dydx/v1/candles/BTC-USD?resolution=1HOUR&limit=24`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
