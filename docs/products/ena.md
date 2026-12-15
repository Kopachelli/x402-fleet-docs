---
name: ena
category: genomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ena
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# ena — x402 paid API

ENA (European Nucleotide Archive) portal search: query sequencing runs/samples by ENA query syntax, TSV output.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ena`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/runs`

Search ENA sequencing runs (read_run) by query. TSV output.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | ENA query, e.g. tax_eq(9606) or study_accession=PRJEB... |
| `limit` | string | no | max results |
| `format` | string | no | tsv, json, fasta, fastq, bam, cram |

Example:

`GET https://specfleet.kopachelli.workers.dev/ena/v1/runs?q=tax_eq(9606)&limit=5`

### `GET /v1/samples`

Search ENA samples by query. TSV output.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | ENA query, e.g. tax_eq(9606) |
| `limit` | string | no | max results |
| `format` | string | no | tsv, json, fasta |

Example:

`GET https://specfleet.kopachelli.workers.dev/ena/v1/samples?q=tax_eq(9606)&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
