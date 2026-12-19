---
name: rcsb
category: structural-biology
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/rcsb
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# rcsb — x402 paid API

RCSB Protein Data Bank REST API: PDB entry metadata (structure, cell, citation) and chemical component records.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/rcsb`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/entry/{id}`

Full PDB entry record by 4-character ID (e.g. 4HHB).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PDB ID e.g. 4HHB |

Example:

`GET https://specfleet.kopachelli.workers.dev/rcsb/v1/entry/4HHB`

### `GET /v1/chemcomp/{id}`

Chemical component record by 3-letter code (e.g. ATP).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | chemical component ID e.g. ATP |

Example:

`GET https://specfleet.kopachelli.workers.dev/rcsb/v1/chemcomp/ATP`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
