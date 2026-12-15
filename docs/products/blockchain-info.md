---
name: blockchain-info
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/blockchain-info
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# blockchain-info — x402 paid API

Blockchain.com/BTC blockchain data: exchange tickers, address info, market charts

- **Base URL:** `https://specfleet.kopachelli.workers.dev/blockchain-info`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/ticker`

Latest BTC exchange rates across currencies

Example:

`GET https://specfleet.kopachelli.workers.dev/blockchain-info/v1/ticker`

### `GET /v1/address/{address}`

Bitcoin address balance and recent transactions

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | bitcoin address |
| `limit` | integer | no | number of txs, default 50, max 100 |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockchain-info/v1/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa?limit=5`

### `GET /v1/charts/{chart}`

Market chart data, e.g. market-price, difficulty, miners-revenue

| param | type | required | description |
|---|---|---|---|
| `chart` | string | no | chart name, e.g. market-price |
| `timespan` | string | no | e.g. 30days, 1year, all |
| `format` | string | no | json or csv |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockchain-info/v1/charts/market-price?timespan=30days&format=json`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
