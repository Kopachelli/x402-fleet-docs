---
name: hedera
category: hedera
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/hedera
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# hedera — x402 paid API

Hedera mirror node API: account info, transactions, tokens for Hedera addresses. Free public mirror.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/hedera`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/account/{id}`

Hedera account info: balance, key, memo, created.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | 0.0.x account id |

Example:

`GET https://specfleet.kopachelli.workers.dev/hedera/v1/account/0.0.2`

### `GET /v1/network/supply`

HBAR total/treasury/released supply.

Example:

`GET https://specfleet.kopachelli.workers.dev/hedera/v1/network/supply`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
