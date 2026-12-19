---
name: arxiv
category: arxiv
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/arxiv
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# arxiv — x402 paid API

arXiv paper search (export API, Atom XML). Use when an agent needs recent research papers in physics, CS, math.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/arxiv`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search arXiv papers; returns Atom XML (parse client-side).

| param | type | required | description |
|---|---|---|---|
| `search_query` | string | no | Query e.g. all:electron or ti:transformer |
| `max_results` | number | no | Default 5 |
| `sortBy` | string | no |  |
| `sortOrder` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/arxiv/v1/search?search_query=all%3Aquantum%2Bcomputing&max_results=3&sortBy=submittedDate&sortOrder=descending`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
