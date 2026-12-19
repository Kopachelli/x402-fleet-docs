---
name: ebisearch
category: ebi
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ebisearch
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# ebisearch — x402 paid API

EMBL-EBI Search REST API: unified full-text search across all EMBL-EBI resources including ChEBI, ArrayExpress, BioImage Archive, EMDB, EMPIAR, IntAct, MetaboLights, BioStudies, UniProt, Europe PMC, PRIDE and many more. JSON output.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ebisearch`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{source}`

Search an EMBL-EBI data resource by query keyword. Common sources: chebi, arrayexpress, bioimages, emdb, empiar, intact, metabolights, biostudies, pride, uniprot, europepmc, ena, interpro.

| param | type | required | description |
|---|---|---|---|
| `source` | string | no | EBI source name e.g. chebi, emdb, empiar, intact, arrayexpress, bioimages |
| `query` | string | no | search query e.g. insulin |
| `pageSize` | string | no | max results |
| `page` | string | no | result offset |
| `sort` | string | no | sort field e.g. id desc |
| `fields` | string | no | comma-separated fields to return |

Example:

`GET https://specfleet.kopachelli.workers.dev/ebisearch/v1/chebi?query=insulin&pageSize=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
