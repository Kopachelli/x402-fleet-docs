---
name: holidays
category: calendar
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/holidays
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# holidays — x402 paid API

Public holidays by country and year (Nager.Date)

- **Base URL:** `https://specfleet.kopachelli.workers.dev/holidays`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/holidays/{year}/{countryCode}`

Public holidays for a country code, e.g. US, DE

| param | type | required | description |
|---|---|---|---|
| `year` | string | no | Year, e.g. 2026 |
| `countryCode` | string | no | ISO country code |

Example:

`GET https://specfleet.kopachelli.workers.dev/holidays/v1/holidays/2026/US`

### `GET /v1/longweekend/{year}/{countryCode}`

Long weekends for a country in a year

| param | type | required | description |
|---|---|---|---|
| `year` | string | no |  |
| `countryCode` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/holidays/v1/longweekend/2026/US`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
