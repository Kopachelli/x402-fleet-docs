---
name: openmeteo
category: weather
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/openmeteo
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# openmeteo — x402 paid API

Open-Meteo weather forecast API: current conditions, hourly/daily forecasts and multi-model ensembles for any lat/lon. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/openmeteo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/forecast`

Current weather + forecast for latitude/longitude. Optional hourly/daily variable lists and timezone.

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | Latitude, e.g. 52.52 |
| `longitude` | string | no | Longitude, e.g. 13.41 |
| `current` | string | no | Comma-separated current vars, e.g. temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m |
| `hourly` | string | no | Comma-separated hourly vars, e.g. temperature_2m,precipitation_probability |
| `daily` | string | no | Comma-separated daily vars, e.g. temperature_2m_max,temperature_2m_min,precipitation_sum |
| `timezone` | string | no | IANA timezone, e.g. auto, Europe/Berlin |

Example:

`GET https://specfleet.kopachelli.workers.dev/openmeteo/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m%2Crelative_humidity_2m%2Cweather_code%2Cwind_speed_10m&daily=temperature_2m_max%2Ctemperature_2m_min%2Cprecipitation_sum&timezone=auto`

### `GET /v1/ensemble`

Multi-model ensemble forecast for latitude/longitude (pass models= e.g. icon_seamless,ecmwf_ifs025).

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | Latitude |
| `longitude` | string | no | Longitude |
| `current` | string | no | Comma-separated current vars |
| `models` | string | no | Comma-separated ensemble model(s) |
| `timezone` | string | no | IANA timezone, e.g. auto |

Example:

`GET https://specfleet.kopachelli.workers.dev/openmeteo/v1/ensemble?latitude=52.52&longitude=13.41&current=temperature_2m&models=icon_seamless&timezone=auto`

### `GET /v1/archive`

Historical weather archive for latitude/longitude and a date range.

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | Latitude |
| `longitude` | string | no | Longitude |
| `start_date` | string | no | Start date YYYY-MM-DD |
| `end_date` | string | no | End date YYYY-MM-DD |
| `daily` | string | no | Comma-separated daily vars, e.g. temperature_2m_max,temperature_2m_min |
| `hourly` | string | no | Comma-separated hourly vars |
| `timezone` | string | no | IANA timezone, e.g. auto |

Example:

`GET https://specfleet.kopachelli.workers.dev/openmeteo/v1/archive?latitude=52.52&longitude=13.41&start_date=2024-01-01&end_date=2024-01-03&daily=temperature_2m_max%2Ctemperature_2m_min&timezone=auto`

### `GET /v1/marine`

Marine forecast for latitude/longitude (wave height/period/direction and sea state).

| param | type | required | description |
|---|---|---|---|
| `latitude` | string | no | Latitude |
| `longitude` | string | no | Longitude |
| `hourly` | string | no | Comma-separated marine vars, e.g. wave_height,wave_period,wave_direction |
| `forecast_days` | string | no | Forecast horizon in days |

Example:

`GET https://specfleet.kopachelli.workers.dev/openmeteo/v1/marine?latitude=48.9&longitude=2.35&hourly=wave_height%2Cwave_period&forecast_days=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
