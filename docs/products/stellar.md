---
name: stellar
category: stellar
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/stellar
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# stellar — x402 paid API

Stellar Horizon API: account info, balances, transactions for Stellar addresses. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/stellar`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/account/{id}`

Stellar account: balances, signers, thresholds, sequence.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | G... account id |

Example:

`GET https://specfleet.kopachelli.workers.dev/stellar/v1/account/GAHK7EEG2WWHVKDNT4CEQFZGKF2LGDSW2IVM4S5DP42RBW3K6BTODB4A`

### `GET /v1/asset/{code}/{issuer}`

Stellar asset info by code+issuer e.g. USDC on stellar.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no |  |
| `issuer` | string | no | G... issuer address |

Example:

`GET https://specfleet.kopachelli.workers.dev/stellar/v1/asset/USDC/GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
