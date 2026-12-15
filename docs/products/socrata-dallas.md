---
name: socrata-dallas
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-dallas
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-dallas — x402 paid API

Dallas TX Open Data (www.dallasopendata.com) curated datasets: DPD police incidents, 311 service requests, animal shelter data, building permits, operating budget, crash intersections

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-dallas`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/police-incidents`

Dallas Police incidents. Fields: incidentnum, offincident, premise, incident_address, division, beat

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/police-incidents?limit=2`

### `GET /v1/311-service-requests`

Dallas 311 service requests Oct 2000-present. Fields: service_request_number, address, department, service_request_type, status, created_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/311-service-requests?limit=2&order=created_date%20DESC`

### `GET /v1/animal-shelter`

Dallas Animal Shelter data FY2000-present. Fields: animal_id, animal_type, animal_breed, kennel_status, intake_type, reason

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/animal-shelter?limit=2`

### `GET /v1/building-permits`

Dallas building permits. Fields: permit_number, permit_type, issued_date, contractor, value, work_description, street_address

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/building-permits?limit=2&order=issued_date%20DESC`

### `GET /v1/operating-budget`

City of Dallas operating budget by fund/service/object. Fields: bfy, fundtype, appropriation, svc, service, objectgroup, budcurr

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/operating-budget?limit=2`

### `GET /v1/crash-intersections`

High crash rate intersections in Dallas. Fields: street_name, street_name_2, accident_cnt, injury_cnt, death_cnt

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-dallas/v1/crash-intersections?limit=2&order=accident_cnt%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
