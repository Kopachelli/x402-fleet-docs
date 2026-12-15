---
name: coinpaprika
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/coinpaprika
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# coinpaprika — x402 paid API

CoinPaprika crypto market data: tickers, coin details, global stats, search

- **Base URL:** `https://specfleet.kopachelli.workers.dev/coinpaprika`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/tickers`

List coin tickers with price, market cap, volume, 24h change

| param | type | required | description |
|---|---|---|---|
| `limit` | integer | no | max results, default 250 |
| `start` | integer | no | offset for pagination |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinpaprika/v1/tickers?limit=10`

### `GET /v1/coins/{id}`

Detailed info for a coin by id, e.g. btc-bitcoin

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | coin id, e.g. btc-bitcoin |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinpaprika/v1/coins/btc-bitcoin`

### `GET /v1/global`

Global crypto market statistics

Example:

`GET https://specfleet.kopachelli.workers.dev/coinpaprika/v1/global`

### `GET /v1/search`

Search coins by name or symbol

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. bitcoin |

Example:

`GET https://specfleet.kopachelli.workers.dev/coinpaprika/v1/search?q=bitcoin`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
