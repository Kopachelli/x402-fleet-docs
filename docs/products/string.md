---
name: string
category: string
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/string
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# string — x402 paid API

STRING protein-protein interaction network: interaction partners, network JSON, and homology mapping by protein identifiers.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/string`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/network`

Full interaction network JSON for a list of protein identifiers.

| param | type | required | description |
|---|---|---|---|
| `identifiers` | string | no | protein identifiers, space-separated e.g. 'BRCA1 TP53' |
| `species` | string | no | NCBI taxon ID e.g. 9606 for human |
| `required_score` | string | no | min confidence score 0-1000 |
| `limit` | string | no | max interaction partners per protein |

Example:

`GET https://specfleet.kopachelli.workers.dev/string/v1/network?identifiers=BRCA1%20TP53&species=9606`

### `GET /v1/interaction-partners`

Interaction partners for proteins (flat list).

| param | type | required | description |
|---|---|---|---|
| `identifiers` | string | no | protein identifiers, space-separated |
| `species` | string | no | NCBI taxon ID e.g. 9606 |
| `required_score` | string | no | min confidence score 0-1000 |

Example:

`GET https://specfleet.kopachelli.workers.dev/string/v1/interaction-partners?identifiers=BRCA1&species=9606`

### `GET /v1/homology`

Homology mapping between proteins in different species.

| param | type | required | description |
|---|---|---|---|
| `identifiers` | string | no | protein identifiers, space-separated |
| `species` | string | no | NCBI taxon ID e.g. 9606 |

Example:

`GET https://specfleet.kopachelli.workers.dev/string/v1/homology?identifiers=ENSP00000269305&species=9606`

### `GET /v1/version`

STRING database version info.

Example:

`GET https://specfleet.kopachelli.workers.dev/string/v1/version`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
