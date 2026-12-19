---
name: hypothes
category: annotations
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/hypothes
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# hypothes — x402 paid API

Hypothes.is public annotations API: search public annotations by URL, text, tags or user, and fetch a single annotation by ID. No key needed for public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/hypothes`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search public annotations. Filter by url/uri, text, tags, user or order.

| param | type | required | description |
|---|---|---|---|
| `url` | string | no | exact URL to match annotations for |
| `uri` | string | no | URI prefix match |
| `text` | string | no | full-text search within annotations |
| `tags` | string | no | comma-separated tags |
| `user` | string | no | username e.g. acct:user@hypothes.is |
| `order` | string | no | asc or desc |
| `sort` | string | no | created or updated |

Example:

`GET https://specfleet.kopachelli.workers.dev/hypothes/v1/search?url=https%3A%2F%2Fexample.com&order=desc`

### `GET /v1/annotations/{id}`

Fetch a single public annotation by ID (e.g. TpWBKuRXEfGJP38sG9SSdw).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | annotation ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/hypothes/v1/annotations/TpWBKuRXEfGJP38sG9SSdw`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
