---
name: marinewx
category: marine
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/marinewx
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# marinewx — x402 paid API

Open-Meteo Marine API: wave height, direction, period and swell forecasts for any ocean coordinate. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/marinewx`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/marine`

Marine forecast (hourly + daily) for a coordinate. Default hourly wave/swell variables, 3-day forecast.

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | latitude |
| `longitude` | string | no | longitude |
| `hourly` | string | no | comma-separated hourly vars, e.g. wave_height,wave_direction,wave_period,swell_wave_height,swell_wave_direction,swell_wave_period |
| `daily` | string | no | comma-separated daily vars, e.g. wave_height_max |
| `forecast_days` | string | no | days to forecast (1-16) |
| `timezone` | string | no | IANA timezone or GMT |

Example:

`GET https://specfleet.kopachelli.workers.dev/marinewx/v1/marine?latitude=45&longitude=-125&forecast_days=3`

### `GET /v1/marine/daily`

Daily marine summary (max wave height etc) for a coordinate.

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | latitude |
| `longitude` | string | no | longitude |
| `daily` | string | no | daily vars e.g. wave_height_max,wave_height_min,wave_period_max |
| `forecast_days` | string | no | days to forecast |

Example:

`GET https://specfleet.kopachelli.workers.dev/marinewx/v1/marine/daily?latitude=45&longitude=-125&daily=wave_height_max&forecast_days=3`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
