---
name: crypto-com-exchange
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/crypto-com-exchange
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# crypto-com-exchange — x402 paid API

Crypto.com Exchange public market data: instruments, tickers and order book. Keyless public endpoints.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/crypto-com-exchange`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/public/get-tickers`

Latest tickers for one instrument or all. instrument_name e.g. BTC_USD, ETH_USD

| param | type | required | description |
|---|---|---|---|
| `instrument_name` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/crypto-com-exchange/v1/public/get-tickers?instrument_name=BTC_USD`

### `GET /v1/public/get-instruments`

All listed instruments with base/quote currency, tick size and lot size

Example:

`GET https://specfleet.kopachelli.workers.dev/crypto-com-exchange/v1/public/get-instruments`

### `GET /v1/public/get-book`

Order book snapshot for an instrument, e.g. BTC_USD

| param | type | required | description |
|---|---|---|---|
| `instrument_name` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/crypto-com-exchange/v1/public/get-book?instrument_name=BTC_USD`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
