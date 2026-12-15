---
name: quickgo
category: gene-ontology
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/quickgo
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# quickgo — x402 paid API

EBI QuickGO Gene Ontology API: search GO terms, fetch term details, and query annotations.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/quickgo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search GO terms by keyword.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | search query e.g. kinase |
| `limit` | string | no | max results |
| `taxonId` | string | no | restrict to taxon e.g. 9606 |

Example:

`GET https://specfleet.kopachelli.workers.dev/quickgo/v1/search?query=kinase&limit=5`

### `GET /v1/term/{go_id}`

Full GO term detail by accession e.g. GO:0008150.

| param | type | required | description |
|---|---|---|---|
| `go_id` | string | no | GO accession e.g. GO:0008150 |

Example:

`GET https://specfleet.kopachelli.workers.dev/quickgo/v1/term/GO%3A0008150`

### `GET /v1/annotations`

GO annotations (gene-to-term associations) filtered by GO term or gene product.

| param | type | required | description |
|---|---|---|---|
| `goId` | string | no | GO term e.g. GO:0008150 |
| `taxonId` | string | no | taxon e.g. 9606 |
| `limit` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/quickgo/v1/annotations?goId=GO%3A0008150&taxonId=9606&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
