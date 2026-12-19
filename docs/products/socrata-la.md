---
name: socrata-la
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-la
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-la — x402 paid API

Los Angeles Open Data (data.lacity.org) curated datasets: MyLA311 cases, crime data, building permits, business registrations, parking occupancy tax locations, streetlight requests

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-la`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/myla311-2026`

MyLA311 cases 2026. Fields: casenumber, createddate, type, status, origin, action_taken__c, closeddate

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/myla311-2026?limit=2&order=createddate%20DESC`

### `GET /v1/crime-data`

LA crime data 2020-2024. Fields: dr_no, date_rptd, date_occ, area_name, crm_cd_desc, vict_age

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/crime-data?limit=2&order=date_rptd%20DESC`

### `GET /v1/building-permits`

LA building permits issued 2020-present. Fields: permit_nbr, primary_address, zip_code, cd, apn, permit_group

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/building-permits?limit=2`

### `GET /v1/business-registrations`

Business registrations by fiscal year. Fields: fiscal_year, registered_all, registered_routine, registered_discovered

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/business-registrations?limit=2&order=fiscal_year%20DESC`

### `GET /v1/parking-occupancy-tax`

Businesses subject to parking occupancy tax by council district. Fields: legal_name, dba_name, street_address, city, zip_code, council_district

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/parking-occupancy-tax?limit=2`

### `GET /v1/streetlight-requests`

MyLA311 streetlight service request data. Fields: srnumber, createddate, requesttype, status, requestsource, assignto

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-la/v1/streetlight-requests?limit=2&order=createddate%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
