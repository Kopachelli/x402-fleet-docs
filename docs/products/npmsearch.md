---
name: npmsearch
category: npm
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/npmsearch
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# npmsearch — x402 paid API

npm package full-text search. Use when an agent needs to find packages by keyword, popularity, or quality score.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/npmsearch`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search npm registry; returns name, description, version, weekly downloads.

| param | type | required | description |
|---|---|---|---|
| `text` | string | no | Search keywords |
| `size` | number | no | Max results |
| `quality` | number | no | 0-1 quality weight |
| `popularity` | number | no | 0-1 popularity weight |

Example:

`GET https://specfleet.kopachelli.workers.dev/npmsearch/v1/search?text=markdown%20parser&size=5&quality=0.8&popularity=0.9`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
