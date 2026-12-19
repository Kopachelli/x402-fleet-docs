---
name: ensembl-xrefs
category: ensembl
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ensembl-xrefs
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# ensembl-xrefs — x402 paid API

Use when an agent needs to map identifiers between biological databases - Ensembl to UniProt, RefSeq, HGNC and back - using Ensembl cross-references.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ensembl-xrefs`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/xrefs/id/{id}`

All external cross-references for an Ensembl object by stable ID (e.g. ENSG00000141510).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Ensembl ID e.g. ENSG00000141510 |
| `object_type` | string | no | optional object type e.g. gene, transcript |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-xrefs/v1/xrefs/id/ENSG00000141510`

### `GET /v1/xrefs/symbol/{species}/{id}`

Cross-references by gene symbol or external ID for a species (e.g. homo_sapiens/BRCA1).

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. homo_sapiens |
| `id` | string | no | gene symbol e.g. BRCA1 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-xrefs/v1/xrefs/symbol/homo_sapiens/BRCA1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
