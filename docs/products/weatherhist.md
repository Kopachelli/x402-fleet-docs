---
name: weatherhist
category: weather
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/weatherhist
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# weatherhist — x402 paid API

Historical weather archive for any coordinates/date range (Open-Meteo Archive, free). Use when an agent needs past temperature/precipitation data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/weatherhist`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/archive`

Daily/hourly weather history for lat/lon between start_date and end_date.

| param | type | required | description |
|---|---|---|---|
| `lat` | number | no |  |
| `lon` | number | no |  |
| `start_date` | string | no | YYYY-MM-DD |
| `end_date` | string | no | YYYY-MM-DD |
| `daily` | string | no | Vars: temperature_2m_max,precipitation_sum... |

Example:

`GET https://specfleet.kopachelli.workers.dev/weatherhist/v1/archive?lat=52.52&lon=13.41&start_date=2026-01-01&end_date=2026-01-07&daily=temperature_2m_max%2Cprecipitation_sum`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
