---
name: llmmodels
category: ai
price_usdc: "0.002-0.405"
url: https://llmmodels.kopachelli.workers.dev
endpoints: 2
networks: "eip155:8453"
---
# llmmodels — x402 paid API

Full OpenRouter catalog as per-model endpoints (~440 models, auto-synced every 6h — new models appear automatically, removed models disappear). Each priced ~3x worst-case cost ($0.001-$0.50); free upstream models $0.001 with rate-limit disclaimer. Live margin guard.

- **Base URL:** `https://llmmodels.kopachelli.workers.dev`
- **Price:** 0.002-0.405 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/m/{provider}~{model}`
Example:

`POST https://llmmodels.kopachelli.workers.dev/v1/m/qwen~qwen3.5-flash-02-23`

### `GET /v1/models`
Example:

`GET https://llmmodels.kopachelli.workers.dev/v1/models — full catalog with prices`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
