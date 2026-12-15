---
name: yahoo-finance
category: yahoo
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/yahoo-finance
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# yahoo-finance — x402 paid API

Yahoo Finance unofficial public endpoints: OHLC chart data, symbol search and sparkline data for equities/ETFs/crypto pairs.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/yahoo-finance`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/chart/{symbol}`

Yahoo chart endpoint: OHLCV/quote time series for a symbol.

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no | Ticker, e.g. AAPL, ^GSPC, BTC-USD |
| `range` | string | no | 1d,5d,1mo,3mo,6mo,1y,2y,5y,10y,ytd,max |
| `interval` | string | no | 1m,2m,5m,15m,30m,60m,90m,1h,1d,5d,1wk,1mo,3mo |
| `period1` | string | no | Unix start timestamp (optional alternative to range) |
| `period2` | string | no | Unix end timestamp (optional alternative to range) |

Example:

`GET https://specfleet.kopachelli.workers.dev/yahoo-finance/v1/chart/AAPL?range=5d&interval=1d`

### `GET /v1/search`

Yahoo finance symbol/news search.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search query, e.g. AAPL |
| `quotesCount` | string | no | Max quote results |
| `newsCount` | string | no | Max news results |
| `enableFuzzyQuery` | string | no | true/false |

Example:

`GET https://specfleet.kopachelli.workers.dev/yahoo-finance/v1/search?q=AAPL&quotesCount=5&newsCount=0`

### `GET /v1/spark`

Yahoo sparkline close-price data for one or more symbols.

| param | type | required | description |
|---|---|---|---|
| `symbols` | string | no | Comma-separated symbols, e.g. AAPL,MSFT |
| `range` | string | no | 1d,5d,1mo,3mo,6mo,1y,2y,5y,10y,ytd,max |
| `interval` | string | no | 1m,2m,5m,15m,30m,60m,90m,1h,1d,5d,1wk,1mo,3mo |

Example:

`GET https://specfleet.kopachelli.workers.dev/yahoo-finance/v1/spark?symbols=AAPL%2CMSFT&range=5d&interval=1d`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
