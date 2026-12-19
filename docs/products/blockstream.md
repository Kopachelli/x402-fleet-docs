---
name: blockstream
category: bitcoin
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/blockstream
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# blockstream — x402 paid API

Blockstream Esplora Bitcoin API: blocks, addresses, transactions. Free, no key, no rate limit issues.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/blockstream`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/blocks/tip`

Latest Bitcoin block height.

Example:

`GET https://specfleet.kopachelli.workers.dev/blockstream/v1/blocks/tip`

### `GET /v1/block/{hash}`

Block details by hash.

| param | type | required | description |
|---|---|---|---|
| `hash` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockstream/v1/block/000000000000000000006c8363e378e62c34e53f6d390f5be26a3d996c0ea6d8`

### `GET /v1/address/{address}`

Address info: chain stats, mempool stats, funded txs.

| param | type | required | description |
|---|---|---|---|
| `address` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/blockstream/v1/address/1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
