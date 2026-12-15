---
name: socrata-nystate
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-nystate
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# socrata-nystate — x402 paid API

New York State Open Data (data.ny.gov) curated datasets: unemployment, power generation, solar projects, campaign finance

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-nystate`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/unemployment`

Local Area Unemployment Statistics (LAUS) by area/year. Fields: area_type, area, year, unemployment_rate

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | SoQL e.g. year='2024' AND area='New York State' |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nystate/v1/unemployment?limit=2&where=area_type%3D'State'`

### `GET /v1/power-generation`

New York Power Authority net generation (MWh) by facility, beginning 2013. Fields: year, nypa_facility_name, net_generation_mwh

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nystate/v1/power-generation?limit=2&where=year%3D'2023'`

### `GET /v1/solar-projects`

Statewide distributed solar projects reported by NYSERDA, beginning 2000

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nystate/v1/solar-projects?limit=2`

### `GET /v1/campaign-finance`

Campaign finance disclosure report contributions (NYS Board of Elections), beginning 1999. Fields: filer_id, cand_comm_name, election_year, contribution_amount

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nystate/v1/campaign-finance?limit=2&where=election_year%3D'2024'`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
