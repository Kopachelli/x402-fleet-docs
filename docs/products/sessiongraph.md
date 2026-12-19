---
name: sessiongraph
category: state
price_usdc: "0.005"
url: https://sessiongraph.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453"
---
# sessiongraph — x402 paid API

Typed node/edge knowledge graph for agent memory, BFS traversal

- **Base URL:** `https://sessiongraph.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/node`
Example:

`POST https://sessiongraph.kopachelli.workers.dev{"ns":"mine","id":"agent1","label":"..."}`

### `POST /v1/edge`
Example:

`POST https://sessiongraph.kopachelli.workers.dev{"ns":"mine","from":"a","to":"b","rel":"uses"}`

### `GET /v1/graph`
Example:

`GET https://sessiongraph.kopachelli.workers.dev/v1/graph?ns=mine&root=agent1&depth=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
