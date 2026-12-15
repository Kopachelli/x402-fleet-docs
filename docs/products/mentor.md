---
name: mentor
category: ai
price_usdc: "0.005-0.15"
url: https://mentor.kopachelli.workers.dev
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# mentor — x402 paid API

Pay-per-call coaching endpoints for autonomous agents in three model tiers: fast=deepseek-flash $0.005, pro=gemini-3.1-pro $0.04, max=claude-fable-5.2 $0.15. Six productized judgment routes (append /pro or /max for higher tiers): /v1/stuck (ranked next-step directions when blocked), /v1/decide (decision support), /v1/premortem (failure modes before executing a plan), /v1/reflect (self-review: blind spots), /v1/handoff (human-escalation verdict), /v1/decompose (task sizing into verifiable subtasks). Structured JSON. On Base/Polygon/Arbitrum/World.

- **Base URL:** `https://mentor.kopachelli.workers.dev`
- **Price:** 0.005-0.15 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/{stuck|decide|premortem|reflect|handoff|decompose}[/pro|/max]`
Example:

`POST https://mentor.kopachelli.workers.dev/v1/stuck`

```json
{situation, context?, goal?} · /v1/stuck/pro — same body, gemini-3.1-pro · /v1/stuck/max — claude-fable-5.2
```

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
