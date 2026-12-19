---
name: timestamp
category: proof
price_usdc: "0.005"
url: https://timestamp.kopachelli.workers.dev
endpoints: 2
networks: "eip155:8453"
---
# timestamp — x402 paid API

Use when an agent produces data whose existence and integrity must be provable later - generated content, decisions, observations, audit trails. Submit any text and receive a SHA-256 hash plus UTC receipt proving that exact data existed at that moment.

- **Base URL:** `https://timestamp.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/timestamp`
Example:

`GET https://timestamp.kopachelli.workers.dev/v1/timestamp?data=hello`

### `POST /v1/timestamp`
Example:

`POST https://timestamp.kopachelli.workers.dev{"data":"..."}`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
