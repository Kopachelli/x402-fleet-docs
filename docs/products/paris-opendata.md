---
name: paris-opendata
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/paris-opendata
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# paris-opendata — x402 paid API

Paris open data portal (opendata.paris.fr) OpenDataSoft Explore API v2.1. List and search Paris city datasets, show dataset metadata and field schemas, and query dataset records. Keyless JSON API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/paris-opendata`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/datasets`

List datasets published on the Paris open data portal (catalog).

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | max results |
| `offset` | string | no | pagination offset |
| `order_by` | string | no | sort, e.g. dataset_id |
| `where` | string | no | ODS where clause on catalog fields, e.g. dataset_id like '%air%' |

Example:

`GET https://specfleet.kopachelli.workers.dev/paris-opendata/v1/datasets?limit=5`

### `GET /v1/dataset/{id}`

Show metadata, field schema and record count for one Paris dataset.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset_id, e.g. donnees-annuellesasupp |

Example:

`GET https://specfleet.kopachelli.workers.dev/paris-opendata/v1/dataset/donnees-annuellesasupp`

### `GET /v1/dataset/{id}/records`

Query records of a Paris dataset: select fields, filter with where, sort and paginate.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset_id |
| `select` | string | no | comma-separated fields, e.g. annee,aires_pietonnes |
| `where` | string | no | ODS where clause, e.g. annee = '2020' |
| `order_by` | string | no | sort, e.g. annee desc |
| `limit` | string | no | max records, default 100 |
| `offset` | string | no | pagination offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/paris-opendata/v1/dataset/donnees-annuellesasupp/records?select=annee%2Caires_pietonnes&limit=5`

### `GET /v1/dataset/{id}/facets`

Facet counts for a Paris dataset field (e.g. distribution of values).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset_id |
| `facets` | string | no | comma-separated facet fields |
| `limit` | string | no | max facet values |

Example:

`GET https://specfleet.kopachelli.workers.dev/paris-opendata/v1/dataset/donnees-annuellesasupp/facets?facets=annee&limit=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
