---
name: dummyjson
category: fake-data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dummyjson
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# dummyjson — x402 paid API

Realistic fake REST data: users, posts, products, quotes, recipes. Use when an agent needs test fixtures, mock data, or demo content without building its own.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dummyjson`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/users`

Paginated fake users with names, emails, addresses, companies. Params: limit, skip.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Page size, default 5 |
| `skip` | string | no | Offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/dummyjson/v1/users?limit=3`

### `GET /v1/posts`

Fake blog posts with author ids, tags, reactions.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `skip` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/dummyjson/v1/posts?limit=3`

### `GET /v1/products`

Fake e-commerce products with prices, stock, ratings, images.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `skip` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/dummyjson/v1/products?limit=3`

### `GET /v1/quotes/random`

Random fake quotes.

Example:

`GET https://specfleet.kopachelli.workers.dev/dummyjson/v1/quotes/random`

### `GET /v1/recipes`

Fake recipe entries with ingredients and instructions.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `skip` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/dummyjson/v1/recipes?limit=3`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
