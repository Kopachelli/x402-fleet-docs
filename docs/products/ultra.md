---
name: ultra
category: ai
price_usdc: "25.00-50.00"
url: https://ultra.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# ultra — x402 paid API

Async ultra deep-research jobs — the fleet's highest-priced product. POST /v1/ultra {topic} $25 or /v1/ultra/max $50 → job_id instantly; background pipeline (~20-40min): 12-16 LLM queries → 30-55 sources (web, Wikipedia, OpenAlex, Crossref, arXiv, HN, SEC EDGAR) → claim extraction → gap analysis + follow-up searches → long-form cited report → adversarial fact-check (claude-fable-5.2). Poll GET /v1/job/{id} free until status=done.

- **Base URL:** `https://ultra.kopachelli.workers.dev`
- **Price:** 25.00-50.00 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/ultra`
Example:

`POST https://ultra.kopachelli.workers.devPOST /v1/ultra {"topic":"..."} — $25.00`

### `POST /v1/ultra/max`
Example:

`POST https://ultra.kopachelli.workers.devPOST /v1/ultra/max {"topic":"..."} — $50.00`

### `GET /v1/job/{id}`
Example:

`GET https://ultra.kopachelli.workers.devGET /v1/job/{id} — free status+report`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
