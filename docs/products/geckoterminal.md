---
name: geckoterminal
category: crypto
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/geckoterminal
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# geckoterminal — x402 paid API

GeckoTerminal DEX pool and token data across networks

- **Base URL:** `https://specfleet.kopachelli.workers.dev/geckoterminal`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/networks`

List supported blockchain networks

Example:

`GET https://specfleet.kopachelli.workers.dev/geckoterminal/v1/networks`

### `GET /v1/search/pools`

Search DEX pools by token name or address

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | token name, symbol or contract address |

Example:

`GET https://specfleet.kopachelli.workers.dev/geckoterminal/v1/search/pools?query=pepe`

### `GET /v1/networks/{network}/tokens/{token}/pools`

List pools for a token on a network

| param | type | required | description |
|---|---|---|---|
| `network` | string | no | network id, e.g. eth, bsc, solana |
| `token` | string | no | token contract address |

Example:

`GET https://specfleet.kopachelli.workers.dev/geckoterminal/v1/networks/eth/tokens/0xdAC17F958D2ee523a2206206994597C13D831ec7/pools`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
