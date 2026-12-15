---
name: oecd-sdmx
category: oecd
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/oecd-sdmx
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# oecd-sdmx — x402 paid API

OECD SDMX REST API: key economic datasets (G20 prices/CPI, unemployment, GDP growth, government finance) as JSON.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/oecd-sdmx`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/g20-prices`

OECD G20 consumer price dataset (DF_G20_PRICES).

| param | type | required | description |
|---|---|---|---|
| `lastNObservations` | string | no | Return last N observations |
| `firstNObservations` | string | no | Return first N observations |
| `startPeriod` | string | no | Start period, e.g. 2020 |
| `endPeriod` | string | no | End period, e.g. 2021 |

Example:

`GET https://specfleet.kopachelli.workers.dev/oecd-sdmx/v1/g20-prices?lastNObservations=5`

### `GET /v1/unemployment-monthly`

OECD monthly harmonised unemployment rate dataset (DF_IALFS_UNE_M).

| param | type | required | description |
|---|---|---|---|
| `lastNObservations` | string | no | Return last N observations |
| `firstNObservations` | string | no | Return first N observations |
| `startPeriod` | string | no | Start period, e.g. 2020-01 |
| `endPeriod` | string | no | End period, e.g. 2021-12 |

Example:

`GET https://specfleet.kopachelli.workers.dev/oecd-sdmx/v1/unemployment-monthly?lastNObservations=5`

### `GET /v1/gdp-growth`

OECD quarterly national accounts expenditure GDP growth dataset.

| param | type | required | description |
|---|---|---|---|
| `lastNObservations` | string | no | Return last N observations |
| `firstNObservations` | string | no | Return first N observations |
| `startPeriod` | string | no | Start period, e.g. 2020-Q1 |
| `endPeriod` | string | no | End period, e.g. 2021-Q4 |

Example:

`GET https://specfleet.kopachelli.workers.dev/oecd-sdmx/v1/gdp-growth?lastNObservations=5`

### `GET /v1/government-finance`

OECD government finance instruments dataset (revenues, expenditures, debt).

| param | type | required | description |
|---|---|---|---|
| `lastNObservations` | string | no | Return last N observations |
| `firstNObservations` | string | no | Return first N observations |
| `startPeriod` | string | no | Start period, e.g. 2020 |
| `endPeriod` | string | no | End period, e.g. 2021 |

Example:

`GET https://specfleet.kopachelli.workers.dev/oecd-sdmx/v1/government-finance?lastNObservations=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
