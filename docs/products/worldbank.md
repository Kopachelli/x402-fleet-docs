---
name: worldbank
category: finance
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/worldbank
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# worldbank — x402 paid API

World Bank Open Data API: country indicators (GDP, population, etc.), country and indicator catalogs

- **Base URL:** `https://specfleet.kopachelli.workers.dev/worldbank`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/country/{code}/indicator/{indicator}`

World Bank indicator time series for a country (ISO2/ISO3 code)

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | Country code, e.g. US, DEU, JP |
| `indicator` | string | no | Indicator code, e.g. NY.GDP.MKTP.CD |

Example:

`GET https://specfleet.kopachelli.workers.dev/worldbank/v1/country/US/indicator/NY.GDP.MKTP.CD`

### `GET /v1/country/{code}`

World Bank country metadata

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | Country code, e.g. US |

Example:

`GET https://specfleet.kopachelli.workers.dev/worldbank/v1/country/US`

### `GET /v1/countries`

List of World Bank countries

Example:

`GET https://specfleet.kopachelli.workers.dev/worldbank/v1/countries`

### `GET /v1/indicators`

Catalog of World Bank development indicators

Example:

`GET https://specfleet.kopachelli.workers.dev/worldbank/v1/indicators`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
