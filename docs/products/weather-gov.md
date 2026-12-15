---
name: weather-gov
category: weather
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/weather-gov
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# weather-gov — x402 paid API

US National Weather Service API (api.weather.gov): points lookup, active alerts and gridpoint forecasts

- **Base URL:** `https://specfleet.kopachelli.workers.dev/weather-gov`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/points/{lat}/{lon}`

NWS gridpoint metadata for a lat/lon location

| param | type | required | description |
|---|---|---|---|
| `lat` | string | no | Latitude, e.g. 40.7128 |
| `lon` | string | no | Longitude, e.g. -74.0060 |

Example:

`GET https://specfleet.kopachelli.workers.dev/weather-gov/v1/points/40.7128/-74.0060`

### `GET /v1/alerts`

Active NWS weather alerts for a lat/lon point

| param | type | required | description |
|---|---|---|---|
| `lat` | string | no | Latitude, e.g. 40.7128 |
| `lon` | string | no | Longitude, e.g. -74.0060 |

Example:

`GET https://specfleet.kopachelli.workers.dev/weather-gov/v1/alerts?lat=40.7128&lon=-74.0060`

### `GET /v1/gridpoints/{office}/{grid}`

NWS 7-day forecast for a gridpoint (grid = gridX,gridY from /points)

| param | type | required | description |
|---|---|---|---|
| `office` | string | no | WFO office code, e.g. OKX |
| `grid` | string | no | Grid coordinates, e.g. 33,37 |

Example:

`GET https://specfleet.kopachelli.workers.dev/weather-gov/v1/gridpoints/OKX/33%2C37`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
