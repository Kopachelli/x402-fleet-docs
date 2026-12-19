---
name: arcgis-baltimore
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/arcgis-baltimore
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# arcgis-baltimore — x402 paid API

Open Baltimore (bmore-open-data hub) ArcGIS services: BPD arrests, DHCD housing permits and vacant building notices, liquor licenses, gun offender registry. Keyless feature queries.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/arcgis-baltimore`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/bpd-arrests`

Baltimore Police Department arrests (geospatialized table)

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-baltimore/v1/bpd-arrests?limit=2`

### `GET /v1/housing-permits`

DHCD housing and building permits 2019-present

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-baltimore/v1/housing-permits?limit=2`

### `GET /v1/vacant-buildings`

Vacant building notices issued by DHCD

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-baltimore/v1/vacant-buildings?limit=2`

### `GET /v1/liquor-licenses`

Baltimore City liquor license holders

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-baltimore/v1/liquor-licenses?limit=2`

### `GET /v1/gun-offenders`

Maryland gun offender registry entries for Baltimore

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-baltimore/v1/gun-offenders?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
