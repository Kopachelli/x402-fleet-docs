---
name: biostudies
category: genomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/biostudies
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# biostudies — x402 paid API

EMBL-EBI BioStudies: search functional genomics studies (incl. Europe PMC links) and fetch study metadata.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/biostudies`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search BioStudies by query keyword.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | search query e.g. cancer |
| `page` | string | no | page number |
| `pageSize` | string | no | results per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/biostudies/v1/search?query=cancer&pageSize=3`

### `GET /v1/studies/{acc}`

Get BioStudies study metadata by accession (e.g. S-EPMC10139049).

| param | type | required | description |
|---|---|---|---|
| `acc` | string | no | study accession |

Example:

`GET https://specfleet.kopachelli.workers.dev/biostudies/v1/studies/S-EPMC10139049`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
