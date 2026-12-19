---
name: crossref
category: academic
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/crossref
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# crossref — x402 paid API

Crossref scholarly metadata: search papers, journals, books by query; returns DOIs, citations, authors, abstracts. Use when an agent needs academic citation data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/crossref`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/works`

Search scholarly works (papers, books, datasets). Params: query, rows, sort (e.g. published desc), filter.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | Search terms |
| `rows` | string | no | Results count, max 1000 |
| `sort` | string | no |  |
| `filter` | string | no | e.g. from-pub-date:2024-01-01 |

Example:

`GET https://specfleet.kopachelli.workers.dev/crossref/v1/works?query=large%20language%20models&rows=3`

### `GET /v1/journals`

Search journals by query.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no |  |
| `rows` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/crossref/v1/journals?query=nature&rows=3`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
