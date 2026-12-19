---
name: adsb
category: aviation
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/adsb
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# adsb — x402 paid API

ADS-B aircraft tracking via api.adsb.lol: aircraft by location radius, hex ICAO24 or callsign

- **Base URL:** `https://specfleet.kopachelli.workers.dev/adsb`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/nearby/{lat}/{lon}/{dist}`

Aircraft within a distance (nautical miles) of a lat/lon point

| param | type | required | description |
|---|---|---|---|
| `lat` | string | no | Latitude, e.g. 40.7 |
| `lon` | string | no | Longitude, e.g. -74 |
| `dist` | string | no | Radius in nautical miles, e.g. 25 |

Example:

`GET https://specfleet.kopachelli.workers.dev/adsb/v1/nearby/40.7/-74/25`

### `GET /v1/hex/{hex}`

Aircraft by ICAO24 hex identifier

| param | type | required | description |
|---|---|---|---|
| `hex` | string | no | ICAO24 hex, e.g. a02140 |

Example:

`GET https://specfleet.kopachelli.workers.dev/adsb/v1/hex/a02140`

### `GET /v1/callsign/{callsign}`

Aircraft by callsign

| param | type | required | description |
|---|---|---|---|
| `callsign` | string | no | Flight callsign, e.g. UAL1234 |

Example:

`GET https://specfleet.kopachelli.workers.dev/adsb/v1/callsign/UAL1234`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
