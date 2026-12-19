---
name: vectorstore
category: state
price_usdc: "0.01"
url: https://vectorstore.kopachelli.workers.dev
endpoints: 2
networks: "eip155:8453"
---
# vectorstore — x402 paid API

Use when an agent needs persistent memory across sessions: store documents in a namespace now, retrieve them by full-text search later, without standing up any infrastructure. Pay-per-call storage and search, free namespace listing.

- **Base URL:** `https://vectorstore.kopachelli.workers.dev`
- **Price:** 0.01 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/doc`
Example:

`POST https://vectorstore.kopachelli.workers.dev{"ns":"mine","id":"d1","text":"..."}`

### `GET /v1/search`
Example:

`GET https://vectorstore.kopachelli.workers.dev/v1/search?ns=mine&q=query&limit=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
