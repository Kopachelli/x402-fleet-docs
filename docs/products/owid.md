---
name: owid
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/owid
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# owid — x402 paid API

Our World in Data grapher CSV data: any dataset slug returns full CSV time series (population, life expectancy, GDP per capita, etc).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/owid`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/{slug}`

Full CSV time series for an OWID grapher dataset slug (e.g. population, life-expectancy, gdp-per-capita-worldbank, electricity-mix).

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | grapher dataset slug |
| `tab` | string | no | table or chart |
| `time` | string | no | year range or 'latest' |

Example:

`GET https://specfleet.kopachelli.workers.dev/owid/v1/population`

### `GET /v1/{slug}/latest`

Same grapher CSV restricted to latest year.

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | grapher dataset slug |

Example:

`GET https://specfleet.kopachelli.workers.dev/owid/v1/life-expectancy/latest`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
