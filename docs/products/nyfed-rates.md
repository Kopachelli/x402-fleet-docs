---
name: nyfed-rates
category: finance
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nyfed-rates
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# nyfed-rates — x402 paid API

New York Fed markets API: SOFR, EFFR and SOMA summary data

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nyfed-rates`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/sofr`

Secured Overnight Financing Rate (SOFR) daily values over a date range

| param | type | required | description |
|---|---|---|---|
| `startDate` | string | no | Start date YYYY-MM-DD |
| `endDate` | string | no | End date YYYY-MM-DD |

Example:

`GET https://specfleet.kopachelli.workers.dev/nyfed-rates/v1/sofr?startDate=2024-01-01&endDate=2024-01-31`

### `GET /v1/effr`

Effective Federal Funds Rate (EFFR) daily values over a date range

| param | type | required | description |
|---|---|---|---|
| `startDate` | string | no | Start date YYYY-MM-DD |
| `endDate` | string | no | End date YYYY-MM-DD |

Example:

`GET https://specfleet.kopachelli.workers.dev/nyfed-rates/v1/effr?startDate=2024-01-01&endDate=2024-01-31`

### `GET /v1/soma`

SOMA portfolio holdings summary

Example:

`GET https://specfleet.kopachelli.workers.dev/nyfed-rates/v1/soma`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
