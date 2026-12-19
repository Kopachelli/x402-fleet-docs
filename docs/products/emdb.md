---
name: emdb
category: structural-biology
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/emdb
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# emdb — x402 paid API

EMDB (Electron Microscopy Data Bank, EMBL-EBI): fetch 3D EM map entry metadata by accession (e.g. EMD-3061) and full-text search entries.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/emdb`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/entry/{id}`

Full metadata for an EMDB entry by accession (e.g. EMD-3061).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | EMDB accession e.g. EMD-3061 |

Example:

`GET https://specfleet.kopachelli.workers.dev/emdb/v1/entry/EMD-3061`

### `GET /v1/search/{query}/{page}`

Full-text search EMDB entries, paginated (page = offset).

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | search text e.g. insulin, ribosome |
| `page` | string | no | result offset / page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/emdb/v1/search/insulin/0`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
