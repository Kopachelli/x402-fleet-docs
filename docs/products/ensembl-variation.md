---
name: ensembl-variation
category: ensembl
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ensembl-variation
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# ensembl-variation — x402 paid API

Use when an agent needs known variant data - allele frequencies, clinical significance, population genetics - for specific genomic positions or genes from Ensembl Variation.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ensembl-variation`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/variation/{species}/{id}`

Variant record by rs ID or variant stable ID for a species (e.g. human/rs699).

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. human, mouse |
| `id` | string | no | variant ID e.g. rs699 |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-variation/v1/variation/human/rs699`

### `GET /v1/overlap/region/{species}/{region}`

Features overlapping a genomic region; use feature=variation for variants.

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. human |
| `region` | string | no | region e.g. 7:140453136-140624564 |
| `feature` | string | no | feature type e.g. variation, gene, somatic_variation |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-variation/v1/overlap/region/human/7%3A100020000-100030000?feature=variation`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
