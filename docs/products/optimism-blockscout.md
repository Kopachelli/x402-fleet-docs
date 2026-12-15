---
name: optimism-blockscout
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/optimism-blockscout
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# optimism-blockscout — x402 paid API

Optimism Blockscout explorer API: network stats, blocks, addresses, token and text search. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/optimism-blockscout`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/stats`

Optimism network statistics (blocks, txs, gas, coin price).

Example:

`GET https://specfleet.kopachelli.workers.dev/optimism-blockscout/v1/stats`

### `GET /v1/blocks`

Latest Optimism blocks.

| param | type | required | description |
|---|---|---|---|
| `type` | string | no | filter type |
| `items_count` | string | no | items per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/optimism-blockscout/v1/blocks?items_count=5`

### `GET /v1/addresses/{address}`

Address details: balance, transaction counts, token holdings.

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | 0x address |

Example:

`GET https://specfleet.kopachelli.workers.dev/optimism-blockscout/v1/addresses/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045`

### `GET /v1/search`

Search addresses, transactions, tokens, blocks by name or hash.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. vitalik.eth |

Example:

`GET https://specfleet.kopachelli.workers.dev/optimism-blockscout/v1/search?q=vitalik.eth`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
