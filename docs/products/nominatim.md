---
name: nominatim
category: geo
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nominatim
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# nominatim — x402 paid API

OpenStreetMap Nominatim geocoder: forward search, reverse geocoding, and OSM lookup

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nominatim`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Forward geocode a place name or address

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | place name or address |
| `limit` | string | no | max results, default 5 |
| `countrycodes` | string | no | optional comma-separated country codes |

Example:

`GET https://specfleet.kopachelli.workers.dev/nominatim/v1/search?q=Berlin&limit=3`

### `GET /v1/reverse`

Reverse geocode lat/lon to an address

| param | type | required | description |
|---|---|---|---|
| `lat` | string | no | latitude |
| `lon` | string | no | longitude |

Example:

`GET https://specfleet.kopachelli.workers.dev/nominatim/v1/reverse?lat=48.8566&lon=2.3522`

### `GET /v1/lookup`

Lookup OSM objects by osm_ids, e.g. R62422

| param | type | required | description |
|---|---|---|---|
| `osm_ids` | string | no | OSM ids like N123,W456,R62422 |

Example:

`GET https://specfleet.kopachelli.workers.dev/nominatim/v1/lookup?osm_ids=R62422`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
