---
name: gxa
category: genomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gxa
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# gxa — x402 paid API

Expression Atlas (EMBL-EBI): list RNA-seq/baseline and differential expression experiments and fetch full experiment metadata by accession (e.g. E-MTAB-4045).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gxa`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/experiments`

List Expression Atlas experiments (paginated).

| param | type | required | description |
|---|---|---|---|
| `page` | string | no | page number |
| `pageSize` | string | no | results per page |
| `species` | string | no | filter by species e.g. Homo sapiens |

Example:

`GET https://specfleet.kopachelli.workers.dev/gxa/v1/experiments?pageSize=5`

### `GET /v1/experiments/{acc}`

Full experiment metadata and column headers by accession (e.g. E-MTAB-4045).

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | experiment accession e.g. E-MTAB-4045 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gxa/v1/experiments/E-MTAB-4045`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
