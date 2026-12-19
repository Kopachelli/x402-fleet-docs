---
name: openfoodfacts
category: food
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/openfoodfacts
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# openfoodfacts — x402 paid API

Open Food Facts API: product nutrition data by barcode plus full-text product search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/openfoodfacts`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/product/{code}`

Product record by barcode e.g. 3017620422003.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | barcode |

Example:

`GET https://specfleet.kopachelli.workers.dev/openfoodfacts/v1/product/3017620422003`

### `GET /v1/search`

Search products by name/brand/category.

| param | type | required | description |
|---|---|---|---|
| `search_terms` | string | no | search text |
| `page_size` | string | no | max results |
| `countries` | string | no | country filter e.g. france |

Example:

`GET https://specfleet.kopachelli.workers.dev/openfoodfacts/v1/search?search_terms=nutella&page_size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
