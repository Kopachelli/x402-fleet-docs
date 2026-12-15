---
name: llama-yields
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/llama-yields
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# llama-yields — x402 paid API

DeFiLlama stablecoin and yield market data: stablecoin list with prices, historical market cap, and DeFi yield pools. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/llama-yields`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/stablecoins`

All pegged assets/stablecoins with peg type, chain breakdown and current price

| param | type | required | description |
|---|---|---|---|
| `includePrices` | string | no | true to include USD price per stablecoin |
| `price_data` | string | no | true for circulating/price history data |

Example:

`GET https://specfleet.kopachelli.workers.dev/llama-yields/v1/stablecoins?includePrices=true`

### `GET /v1/stablecoin-history`

Daily historical total stablecoin market cap, pegged USD and pegged other

Example:

`GET https://specfleet.kopachelli.workers.dev/llama-yields/v1/stablecoin-history`

### `GET /v1/yield-pools`

All DeFi yield pools across chains with TVL, APY base/reward and project info

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | filter e.g. Ethereum, Solana |
| `project` | string | no |  |
| `pool` | string | no |  |
| `sort` | string | no | e.g. apy, apyBase, tvlUsd |

Example:

`GET https://specfleet.kopachelli.workers.dev/llama-yields/v1/yield-pools?chain=Ethereum&sort=apy`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
