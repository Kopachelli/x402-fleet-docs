---
name: datausa
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/datausa
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# datausa — x402 paid API

DataUSA Tesseract API: US public data cubes (ACS, PUMS, BLS, NPS...) queryable by drilldowns, measures and filters. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/datausa`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/cubes`

List all available DataUSA data cubes with their schemas.

Example:

`GET https://specfleet.kopachelli.workers.dev/datausa/v1/cubes`

### `GET /v1/members`

List distinct values (members) for a level of a cube, e.g. states, years, universities.

| param | type | required | description |
|---|---|---|---|
| `cube` | string | no | Cube name, e.g. acs_yg_total_population_5 |
| `level` | string | no | Level name, e.g. State, Year, Place |

Example:

`GET https://specfleet.kopachelli.workers.dev/datausa/v1/members?cube=acs_yg_total_population_5&level=State`

### `GET /v1/data`

Query a DataUSA cube. drilldowns = comma-separated dimensions (State,Year,Place...), measures = comma-separated measure names, include = filters like State:ca or Year:2023.

| param | type | required | description |
|---|---|---|---|
| `cube` | string | no | Cube name, e.g. acs_yg_total_population_5 |
| `drilldowns` | string | no | Comma-separated dimensions, e.g. State,Year |
| `measures` | string | no | Comma-separated measures, e.g. Population |
| `include` | string | no | Optional filters, e.g. State:ca;Year:2023 |
| `limit` | string | no | Max rows |

Example:

`GET https://specfleet.kopachelli.workers.dev/datausa/v1/data?cube=acs_yg_total_population_5&drilldowns=State&measures=Population&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
