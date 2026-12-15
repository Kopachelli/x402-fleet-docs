---
name: llmimage
category: ai
price_usdc: "0.05-0.40"
url: https://llmimage.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453"
---
# llmimage — x402 paid API

Pay-per-call AI image generation via OpenRouter (Gemini, GPT-5 image models). Returns generated images inline. No API key needed.

- **Base URL:** `https://llmimage.kopachelli.workers.dev`
- **Price:** 0.05-0.40 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/image`
Example:

`POST https://llmimage.kopachelli.workers.dev{"prompt":"..."} — $0.05`

### `POST /v1/image-pro`
Example:

`POST https://llmimage.kopachelli.workers.dev{"prompt":"..."} — $0.15`

### `POST /v1/image-ultra`
Example:

`POST https://llmimage.kopachelli.workers.dev{"prompt":"..."} — $0.40`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
