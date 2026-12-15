---
name: bugzilla
category: bugzilla
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/bugzilla
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# bugzilla — x402 paid API

Mozilla Bugzilla REST API: search and list bugs.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/bugzilla`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/bugs`

Search Mozilla Bugzilla bugs by status, product, or keyword.

| param | type | required | description |
|---|---|---|---|
| `bug_status` | string | no | Bug status, e.g. UNCONFIRMED, NEW, RESOLVED |
| `quicksearch` | string | no | Keyword search across bugs |
| `product` | string | no | Filter by product |
| `component` | string | no | Filter by component |
| `limit` | string | no | Max results, default 10 |
| `offset` | string | no | Pagination offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/bugzilla/v1/bugs?bug_status=UNCONFIRMED&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
