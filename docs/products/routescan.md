---
name: routescan
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/routescan
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# routescan — x402 paid API

Routescan multi-chain EVM explorer API: blocks and address transactions

- **Base URL:** `https://specfleet.kopachelli.workers.dev/routescan`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{chain}/blocks`

Latest blocks on an EVM chain (chain id: 1=ethereum, 8453=base, 137=polygon)

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | EVM chain id |
| `limit` | integer | no | items per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/routescan/v1/1/blocks?limit=5`

### `GET /v1/{chain}/address/{address}/transactions`

Transactions for an address on an EVM chain

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | EVM chain id |
| `address` | string | no | wallet address |

Example:

`GET https://specfleet.kopachelli.workers.dev/routescan/v1/1/address/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045/transactions`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
