---
name: hn
category: news
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/hn
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# hn — x402 paid API

Hacker News stories and comments via Algolia HN API. Use when an agent needs tech news, front-page stories, or comment threads without scraping.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/hn`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/top`

Top Hacker News stories right now (title, url, points, comments count).

| param | type | required | description |
|---|---|---|---|
| `hitsPerPage` | number | no | Max stories, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/hn/v1/top?hitsPerPage=5`

### `GET /v1/search`

Full-text search across all HN stories and comments.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | Search text |
| `tags` | string | no | Filter: story, comment, ask_hn... |
| `hitsPerPage` | number | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/hn/v1/search?query=cloudflare%20workers&hitsPerPage=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
