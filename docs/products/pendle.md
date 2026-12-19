---
name: pendle
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pendle
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# pendle — x402 paid API

Pendle yield trading API: markets list, active markets, market details

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pendle`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{chain}/markets`

List Pendle markets on a chain (1=ethereum, 42161=arbitrum, 10=optimism)

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | chain id |
| `limit` | integer | no | items per page |
| `skip` | integer | no | pagination offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/pendle/v1/42161/markets?limit=10`

### `GET /v1/{chain}/markets/active`

List currently active Pendle markets

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | chain id |

Example:

`GET https://specfleet.kopachelli.workers.dev/pendle/v1/1/markets/active`

### `GET /v1/{chain}/markets/{address}`

Details for a Pendle market by contract address

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | chain id |
| `address` | string | no | market contract address |

Example:

`GET https://specfleet.kopachelli.workers.dev/pendle/v1/1/markets/0x34280882267ffa6383b363e278b027be083bbe3b`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
