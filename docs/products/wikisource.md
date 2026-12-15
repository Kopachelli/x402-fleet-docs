---
name: wikisource
category: books
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/wikisource
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# wikisource — x402 paid API

Wikisource API: public-domain texts. Get page summaries or full-text search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/wikisource`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/summary/{title}`

Wikisource page summary for a public-domain work.

| param | type | required | description |
|---|---|---|---|
| `title` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/wikisource/v1/summary/Pride_and_Prejudice`

### `GET /v1/search`

Search Wikisource texts by keyword.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/wikisource/v1/search?query=sherlock%20holmes`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
