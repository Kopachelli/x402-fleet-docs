---
name: cosmos-lcd
category: cosmos
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/cosmos-lcd
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# cosmos-lcd — x402 paid API

Cosmos LCD REST API via rest.cosmos.directory: latest/recent blocks, node info, denom metadata and governance proposals for many Cosmos chains.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/cosmos-lcd`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{chain}/blocks/latest`

Latest block for a Cosmos chain (osmosis, celestia, injective, dydx, juno, terra, archway, sei, noble, ...).

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain slug, e.g. osmosis |

Example:

`GET https://specfleet.kopachelli.workers.dev/cosmos-lcd/v1/osmosis/blocks/latest`

### `GET /v1/{chain}/blocks/{height}`

Block by height for a Cosmos chain.

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain slug, e.g. osmosis |
| `height` | string | no | Block height |

Example:

`GET https://specfleet.kopachelli.workers.dev/cosmos-lcd/v1/osmosis/blocks/76268505`

### `GET /v1/{chain}/node-info`

Tendermint node info for a Cosmos chain.

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain slug, e.g. osmosis |

Example:

`GET https://specfleet.kopachelli.workers.dev/cosmos-lcd/v1/osmosis/node-info`

### `GET /v1/{chain}/denoms`

Bank denom metadata for a Cosmos chain.

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain slug, e.g. osmosis |
| `limit` | string | no | pagination.limit |
| `offset` | string | no | pagination.offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/cosmos-lcd/v1/osmosis/denoms?limit=5`

### `GET /v1/{chain}/proposals`

Governance proposals for a Cosmos chain (where the chain exposes gov/v1beta1).

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain slug, e.g. osmosis |
| `limit` | string | no | pagination.limit |
| `offset` | string | no | pagination.offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/cosmos-lcd/v1/osmosis/proposals?limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
