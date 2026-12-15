---
name: llmchat
category: ai
price_usdc: "0.005-0.25"
url: https://llmchat.kopachelli.workers.dev
endpoints: 5
networks: "eip155:8453"
---
# llmchat — x402 paid API

Pay-per-call LLM chat completions via OpenRouter — 437 models, 4 price tiers ($0.005-$0.25). Live model-price validation; agents get frontier inference without an OpenRouter API key.

- **Base URL:** `https://llmchat.kopachelli.workers.dev`
- **Price:** 0.005-0.25 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/chat`
Example:

`POST https://llmchat.kopachelli.workers.dev{"messages":[{"role":"user","content":"..."}]} — $0.005, cheap models`

### `POST /v1/chat-pro`
Example:

`POST https://llmchat.kopachelli.workers.devsame body — $0.02, mid models`

### `POST /v1/chat-ultra`
Example:

`POST https://llmchat.kopachelli.workers.devsame body — $0.10, premium models`

### `POST /v1/chat-max`
Example:

`POST https://llmchat.kopachelli.workers.devsame body — $0.25, any model`

### `GET /v1/models`
Example:

`GET https://llmchat.kopachelli.workers.dev/v1/models — free tier info`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
