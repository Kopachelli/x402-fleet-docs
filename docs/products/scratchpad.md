---
name: scratchpad
category: state
price_usdc: "0.005"
url: https://scratchpad.kopachelli.workers.dev
endpoints: 4
networks: "eip155:8453"
---
# scratchpad — x402 paid API

Persistent key-value store for agents (D1-backed, TTL, namespace-scoped)

- **Base URL:** `https://scratchpad.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/scratch`
Example:

`POST https://scratchpad.kopachelli.workers.dev{"ns":"my-ns","key":"k","value":{"msg":"hi"},"ttl_s":3600}`

### `GET /v1/scratch`
Example:

`GET https://scratchpad.kopachelli.workers.dev/v1/scratch?ns=my-ns&key=k`

### `DELETE /v1/scratch`
Example:

`DELETE https://scratchpad.kopachelli.workers.dev/v1/scratch?ns=my-ns&key=k`

### `GET /v1/scratch/keys`
Example:

`GET https://scratchpad.kopachelli.workers.dev/v1/scratch/keys?ns=my-ns`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
