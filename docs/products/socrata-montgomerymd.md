---
name: socrata-montgomerymd
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-montgomerymd
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-montgomerymd — x402 paid API

Montgomery County MD Open Data (data.montgomerycountymd.gov) curated datasets: police dispatches, daily arrests, MC311 service requests, crime, food inspections, county spending

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-montgomerymd`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/police-dispatches`

Montgomery County Police dispatched incidents. Fields: incident_id, start_time, priority, initial_type, address, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/police-dispatches?limit=2&order=start_time%20DESC`

### `GET /v1/daily-arrests`

Daily arrests. Fields: last_name, first_name, age, arrest_date, offense, city, state

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/daily-arrests?limit=2&order=arrest_date%20DESC`

### `GET /v1/mc311`

MC311 service requests. Fields: sr_num, created, closed, department, sr_area, faq_ques_text, x_city

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/mc311?limit=2&order=created%20DESC`

### `GET /v1/crime`

Crime incident data (NIBRS). Fields: incident_id, offence_code, nibrs_code, date, victims, crimename1, district, location

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/crime?limit=2&order=date%20DESC`

### `GET /v1/food-inspections`

Food establishment inspections. Fields: name, address1, city, inspectiondate, inspectionresults, violation1..5

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/food-inspections?limit=2&order=inspectiondate%20DESC`

### `GET /v1/county-spending`

County spending by fiscal period/vendor. Fields: fiscal_year, department, program, fund, description, vendor, expense_category

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-montgomerymd/v1/county-spending?limit=2&where=fiscal_year%3D'FY26'`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
