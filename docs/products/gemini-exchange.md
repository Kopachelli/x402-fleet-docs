---
name: gemini-exchange
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gemini-exchange
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# gemini-exchange — x402 paid API

Gemini exchange public market data: symbols and pubticker prices

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gemini-exchange`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/symbols`

List all trading symbols on Gemini

Example:

`GET https://specfleet.kopachelli.workers.dev/gemini-exchange/v1/symbols`

### `GET /v1/pubticker/{symbol}`

Public ticker for a symbol, e.g. btcusd

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no | symbol, e.g. btcusd, ethusd |

Example:

`GET https://specfleet.kopachelli.workers.dev/gemini-exchange/v1/pubticker/btcusd`

### `GET /v1/order-book/{symbol}`

Order book snapshot for a symbol

| param | type | required | description |
|---|---|---|---|
| `symbol` | string | no | symbol, e.g. btcusd |
| `limit_bids` | integer | no | max bids, default 50 |
| `limit_asks` | integer | no | max asks, default 50 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gemini-exchange/v1/order-book/btcusd`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
