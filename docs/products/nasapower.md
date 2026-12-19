---
name: nasapower
category: nasa
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nasapower
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# nasapower — x402 paid API

NASA POWER agroclimatology API: daily and hourly meteorology/agroclimatology for any point on Earth. Keyless, global coverage 1981+.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nasapower`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/daily`

Daily agroclimatology parameters at a point, e.g. T2M (2m temp), T2M_MAX, T2M_MIN, PRECTOTCORR (precip), WS10M (wind), ALLSKY_SFC_SW_DWN (solar). Dates YYYYMMDD.

| param | type | required | description |
|---|---|---|---|
| `longitude` | string | no | Longitude, e.g. 18.06 |
| `latitude` | string | no | Latitude, e.g. -33.92 |
| `parameters` | string | no | Comma-separated codes, e.g. T2M,T2M_MAX,PRECTOTCORR |
| `start` | string | no | Start date YYYYMMDD |
| `end` | string | no | End date YYYYMMDD |
| `community` | string | no | RE=renewable energy, AG=agriculture, SB=... default RE |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasapower/v1/daily?longitude=18.06&latitude=-33.92&parameters=T2M%2CT2M_MAX&start=20240101&end=20240131`

### `GET /v1/hourly`

Hourly meteorology parameters at a point (same parameters as daily). Dates YYYYMMDD.

| param | type | required | description |
|---|---|---|---|
| `longitude` | string | no | Longitude |
| `latitude` | string | no | Latitude |
| `parameters` | string | no | Comma-separated codes, e.g. T2M,T2M_DEW |
| `start` | string | no | Start date YYYYMMDD |
| `end` | string | no | End date YYYYMMDD |
| `community` | string | no | RE or AG, default RE |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasapower/v1/hourly?longitude=-75&latitude=40&parameters=T2M&start=20240101&end=20240101`

### `GET /v1/monthly`

Monthly agroclimatology parameters at a point. start/end accept YYYY or YYYYMM.

| param | type | required | description |
|---|---|---|---|
| `longitude` | string | no | Longitude |
| `latitude` | string | no | Latitude |
| `parameters` | string | no | Comma-separated codes |
| `start` | string | no | Start YYYY or YYYYMM |
| `end` | string | no | End YYYY or YYYYMM |
| `community` | string | no | RE or AG, default RE |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasapower/v1/monthly?longitude=18.06&latitude=-33.92&parameters=T2M&start=2024&end=2024`

### `GET /v1/climatology`

Long-term climatology averages at a point (no date range).

| param | type | required | description |
|---|---|---|---|
| `longitude` | string | no | Longitude |
| `latitude` | string | no | Latitude |
| `parameters` | string | no | Comma-separated codes |
| `community` | string | no | RE or AG, default RE |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasapower/v1/climatology?longitude=18.06&latitude=-33.92&parameters=T2M%2CALLSKY_SFC_SW_DWN`

### `GET /v1/configuration`

POWER daily configuration metadata for requested parameters.

| param | type | required | description |
|---|---|---|---|
| `longitude` | string | no | Longitude |
| `latitude` | string | no | Latitude |
| `parameters` | string | no | Comma-separated codes |
| `start` | string | no | Start date YYYYMMDD |
| `end` | string | no | End date YYYYMMDD |
| `community` | string | no | RE or AG, default RE |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasapower/v1/configuration?longitude=18.06&latitude=-33.92&parameters=T2M&start=20240101&end=20240105`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
