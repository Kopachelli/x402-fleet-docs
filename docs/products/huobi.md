---
name: huobi
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/huobi
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# huobi — x402 paid API

Huobi public market data: merged ticker, klines and order book depth. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/huobi`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/market/detail/merged`

Merged ticker for a symbol (24h stats, best bid/ask). symbol e.g. btcusdt (lowercase)

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/huobi/v1/market/detail/merged?symbol=btcusdt`

### `GET /v1/market/history/kline`

Historical OHLCV klines. period: 1min,5min,15min,30min,60min,4hour,1day,etc. size max 2000

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no |  |
| `period` | string | no | e.g. 60min, 1day |
| `size` | string | no |  |
| `start-time` | string | no | unix ms |

Example:

`GET https://specfleet.kopachelli.workers.dev/huobi/v1/market/history/kline?symbol=btcusdt&period=60min&size=3`

### `GET /v1/market/depth`

Order book depth. type: step0 (best), step1, step2, step3, step4, step5 (aggregated)

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no |  |
| `type` | string | no | step0..step5 |

Example:

`GET https://specfleet.kopachelli.workers.dev/huobi/v1/market/depth?symbol=btcusdt&type=step0`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
