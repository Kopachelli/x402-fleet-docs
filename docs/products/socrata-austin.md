---
name: socrata-austin
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-austin
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-austin — x402 paid API

Austin TX Open Data (data.austintexas.gov) curated datasets: APD crime reports, Austin Animal Center intakes, 311 service requests, AFD fire incidents, APD CAD incidents, ROW permits

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-austin`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/crime-reports`

APD crime reports 2026. Fields: incident_report_number, crime_type, ucr_code, occ_date_time, location_type, council_district

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/crime-reports?limit=2&order=occ_date_time%20DESC`

### `GET /v1/animal-intakes`

Austin Animal Center intakes. Fields: animal_id, type, sex, primary_breed, intake_health_condition, date_of_birth

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/animal-intakes?limit=2`

### `GET /v1/dev-services-311`

Austin Development Services 311 public data. Fields: sr_number, sr_type_desc, sr_department_desc, sr_status_desc, sr_created_date, sr_location

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/dev-services-311?limit=2&order=sr_created_date%20DESC`

### `GET /v1/fire-incidents`

AFD fire incidents 2023-2025. Fields: incident_number, call_type, problem, responsearea, prioritydescription, council_district, location

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/fire-incidents?limit=2&order=incdate%20DESC`

### `GET /v1/apd-cad-incidents`

APD computer-aided dispatch incidents. Fields: incident_number, incident_type, priority_level, response_datetime, council_district, mental_health_flag

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/apd-cad-incidents?limit=2&order=response_datetime%20DESC`

### `GET /v1/row-permits`

Austin Transportation & Public Works right-of-way active permits

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-austin/v1/row-permits?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
