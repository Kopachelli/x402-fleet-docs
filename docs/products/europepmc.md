---
name: europepmc
category: academic
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/europepmc
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# europepmc — x402 paid API

Europe PMC API: search biomedical literature (PubMed/PMC), fetch full text XML

- **Base URL:** `https://specfleet.kopachelli.workers.dev/europepmc`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Europe PMC articles

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | search query e.g. crispr |
| `pageSize` | string | no | results per page, default 5 |
| `resultType` | string | no | lite or core |

Example:

`GET https://specfleet.kopachelli.workers.dev/europepmc/v1/search?query=crispr&pageSize=5`

### `GET /v1/fulltext/{id}`

Get full text XML for an open access article (PMC id)

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | PMC id e.g. PMC3257301 |

Example:

`GET https://specfleet.kopachelli.workers.dev/europepmc/v1/fulltext/PMC3257301`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
