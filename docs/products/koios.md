---
name: koios
category: cardano
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/koios
endpoints: 8
networks: "eip155:8453+137+42161+480"
---
# koios — x402 paid API

Koios Cardano API: chain tip, epochs, blocks, tokenomics totals, genesis and native asset metadata.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/koios`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 8
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/tip`

Latest Cardano chain tip seen by Koios.

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/tip`

### `GET /v1/epoch-info`

Epoch information; optionally a specific epoch number.

| param | type | required | description |
|---|---|---|---|
| `epoch_no` | string | no | Epoch number, mapped to _epoch_no |
| `include_next_epoch` | string | no | true/false, mapped to _include_next_epoch |

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/epoch-info?epoch_no=500&include_next_epoch=false`

### `GET /v1/epoch-params`

Epoch protocol parameters for a specific epoch.

| param | type | required | description |
|---|---|---|---|
| `epoch_no` | string | no | Epoch number, mapped to _epoch_no |

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/epoch-params?epoch_no=500`

### `GET /v1/blocks`

Recent blocks.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max blocks |
| `offset` | string | no | Offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/blocks?limit=5`

### `GET /v1/totals`

Historical Cardano tokenomic totals.

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/totals`

### `GET /v1/genesis`

Cardano genesis parameters.

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/genesis`

### `GET /v1/asset-list`

List native assets (paginated).

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | Max assets |
| `offset` | string | no | Offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/asset-list?limit=5`

### `GET /v1/asset-info`

Native asset information by policy id and optional asset name.

| param | type | required | description |
|---|---|---|---|
| `policy_id` | string | no | Asset policy id |
| `asset_name` | string | no | Asset name, may be empty for ADA-like/native entries |

Example:

`GET https://specfleet.kopachelli.workers.dev/koios/v1/asset-info?policy_id=00000000000410c2d9e01e8ec78ab1dc6bbc383fae76cbe2689beb02&asset_name=`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
