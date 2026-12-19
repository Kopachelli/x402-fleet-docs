---
name: arcgis-anchorage
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/arcgis-anchorage
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# arcgis-anchorage — x402 paid API

Municipality of Anchorage open data (MOA GIS hub): road closures, parcels, housing stock inventory, downtown projects. Keyless feature queries.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/arcgis-anchorage`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/road-closures`

Anchorage road closures (public view)

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-anchorage/v1/road-closures?limit=2`

### `GET /v1/parcels`

Municipality of Anchorage parcels (2014 LUPM)

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-anchorage/v1/parcels?limit=2`

### `GET /v1/housing-stock`

Anchorage housing stock inventory

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-anchorage/v1/housing-stock?limit=2`

### `GET /v1/downtown-projects`

Downtown Anchorage development projects

| param | type | required | description |
|---|---|---|---|
| `where` | string | no | ArcGIS SQL where clause, e.g. NAME='Main' or STATUS='OPEN' |
| `limit` | string | no | max features returned (resultRecordCount) |
| `offset` | string | no | pagination offset (resultOffset) |
| `orderBy` | string | no | orderByFields, e.g. OBJECTID DESC |
| `outFields` | string | no | comma-separated field names or * (default *) |

Example:

`GET https://specfleet.kopachelli.workers.dev/arcgis-anchorage/v1/downtown-projects?limit=2`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
