---
name: bitstamp
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/bitstamp
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# bitstamp — x402 paid API

Bitstamp exchange public market data: ticker, order book, OHLC candles

- **Base URL:** `https://specfleet.kopachelli.workers.dev/bitstamp`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/ticker/{pair}`

Latest ticker for a trading pair, e.g. btcusd

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | pair id, e.g. btcusd, ethusd |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitstamp/v1/ticker/btcusd`

### `GET /v1/order-book/{pair}`

Order book (bids/asks) for a trading pair

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | pair id, e.g. btcusd |
| `group` | integer | no | price grouping |
| `limit` | integer | no | max entries |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitstamp/v1/order-book/btcusd?limit=100`

### `GET /v1/ohlc/{pair}`

OHLC candlestick data for a trading pair

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | pair id, e.g. btcusd |
| `step` | integer | no | candle size in seconds, e.g. 60,300,900,3600,86400 |
| `limit` | integer | no | number of candles, default 100, max 1000 |
| `start` | integer | no | unix start time |
| `end` | integer | no | unix end time |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitstamp/v1/ohlc/btcusd?step=3600&limit=24`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
