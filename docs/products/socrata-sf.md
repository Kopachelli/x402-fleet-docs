---
name: socrata-sf
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-sf
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-sf — x402 paid API

San Francisco Open Data (data.sf.gov) curated datasets: 311 cases, PermitSF permits, fire inspections, SFMTA citations, police use of force, capital budget

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-sf`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/311-cases`

SF311 service request cases. Fields: service_request_id, requested_datetime, status_description, service_name, address, street

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/311-cases?limit=2&order=requested_datetime%20DESC`

### `GET /v1/permitsf`

PermitSF permitting data. Fields: recordid, application_type, description, valuation, status_detail, permit_issued_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/permitsf?limit=2&order=permit_issued_date%20DESC`

### `GET /v1/fire-inspections`

SF Fire Department fire inspections. Fields: inspection_number, inspection_type, address, zipcode, inspection_status

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/fire-inspections?limit=2&order=inspection_start_date%20DESC`

### `GET /v1/parking-citations`

SFMTA parking citations and fines. Fields: citation_number, violation_desc, citation_location, fine_amount, supervisor_districts, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/parking-citations?limit=2&order=citation_issued_datetime%20DESC`

### `GET /v1/use-of-force`

SFPD use of force incidents (Apr 2022-Dec 2022 window). Fields: occur_from_date_tm, district_descr, inc_type_descr, reason_of_force_descr, incident_no

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/use-of-force?limit=2`

### `GET /v1/capital-budget`

SF capital budget projects for general fund departments (2005-06 to present). Fields: report_year, dept_standardized, project_title, dollar_amount, funding_source_standardized

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-sf/v1/capital-budget?limit=2&where=report_year%3D'FY2025'`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
