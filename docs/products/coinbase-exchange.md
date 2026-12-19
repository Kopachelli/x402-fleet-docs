---
name: coinbase-exchange
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/coinbase-exchange
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# coinbase-exchange — x402 paid API

Coinbase Exchange public market data: products, ticker, stats, candles

- **Base URL:** `https://specfleet.kopachelli.workers.dev/coinbase-exchange`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/products`

List all trading products on Coinbase Exchange

Example:

`GET https://specfleet.kopachelli.workers.dev/coinbase-exchange/v1/products`

### `GET /v1/products/{product_id}/ticker`

Latest trade ticker for a product, e.g. BTC-USD

| param | type | required | description |
|---|---|---|---|
| `product_id` | string | no | product id, e.g. BTC-USD |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinbase-exchange/v1/products/BTC-USD/ticker`

### `GET /v1/products/{product_id}/stats`

24-hour stats for a product (open, high, low, volume)

| param | type | required | description |
|---|---|---|---|
| `product_id` | string | no | product id, e.g. BTC-USD |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinbase-exchange/v1/products/BTC-USD/stats`

### `GET /v1/products/{product_id}/candles`

OHLC candles for a product

| param | type | required | description |
|---|---|---|---|
| `product_id` | string | no | product id, e.g. BTC-USD |
| `granularity` | integer | no | seconds per candle: 60,300,900,3600,21600,86400 |
| `start` | string | no | ISO8601 start time |
| `end` | string | no | ISO8601 end time |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinbase-exchange/v1/products/BTC-USD/candles?granularity=3600`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
