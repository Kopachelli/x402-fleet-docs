---
name: venicechat
category: ai
price_usdc: "0.002-0.50"
url: https://venicechat.kopachelli.workers.dev
endpoints: 2
networks: "eip155:8453"
---
# venicechat — x402 paid API

Uncensored/private LLM inference via Venice AI — full live catalog (~146 models incl. e2ee-*, uncensored variants), per-model pricing synced every 6h, live margin guard.

- **Base URL:** `https://venicechat.kopachelli.workers.dev`
- **Price:** 0.002-0.50 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/m/{model}`
Example:

`POST https://venicechat.kopachelli.workers.dev/v1/m/venice-uncensored-1-2`

### `GET /v1/models`
Example:

`GET https://venicechat.kopachelli.workers.dev/v1/models`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
