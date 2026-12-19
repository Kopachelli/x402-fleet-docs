---
name: socrata-kcmo
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-kcmo
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-kcmo — x402 paid API

Kansas City MO Open Data (data.kcmo.org) curated datasets: KCPD crime data, 311 reported issues, dangerous buildings, parcel data, city contracts, food permits

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-kcmo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/kcpd-crime`

KCPD crime data 2025. Fields: report_date, reported_time, offense, beat, address, rep_dist, area

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/kcpd-crime?limit=2&order=report_date%20DESC`

### `GET /v1/311-issues`

311 call center reported issues. Fields: reported_issue, current_status, open_date_time, resolved_date, issue_type, incident_address, latitude

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/311-issues?limit=2&order=open_date_time%20DESC`

### `GET /v1/dangerous-buildings`

Dangerous buildings list. Fields: casenumber, address, case_opened, statusofcase, council_district, neighborhood

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/dangerous-buildings?limit=2`

### `GET /v1/parcels`

KCMO parcel data. Fields: parcelid, apn, address, parceltype, status, own_name

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/parcels?limit=2`

### `GET /v1/city-contracts`

KCMO city contracts. Fields: contract_number, department, contract_amount, contract_date, vendor, description

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/city-contracts?limit=2&order=contract_date%20DESC`

### `GET /v1/food-permits`

KCMO food permits. Fields: establishment_name, facility_address, facility_city, permit_type, operational_status

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-kcmo/v1/food-permits?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
