---
name: who-gho
category: who
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/who-gho
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# who-gho — x402 paid API

WHO Global Health Observatory OData API: health indicators metadata and indicator data by country/year.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/who-gho`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/indicators`

List/search GHO health indicator definitions.

| param | type | required | description |
|---|---|---|---|
| `$filter` | string | no | OData filter e.g. contains(IndicatorName,'life expectancy') |
| `$top` | string | no | max rows |
| `$skip` | string | no | offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/who-gho/v1/indicators?$top=5`

### `GET /v1/indicator/{code}`

Indicator metadata by GHO code e.g. WHOSIS_000001.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | GHO indicator code |

Example:

`GET https://specfleet.kopachelli.workers.dev/who-gho/v1/indicator/WHOSIS_000001`

### `GET /v1/data/{code}`

Indicator observations (country/year/value rows) by GHO code.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | GHO indicator code |
| `$filter` | string | no | OData filter e.g. SpatialDim eq 'USA' |
| `$top` | string | no | max rows |
| `$skip` | string | no | offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/who-gho/v1/data/WHOSIS_000001?$top=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
