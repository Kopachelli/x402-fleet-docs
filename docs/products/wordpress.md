---
name: wordpress
category: wordpress
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/wordpress
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# wordpress — x402 paid API

WordPress.com public REST API: posts, post detail, and categories for public sites

- **Base URL:** `https://specfleet.kopachelli.workers.dev/wordpress`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/sites/{site}/posts`

Search/list posts on a public WordPress.com site

| param | type | required | description |
|---|---|---|---|
| `site` | string | no | site domain, e.g. en.blog.wordpress.com |
| `search` | string | no | optional search text |
| `number` | string | no | max posts, default 5 |

Example:

`GET https://specfleet.kopachelli.workers.dev/wordpress/v1/sites/en.blog.wordpress.com/posts?search=wordpress&number=3`

### `GET /v1/sites/{site}/posts/{id}`

Get a single WordPress.com post

| param | type | required | description |
|---|---|---|---|
| `site` | string | no | site domain |
| `id` | string | no | post id |

Example:

`GET https://specfleet.kopachelli.workers.dev/wordpress/v1/sites/en.blog.wordpress.com/posts/95088`

### `GET /v1/sites/{site}/categories`

List categories on a public WordPress.com site

| param | type | required | description |
|---|---|---|---|
| `site` | string | no | site domain |
| `number` | string | no | max categories, default 5 |

Example:

`GET https://specfleet.kopachelli.workers.dev/wordpress/v1/sites/en.blog.wordpress.com/categories?number=3`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
