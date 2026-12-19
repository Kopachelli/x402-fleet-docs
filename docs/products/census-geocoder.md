---
name: census-geocoder
category: geo
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/census-geocoder
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# census-geocoder — x402 paid API

US Census Bureau Geocoder: forward/reverse geocoding and geographic entity lookup for US addresses and coordinates. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/census-geocoder`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/onelineaddress`

Geocode a single-line US address string.

| param | type | required | description |
|---|---|---|---|
| `address` | string | no | Full address, e.g. 1600 Pennsylvania Ave NW, Washington, DC |
| `benchmark` | string | no | Benchmark vintage, default Public_AR_Current |
| `vintage` | string | no | Vintage, default Current_Current |

Example:

`GET https://specfleet.kopachelli.workers.dev/census-geocoder/v1/onelineaddress?address=1600%20Pennsylvania%20Ave%20NW%20Washington%20DC`

### `GET /v1/address`

Geocode structured address components (street, city, state, zip).

| param | type | required | description |
|---|---|---|---|
| `street` | string | no | Street address |
| `city` | string | no | City |
| `state` | string | no | Two-letter state code |
| `zip` | string | no | ZIP code |

Example:

`GET https://specfleet.kopachelli.workers.dev/census-geocoder/v1/address?street=1%20Infinite%20Loop&city=Cupertino&state=CA&zip=95014`

### `GET /v1/geographies`

Lookup Census geographic entities (state, county, tract, block group) containing a lat/lon point.

| param | type | required | description |
|---|---|---|---|
| `x` | string | no | Longitude |
| `y` | string | no | Latitude |
| `geographies` | string | no | Comma-separated geo levels, e.g. States,Counties,Subdivisions |

Example:

`GET https://specfleet.kopachelli.workers.dev/census-geocoder/v1/geographies?x=-77.0365&y=38.8977`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
