---
name: socrata-cookcounty
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-cookcounty
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# socrata-cookcounty — x402 paid API

Cook County open data (cookcounty.data.socrata.com) curated datasets: Budget - Full-Time Employees & Expenditures, Cook County Budgeted Position Salaries, Budget - Departments and Object Accounts…

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-cookcounty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/budget-full-time-employees-expenditures`

Budget - Full-Time Employees & Expenditures (cookcounty.data.socrata.com)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cookcounty/v1/budget-full-time-employees-expenditures?limit=2`

### `GET /v1/cook-county-budgeted-position-salaries`

Cook County Budgeted Position Salaries (cookcounty.data.socrata.com)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cookcounty/v1/cook-county-budgeted-position-salaries?limit=2`

### `GET /v1/budget-departments-and-object-accounts`

Budget - Departments and Object Accounts (cookcounty.data.socrata.com)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cookcounty/v1/budget-departments-and-object-accounts?limit=2`

### `GET /v1/performance-dashboard-mission-kpis`

Performance Dashboard - Mission KPIs (cookcounty.data.socrata.com)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cookcounty/v1/performance-dashboard-mission-kpis?limit=2`

### `GET /v1/cook-county-elected-officials-annual-performance`

Cook County Elected Officials Annual Performance Metrics (cookcounty.data.socrata.com)

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | mapped to $limit |
| `offset` | string | no | mapped to $offset |
| `where` | string | no | mapped to $where SoQL clause |
| `order` | string | no | mapped to $order |
| `select` | string | no | mapped to $select columns |
| `q` | string | no | mapped to $q full-text search |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-cookcounty/v1/cook-county-elected-officials-annual-performance?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
