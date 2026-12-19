---
name: eurostat
category: eurostat
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/eurostat
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# eurostat — x402 paid API

Eurostat statistics API: harmonised datasets (HICP inflation, GDP, etc.) by geo and time period

- **Base URL:** `https://specfleet.kopachelli.workers.dev/eurostat`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/data/{dataset}`

Eurostat dataset filtered by geo (e.g. DE) and sinceTimePeriod (year)

| param | type | required | description |
|---|---|---|---|
| `dataset` | string | no | Dataset code, e.g. prc_hicp_manr |
| `geo` | string | no | Geo code, e.g. DE, EU27_2020 |
| `year` | string | no | Earliest time period, e.g. 2024 |

Example:

`GET https://specfleet.kopachelli.workers.dev/eurostat/v1/data/prc_hicp_manr?geo=DE&year=2024`

### `GET /v1/data/{dataset}/all-geo`

Eurostat dataset across all geographies since a time period

| param | type | required | description |
|---|---|---|---|
| `dataset` | string | no | Dataset code, e.g. prc_hicp_manr |
| `year` | string | no | Earliest time period, e.g. 2024 |

Example:

`GET https://specfleet.kopachelli.workers.dev/eurostat/v1/data/prc_hicp_manr/all-geo?year=2024`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
