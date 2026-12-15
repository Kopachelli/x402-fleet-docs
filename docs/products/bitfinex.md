---
name: bitfinex
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/bitfinex
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# bitfinex — x402 paid API

Bitfinex public market data: tickers and recent trades

- **Base URL:** `https://specfleet.kopachelli.workers.dev/bitfinex`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/tickers`

Latest tickers for symbols like tBTCUSD

| param | type | required | description |
|---|---|---|---|
| `symbols` | string | no | comma-separated symbols, e.g. tBTCUSD |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitfinex/v1/tickers?symbols=tBTCUSD`

### `GET /v1/trades/{symbol}`

Recent trades for a symbol, e.g. tBTCUSD

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no | symbol, e.g. tBTCUSD |
| `limit` | integer | no | number of trades, max 10000 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitfinex/v1/trades/tBTCUSD?limit=100`

### `GET /v1/pairs`

List available trading pairs on Bitfinex

Example:

`GET https://specfleet.kopachelli.workers.dev/bitfinex/v1/pairs`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
