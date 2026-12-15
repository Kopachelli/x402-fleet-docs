---
name: socrata-delaware
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-delaware
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-delaware — x402 paid API

Delaware Open Data (data.delaware.gov) curated datasets: business licenses, food inspection violations, state credit card spend, crash data, budgets, child care providers

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-delaware`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/business-licenses`

Delaware business licenses. Fields: business_name, trade_name, category, license_number, city, current_license_valid_to

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/business-licenses?limit=2`

### `GET /v1/food-inspections`

Food establishment inspection violations. Fields: restname, restcity, insp_date, insp_type, violation, vio_desc

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/food-inspections?limit=2&order=insp_date%20DESC`

### `GET /v1/credit-card-spend`

State employee credit card transactions. Fields: fiscal_year, dept_name, merchant, cat_descr, trans_dt, merchandise_amt

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/credit-card-spend?limit=2&order=trans_dt%20DESC`

### `GET /v1/crash-data`

Public crash data summary by day/class. Fields: day_of_week_desc, crash_class_desc, alcohol_involved, drug_involved, road_surface_desc

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/crash-data?limit=2`

### `GET /v1/budgets`

Annual appropriated expense and position budgets. Fields: fiscalyear, department, appropriation, fund, amount

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/budgets?limit=2&where=department%20like%20'%25Education%25'`

### `GET /v1/child-care`

Licensed child care providers and facilities. Fields: resource_name, site_city, resource_type, phone_number, age_range

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-delaware/v1/child-care?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
