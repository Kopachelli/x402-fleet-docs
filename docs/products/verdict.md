---
name: verdict
category: ai
price_usdc: "0.01-0.02"
url: https://verdict.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# verdict — x402 paid API

Pay-per-call AI judgment endpoints via OpenRouter — general verdicts on any subject (token, contract, URL, proposal, agent output), claim fact-checks, and token/contract legitimacy checks. Returns JSON: verdict (approve/caution/reject/unverified), 0-1 score, confidence, reasoning, red flags. $0.01-0.02/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://verdict.kopachelli.workers.dev`
- **Price:** 0.01-0.02 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/verdict`
Example:

`POST https://verdict.kopachelli.workers.dev/v1/verdict`

```json
{subject, question?, context?}
```

### `POST /v1/claim-check`
Example:

`POST https://verdict.kopachelli.workers.dev/v1/claim-check`

```json
{claim, context?}
```

### `POST /v1/token-check`
Example:

`POST https://verdict.kopachelli.workers.dev/v1/token-check`

```json
{address, chain?, pair_context?}
```

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
