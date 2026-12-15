---
name: flow
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/flow
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# flow — x402 paid API

Flow blockchain access API: accounts, keys, and blocks

- **Base URL:** `https://specfleet.kopachelli.workers.dev/flow`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/accounts/{address}`

Flow account details: balance and keys

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | flow address, e.g. 0xf233dcee88fe0abe |

Example:

`GET https://specfleet.kopachelli.workers.dev/flow/v1/accounts/0xf233dcee88fe0abe`

### `GET /v1/accounts/{address}/keys`

Public keys for a Flow account

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | flow address |

Example:

`GET https://specfleet.kopachelli.workers.dev/flow/v1/accounts/0xf233dcee88fe0abe/keys`

### `GET /v1/blocks`

Flow blocks by height, 'sealed', or start/end range

| param | type | required | description |
|---|---|---|---|
| `height` | string | no | block height, 'sealed', or comma list |
| `start_height` | integer | no | range start |
| `end_height` | integer | no | range end |

Example:

`GET https://specfleet.kopachelli.workers.dev/flow/v1/blocks?height=sealed`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
