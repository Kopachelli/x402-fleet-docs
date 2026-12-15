---
name: pricefeed
category: data
price_usdc: "0.005"
url: https://pricefeed.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453"
---
# pricefeed — x402 paid API

Crypto prices, top pairs by 24h volume, pair search (Kraken)

- **Base URL:** `https://pricefeed.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/price`
Example:

`GET https://pricefeed.kopachelli.workers.dev/v1/price?coins=btc,eth,solana`

### `GET /v1/top`
Example:

`GET https://pricefeed.kopachelli.workers.dev/v1/top?n=10`

### `GET /v1/search`
Example:

`GET https://pricefeed.kopachelli.workers.dev/v1/search?q=bitcoin`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
