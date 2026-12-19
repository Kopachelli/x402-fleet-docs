---
name: socrata-pa
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-pa
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-pa — x402 paid API

Pennsylvania Open Data (data.pa.gov) curated datasets: registered businesses, Medicaid enrollment, COVID vaccinations by county/age/gender, flu/RSV cases

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-pa`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/business-registrations`

Registered businesses in PA by county. Fields: business_name, filing_number, city, typeofbusinessregistration, creationdate

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/business-registrations?limit=2`

### `GET /v1/medicaid-enrollment`

Medical Assistance (Medicaid) enrollment monthly by county and state. Fields: county_name, ma_individuals, ma_children, fiscal_year

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/medicaid-enrollment?limit=2&order=date%20DESC`

### `GET /v1/vaccinations-county`

COVID-19 vaccinations by day and county of residence. Fields: date, county, partially_covered, fully_covered

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/vaccinations-county?limit=2&order=date%20DESC`

### `GET /v1/vaccinations-age`

COVID-19 vaccinations by county and age group. Fields: county, partially_covered_age_group_*, fully_covered_*

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/vaccinations-age?limit=2`

### `GET /v1/vaccinations-gender`

COVID-19 vaccinations by county and gender. Fields: zip_county_desc, partially_covered_female/male, fully_covered_*

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/vaccinations-gender?limit=2`

### `GET /v1/flu-rsv-cases`

Cumulative influenza and RSV case counts by county. Fields: county, influenza_a_case_count, start_date, end_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-pa/v1/flu-rsv-cases?limit=2&order=end_date%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
