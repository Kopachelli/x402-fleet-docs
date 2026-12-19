---
name: socrata-nyc
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-nyc
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-nyc — x402 paid API

NYC Open Data (data.cityofnewyork.us) curated datasets: 311 requests, crime complaints, restaurant inspections, traffic collisions, building permits, air quality

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-nyc`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/311-requests`

NYC 311 service requests (2020-present). Filter with where e.g. complaint_type='Noise - Commercial' or borough='MANHATTAN'

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/311-requests?limit=2&where=borough%3D'MANHATTAN'`

### `GET /v1/crime-complaints`

NYPD Complaint Data (current). Fields: ofns_desc, boros, cmplnt_fr_dt, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no | SoQL e.g. ofns_desc='GRAND LARCENY' |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/crime-complaints?limit=2&where=boros%3D'BROOKLYN'`

### `GET /v1/restaurant-inspections`

DOHMH NYC restaurant inspection results. Fields: dba, camis,boro, grade, inspection_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/restaurant-inspections?limit=2&where=boro%3D'Manhattan'`

### `GET /v1/traffic-collisions`

Motor vehicle collisions (crashes) reported to NYPD. Fields: crash_date, borough, number_of_persons_injured, latitude, longitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/traffic-collisions?limit=2`

### `GET /v1/building-permits`

DOB building permit issuance. Fields: borough, house__, street_name, job_type, permit_si_status

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/building-permits?limit=2&where=borough%3D'BROOKLYN'`

### `GET /v1/air-quality`

NYC air quality and health impact indicators (PM2.5, ozone, etc.) by community district

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-nyc/v1/air-quality?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
