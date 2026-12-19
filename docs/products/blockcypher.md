---
name: blockcypher
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/blockcypher
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# blockcypher — x402 paid API

BlockCypher Bitcoin data: blocks by height/hash, address balance and details

- **Base URL:** `https://specfleet.kopachelli.workers.dev/blockcypher`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/blocks/{ref}`

Bitcoin block by hash (mempool.space Esplora)

| param | type | required | description |
|---|---|---|---|
| `ref` | string | no | Block hash (64 hex chars) |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockcypher/v1/blocks/000000000019d6689c085ae165831e934ff763ae46a2a6c172b3f1b60a8ce26f`

### `GET /v1/address/{address}/balance`

Address stats incl. funded/spent totals (balance derivable)

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | bitcoin address |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockcypher/v1/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa/balance`

### `GET /v1/address/{address}`

Bitcoin address details with transaction refs

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | bitcoin address |
| `limit` | integer | no | number of tx refs |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockcypher/v1/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa?limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
