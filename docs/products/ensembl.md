---
name: ensembl
category: ensembl
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ensembl
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# ensembl — x402 paid API

Use when an agent needs reference genome data - gene lookups, sequences, annotations - from Ensembl, the authoritative vertebrate genomics resource.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ensembl`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/info/ping`

API status check.

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl/v1/info/ping`

### `GET /v1/lookup/{species}/{symbol}`

Look up a gene by symbol, e.g. homo_sapiens/BRCA1.

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. homo_sapiens |
| `symbol` | string | no | gene symbol e.g. BRCA1 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl/v1/lookup/homo_sapiens/BRCA1`

### `GET /v1/lookup/id/{id}`

Look up any Ensembl object by stable ID (gene, transcript, protein).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Ensembl ID e.g. ENSG00000141510 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl/v1/lookup/id/ENSG00000141510`

### `GET /v1/sequence/{id}`

Retrieve the sequence (DNA/protein) for an Ensembl stable ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Ensembl ID e.g. ENSG00000141510 or ENST00000269305 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl/v1/sequence/ENST00000269305`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
