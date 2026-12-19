---
name: frankfurter
category: finance
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/frankfurter
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# frankfurter — x402 paid API

Historical + current fiat exchange rates (ECB via Frankfurter, no key)

- **Base URL:** `https://specfleet.kopachelli.workers.dev/frankfurter`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/latest`

Latest ECB reference rates

| param | type | required | description |
|---|---|---|---|
| `from` | string | no | Base currency, e.g. USD |
| `to` | string | no | Comma-separated targets |

Example:

`GET https://specfleet.kopachelli.workers.dev/frankfurter/v1/latest?from=USD&to=EUR%2CGBP`

### `GET /v1/historical/{date}`

Exchange rates on a past date, YYYY-MM-DD

| param | type | required | description |
|---|---|---|---|
| `date` | string | no | Date YYYY-MM-DD |
| `from` | string | no |  |
| `to` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/frankfurter/v1/historical/2024-01-15?from=USD&to=EUR`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
