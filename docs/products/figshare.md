---
name: figshare
category: research
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/figshare
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# figshare — x402 paid API

Figshare public API: research data articles, files and collections metadata. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/figshare`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/articles`

List/browse public figshare articles with pagination and ordering.

| param | type | required | description |
|---|---|---|---|
| `page_size` | string | no | items per page (max 1000) |
| `page` | string | no | page number |
| `order` | string | no | field to order by, e.g. published_date |
| `order_direction` | string | no | asc or desc |

Example:

`GET https://specfleet.kopachelli.workers.dev/figshare/v1/articles?page_size=5`

### `GET /v1/articles/{id}`

Article metadata by numeric article ID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | article id, e.g. 34874592 |

Example:

`GET https://specfleet.kopachelli.workers.dev/figshare/v1/articles/34874592`

### `GET /v1/articles/{id}/files`

File list for an article with download URLs.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | article id |

Example:

`GET https://specfleet.kopachelli.workers.dev/figshare/v1/articles/34874592/files`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
