---
name: socrata-wa
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-wa
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-wa — x402 paid API

Washington State Open Data (data.wa.gov) curated datasets: L&I contractor licenses, lobbyist compensation, EV registrations, AG consumer complaints, agency contracts, fish plants

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-wa`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/contractor-licenses`

L&I contractor license data. Fields: businessname, contractorlicensenumber, city, licenseeffectivedate, licenseexpirationdate

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/contractor-licenses?limit=2`

### `GET /v1/lobbyist-compensation`

Lobbyist compensation and expenses by filing. Fields: report_number, filer_name, funding_source, first_filed_at

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/lobbyist-compensation?limit=2&order=first_filed_at%20DESC`

### `GET /v1/ev-registrations`

Electric vehicle population/registration data. Fields: vin_1_10, county, city, model_year, make, model, electric_range

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/ev-registrations?limit=2`

### `GET /v1/consumer-complaints`

WA Attorney General consumer complaints with estimated/actual savings. Fields: openeddate, status, estimatedsavings, business, businesscity

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/consumer-complaints?limit=2&order=openeddate%20DESC`

### `GET /v1/agency-contracts`

State agency contracts FY2024. Fields: agency_contract_no, contractor_name_search_for, contract_effective_start, federal_amount, state_amount

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/agency-contracts?limit=2`

### `GET /v1/fish-plants`

WDFW fish plants/releases. Fields: agency, facility, release_start_date, county, species, run

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-wa/v1/fish-plants?limit=2&order=release_start_date%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
