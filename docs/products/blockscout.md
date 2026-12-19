---
name: blockscout
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/blockscout
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# blockscout — x402 paid API

Blockscout Ethereum explorer data: stats, blocks, addresses, search, tokens

- **Base URL:** `https://specfleet.kopachelli.workers.dev/blockscout`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/stats`

Ethereum network statistics (blocks, txs, gas, market cap)

Example:

`GET https://specfleet.kopachelli.workers.dev/blockscout/v1/stats`

### `GET /v1/blocks`

Latest Ethereum blocks

| param | type | required | description |
|---|---|---|---|
| `type` | string | no | filter, e.g. latest |
| `items_count` | integer | no | items per page |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockscout/v1/blocks?type=latest&items_count=5`

### `GET /v1/addresses/{address}`

Ethereum address details: balance, tx count, token holdings

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | ethereum address |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockscout/v1/addresses/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045`

### `GET /v1/search`

Search addresses, txs, tokens, blocks by name or hash

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. vitalik.eth |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockscout/v1/search?q=vitalik.eth`

### `GET /v1/tokens`

Search ERC-20 tokens by name or symbol

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. usdc |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockscout/v1/tokens?q=usdc`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
