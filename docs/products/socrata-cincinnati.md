---
name: socrata-cincinnati
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-cincinnati
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-cincinnati — x402 paid API

Cincinnati OH Open Data (data.cincinnati-oh.gov) curated datasets: police calls for service, reported crime, building permits, 311 requests, city budget, fire incidents

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-cincinnati`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/police-calls`

Cincinnati Police calls for service. Fields: cadnumber, calldatetime, problemtypedescription, addressx, lat_x, lon_x, policedistrict

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/police-calls?limit=2&order=calldatetime%20DESC`

### `GET /v1/reported-crime`

Cincinnati Police reported crime dataset. Fields: reportnumber, reportdate, starscategory, eventdate, lat_x, lon_x, snaneighborhood

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/reported-crime?limit=2&order=reportdate%20DESC`

### `GET /v1/building-permits`

Cincinnati building permits. Fields: permitnum, description, applieddate, issueddate, originaladdress1, permitclass, statuscurrent

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/building-permits?limit=2&order=issueddate%20DESC`

### `GET /v1/311-requests`

Cincinnati 311 non-emergency service requests. Fields: sr_number, sr_type_desc, priority, dept_name, address, created_date

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/311-requests?limit=2&order=sr_number%20DESC`

### `GET /v1/city-budget`

City of Cincinnati budget by fiscal year/object. Fields: fiscal_year, department_name, object_name, object_category_group, current_budget

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/city-budget?limit=2&where=fiscal_year%3D'2025'`

### `GET /v1/fire-incidents`

Cincinnati Fire incidents CAD (incl. EMS ALS/BLS). Fields: event_number, incident_type_desc, create_time_incident, neighborhood, beat

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cincinnati/v1/fire-incidents?limit=2&order=create_time_incident%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
