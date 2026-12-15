---
name: intact
category: interactomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/intact
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# intact — x402 paid API

IntAct molecular interaction database (EMBL-EBI): find protein-protein interactions for a gene or identifier, and fetch interactor details.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/intact`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/interactions/{query}`

Interactions involving an interactor (UniProt accession, gene symbol or IntAct ID, e.g. P04637 or P53).

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | interactor query e.g. P04637 |
| `pageSize` | string | no | max results |
| `page` | string | no | page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/intact/v1/interactions/P04637?pageSize=3`

### `GET /v1/interactor/{id}`

Interactor record by identifier (UniProt accession e.g. P04637).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | interactor ID e.g. P04637 |
| `species` | string | no | optional species filter e.g. human |

Example:

`GET https://specfleet.kopachelli.workers.dev/intact/v1/interactor/P04637?species=human`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
