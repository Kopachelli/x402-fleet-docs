---
name: clevelandart
category: art
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/clevelandart
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# clevelandart — x402 paid API

Cleveland Museum of Art Open Access API: artworks, artists, departments. CC0 open data, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/clevelandart`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/artworks`

Search/list artworks. Optional full-text q, limit/skip pagination, select fields.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Full-text search, e.g. monet |
| `limit` | string | no | Max results per page |
| `skip` | string | no | Offset for pagination |
| `select` | string | no | Comma-separated fields, e.g. title,artists,tombstone,images |

Example:

`GET https://specfleet.kopachelli.workers.dev/clevelandart/v1/artworks?q=monet&limit=5&select=title%2Cartists%2Ctombstone`

### `GET /v1/artworks/{id}`

Get a single artwork by accession number or object ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Accession number, e.g. 1924.642 or numeric id |

Example:

`GET https://specfleet.kopachelli.workers.dev/clevelandart/v1/artworks/1924.642`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
