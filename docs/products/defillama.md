---
name: defillama
category: defi
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/defillama
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# defillama — x402 paid API

DefiLlama DeFi data: chain list, protocol TVL, historical chain TVL, token prices. Use when an agent needs crypto/DeFi analytics.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/defillama`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/chains`

All chains with current TVL.

Example:

`GET https://specfleet.kopachelli.workers.dev/defillama/v1/chains`

### `GET /v1/tvl/{chain}`

Historical TVL for a chain, e.g. Ethereum, Solana, Bitcoin.

| param | type | required | description |
|---|---|---|---|
| `chain` | string | no | Chain name |

Example:

`GET https://specfleet.kopachelli.workers.dev/defillama/v1/tvl/Ethereum`

### `GET /v1/price/{coins}`

Token prices; coins format coingecko:bitcoin or coingecko:ethereum,comma-separated.

| param | type | required | description |
|---|---|---|---|
| `coins` | string | no | e.g. coingecko:bitcoin,coingecko:ethereum |

Example:

`GET https://specfleet.kopachelli.workers.dev/defillama/v1/price/coingecko%3Abitcoin`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
