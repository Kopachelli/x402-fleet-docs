---
name: socrata-ct
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-ct
endpoints: 6
networks: "eip155:8453+137+42161+480"
---
# socrata-ct — x402 paid API

Connecticut Open Data (data.ct.gov) curated datasets: cannabis product registry, UCC lien filings, accidental drug deaths, tax revenue, business registry, correctional populations

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-ct`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 6
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/cannabis-registry`

CT cannabis product registry: brand_name, producer, THC/CBD potency, approval_date, registration_number

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/cannabis-registry?limit=2&where=producer%20like%20'%25Green%20Thumb%25'`

### `GET /v1/ucc-lien-filings`

Connecticut UCC lien filings. Fields: lien_status, tx_lien_descript, debtor_nm_bus, debtor_ad_city, sec_party_nm_bus

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/ucc-lien-filings?limit=2`

### `GET /v1/drug-deaths`

Accidental drug-related deaths 2012-2024 by town. Fields: date, age, sex, race, residencecity, injuryplace

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/drug-deaths?limit=2&where=residencecounty%3D'Hartford'`

### `GET /v1/tax-revenue`

State tax revenue by month and fiscal year by tax type. Fields: month, fiscal_year, business_entity, insurance_premiums_domestic

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/tax-revenue?limit=2&order=fiscal_year%20DESC`

### `GET /v1/business-registry`

Connecticut business registry master. Fields: name, status, date_registration, mailing_address, veteran_owned_organization

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/business-registry?limit=2&where=status%3D'Active'`

### `GET /v1/corrections-population`

Correctional facility daily population counts. Fields: date, facility_name, total_facility_population_count

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no |  |
| `offset` | string | no |  |
| `where` | string | no |  |
| `order` | string | no |  |
| `select` | string | no |  |
| `q` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-ct/v1/corrections-population?limit=2&order=date%20DESC`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
