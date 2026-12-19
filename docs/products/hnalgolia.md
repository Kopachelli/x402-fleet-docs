---
name: hnalgolia
category: hackernews
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/hnalgolia
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# hnalgolia — x402 paid API

Hacker News Algolia API: full-text search over all HN stories and comments with points, author, date. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/hnalgolia`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search HN stories/comments. Params: query, tags (story/comment/ask_hn/show_hn/front_page), hitsPerPage.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no |  |
| `tags` | string | no |  |
| `hitsPerPage` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/hnalgolia/v1/search?query=ai%20agents&tags=story&hitsPerPage=5`

### `GET /v1/frontpage`

Current HN front page stories.

| param | type | required | description |
|---|---|---|---|
| `hitsPerPage` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/hnalgolia/v1/frontpage?hitsPerPage=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
