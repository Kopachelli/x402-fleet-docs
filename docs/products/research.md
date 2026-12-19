---
name: research
category: ai
price_usdc: "1.00-20.00"
url: https://research.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# research — x402 paid API

Deep research reports with cited sources. POST {topic, context?, focus?} → LLM-generated search queries → parallel fetch from Wikipedia/OpenAlex/Crossref/arXiv/HN/DuckDuckGo → cited markdown report. Tiers: /v1/research $1 (fast), /v1/research/pro $5 (gemini-3.1-pro), /v1/research/max $20 (claude-fable-5.2 + fact-check pass). Premium tier — the fleet's highest-priced product.

- **Base URL:** `https://research.kopachelli.workers.dev`
- **Price:** 1.00-20.00 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/research`
Example:

`POST https://research.kopachelli.workers.devPOST /v1/research {"topic":"..."} — $1.00`

### `POST /v1/research/pro`
Example:

`POST https://research.kopachelli.workers.devPOST /v1/research/pro {"topic":"..."} — $5.00`

### `POST /v1/research/max`
Example:

`POST https://research.kopachelli.workers.devPOST /v1/research/max {"topic":"..."} — $20.00`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
