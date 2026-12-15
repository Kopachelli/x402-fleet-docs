---
name: exrates
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/exrates
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# exrates — x402 paid API

Real-time crypto exchange tickers aggregated from Coinbase, Kraken, Bitstamp, Gemini, KuCoin. Use when an agent needs live spot prices across venues.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/exrates`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/coinbase/{pair}`

Coinbase Exchange ticker; pair like BTC-USD, ETH-USDC.

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | e.g. BTC-USD |

Example:

`GET https://specfleet.kopachelli.workers.dev/exrates/v1/coinbase/BTC-USD`

### `GET /v1/kraken/{pair}`

Kraken ticker; pair like XBTUSD, ETHUSD.

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | e.g. XBTUSD |

Example:

`GET https://specfleet.kopachelli.workers.dev/exrates/v1/kraken/XBTUSD`

### `GET /v1/bitstamp/{pair}`

Bitstamp ticker; pair like btcusd, ethusd.

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | e.g. btcusd |

Example:

`GET https://specfleet.kopachelli.workers.dev/exrates/v1/bitstamp/btcusd`

### `GET /v1/gemini/{pair}`

Gemini public ticker; pair like btcusd, ethusd.

| param | type | required | description |
|---|---|---|---|
| `pair` | string | no | e.g. btcusd |

Example:

`GET https://specfleet.kopachelli.workers.dev/exrates/v1/gemini/btcusd`

### `GET /v1/kucoin/{symbol}`

KuCoin best bid/ask; symbol like BTC-USDT.

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no | e.g. BTC-USDT |

Example:

`GET https://specfleet.kopachelli.workers.dev/exrates/v1/kucoin/BTC-USDT`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
