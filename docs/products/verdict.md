---
name: verdict
category: token-security
price_usdc: "0.01-0.10"
url: https://verdict.kopachelli.workers.dev
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# verdict — x402 paid API

Use when an agent meets an unknown ERC-20 token before buying, selling, accepting, or bridging it. Deterministic token trust evaluation — not LLM guessing: direct chain reads (bytecode, ownership, EIP-1967 proxy slots), Sourcify source verification, honeypot.is trade simulation, and Go+ Security corroboration. Every verdict cites its evidence: red flags with proof, honest unknowns, auditable scoring notes. Deep report adds bytecode capability analysis (mint/blacklist/pause/mutable-tax detection), holder concentration, deployer history. Every evaluation includes a free shareable verdict card URL. Chains: ethereum, base, polygon, arbitrum, optimism, bsc. $0.02 check / $0.10 deep report on Base/Polygon/Arbitrum/World. Also legacy AI judgment endpoints for general verdicts and claim fact-checks.

- **Base URL:** `https://verdict.kopachelli.workers.dev`
- **Price:** 0.01-0.10 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/token/check`

Deterministic token trust check — honeypot simulation, liquidity, source verification, proxy/owner analysis. Evidence-cited.

Example:

`POST https://verdict.kopachelli.workers.dev/v1/token/check`

```json
{address, chain?}
```

### `POST /v1/token/report`

Deep report — adds bytecode capability analysis (mint/blacklist/pause/mutable-tax), holder concentration, deployer history

Example:

`POST https://verdict.kopachelli.workers.dev/v1/token/report`

```json
{address, chain?}
```

### `GET /v1/token/verdict/{chain}/{address}`

FREE readback of latest stored verdict JSON

Example:

`GET https://verdict.kopachelli.workers.dev/v1/token/verdict/base/0x833589fcd6edb6e08f4c7c32d4f71b54bda02913`

### `GET /v/token/{chain}/{address}`

FREE human-readable shareable verdict card (HTML)

Example:

`GET https://verdict.kopachelli.workers.dev/v/token/base/0x833589fcd6edb6e08f4c7c32d4f71b54bda02913`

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

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
