---
name: mempool-space
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/mempool-space
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# mempool-space — x402 paid API

Mempool.space Bitcoin mempool and blockchain data: tip, fees, addresses, transactions

- **Base URL:** `https://specfleet.kopachelli.workers.dev/mempool-space`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/blocks/tip/height`

Current Bitcoin tip block height

Example:

`GET https://specfleet.kopachelli.workers.dev/mempool-space/v1/blocks/tip/height`

### `GET /v1/blocks/tip/hash`

Current Bitcoin tip block hash

Example:

`GET https://specfleet.kopachelli.workers.dev/mempool-space/v1/blocks/tip/hash`

### `GET /v1/address/{address}`

Bitcoin address balance and transaction stats

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | bitcoin address |

Example:

`GET https://specfleet.kopachelli.workers.dev/mempool-space/v1/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`

### `GET /v1/tx/{txid}`

Bitcoin transaction details

| param | type | required | description |
|---|---|---|---|
| `txid` | string | no | transaction id |

Example:

`GET https://specfleet.kopachelli.workers.dev/mempool-space/v1/tx/4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b`

### `GET /v1/fees/recommended`

Recommended Bitcoin transaction fees

Example:

`GET https://specfleet.kopachelli.workers.dev/mempool-space/v1/fees/recommended`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
