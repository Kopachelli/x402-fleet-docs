---
name: dossier
category: ai
price_usdc: "5.00-30.00"
url: https://dossier.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# dossier — x402 paid API

Entity intelligence dossiers — company/person/topic in, cited markdown dossier out. POST {entity, type?, context?, focus?} → multi-source search (SEC EDGAR filings, Wikipedia, OpenAlex, Crossref, arXiv, HN, DuckDuckGo) → structured dossier: overview, key facts, business, leadership, financials, risks, competitors, recent developments. Tiers: /v1/dossier $5, /v1/dossier/pro $15 (gemini-3.1-pro), /v1/dossier/max $30 (claude-fable-5.2 + fact-check). Premium flagship for due-diligence/agent intelligence.

- **Base URL:** `https://dossier.kopachelli.workers.dev`
- **Price:** 5.00-30.00 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/dossier`
Example:

`POST https://dossier.kopachelli.workers.devPOST /v1/dossier {"entity":"Tesla Inc"} — $5.00`

### `POST /v1/dossier/pro`
Example:

`POST https://dossier.kopachelli.workers.devPOST /v1/dossier/pro {"entity":"..."} — $15.00`

### `POST /v1/dossier/max`
Example:

`POST https://dossier.kopachelli.workers.devPOST /v1/dossier/max {"entity":"..."} — $30.00`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
