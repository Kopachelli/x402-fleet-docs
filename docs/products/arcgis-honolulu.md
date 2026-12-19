---
name: arcgis-honolulu
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/arcgis-honolulu
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# arcgis-honolulu — x402 paid API

Honolulu open geospatial data (honolulu-cchnl.opendata.arcgis.com): Oahu parcels, zoning, street centerlines, hydrography, zoning changes. Keyless feature queries.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/arcgis-honolulu`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/parcels`

Oahu (City & County of Honolulu) parcels

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-honolulu/v1/parcels?limit=2`

### `GET /v1/zoning`

Honolulu zoning districts

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-honolulu/v1/zoning?limit=2`

### `GET /v1/zoning-changes`

Authorized zoning change applications

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-honolulu/v1/zoning-changes?limit=2`

### `GET /v1/street-centerlines`

Oahu street centerlines

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-honolulu/v1/street-centerlines?limit=2`

### `GET /v1/hydrography`

Oahu hydrography (streams, water bodies)

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-honolulu/v1/hydrography?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
