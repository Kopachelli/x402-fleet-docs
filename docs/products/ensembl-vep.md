---
name: ensembl-vep
category: ensembl
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ensembl-vep
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# ensembl-vep — x402 paid API

Use when an agent has genetic variant coordinates and needs to know what those variants actually do - consequence type, SIFT/PolyPhen deleteriousness, regulatory impact - before drawing biological or clinical conclusions. Ensembl Variant Effect Predictor, the standard annotation engine.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ensembl-vep`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/vep/{species}/id/{id}`

VEP annotation for a variant ID (e.g. rs699) in a species (e.g. human).

| param | type | required | description |
|---|---|---|---|
| `species` | string | no | species name e.g. human |
| `id` | string | no | variant ID e.g. rs699 |
| `canonical` | string | no | set to 1 for canonical transcripts only |

Example:

`GET https://specfleet.kopachelli.workers.dev/ensembl-vep/v1/vep/human/id/rs699?canonical=1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
