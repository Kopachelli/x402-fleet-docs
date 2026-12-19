---
name: ecb-rates
category: finance
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ecb-rates
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# ecb-rates — x402 paid API

European Central Bank exchange rates (EXR) data API: euro foreign exchange reference rates

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ecb-rates`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/rates/{key}`

ECB exchange rate series for a currency pair key (e.g. D.USD.EUR.SP00.A = USD per EUR spot)

| param | type | required | description |
|---|---|---|---|
| `key` | string | no | ECB series key, e.g. D.USD.EUR.SP00.A |
| `start` | string | no | Start date YYYY-MM-DD |
| `end` | string | no | End date YYYY-MM-DD |

Example:

`GET https://specfleet.kopachelli.workers.dev/ecb-rates/v1/rates/D.USD.EUR.SP00.A`

### `GET /v1/latest/{key}`

Latest 5 ECB exchange rate observations for a series key

| param | type | required | description |
|---|---|---|---|
| `key` | string | no | ECB series key, e.g. D.GBP.EUR.SP00.A |

Example:

`GET https://specfleet.kopachelli.workers.dev/ecb-rates/v1/latest/D.GBP.EUR.SP00.A`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
