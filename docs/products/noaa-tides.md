---
name: noaa-tides
category: noaa
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/noaa-tides
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# noaa-tides — x402 paid API

NOAA CO-OPS tides and currents API: water levels, tide predictions and station data

- **Base URL:** `https://specfleet.kopachelli.workers.dev/noaa-tides`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/water-level/{station}`

Latest observed water level for a NOAA tide station

| param | type | required | description |
|---|---|---|---|
| `station` | string | no | Station ID, e.g. 8518750 (The Battery, NY) |

Example:

`GET https://specfleet.kopachelli.workers.dev/noaa-tides/v1/water-level/8518750`

### `GET /v1/tide-predictions/{station}`

Tide predictions (high/low) for today at a NOAA tide station

| param | type | required | description |
|---|---|---|---|
| `station` | string | no | Station ID, e.g. 8518750 |

Example:

`GET https://specfleet.kopachelli.workers.dev/noaa-tides/v1/tide-predictions/8518750`

### `GET /v1/water-level-history/{station}`

Historical observed water levels for a NOAA tide station over a date range

| param | type | required | description |
|---|---|---|---|
| `station` | string | no | Station ID, e.g. 8518750 |
| `begin` | string | no | Begin date YYYYMMDD |
| `end` | string | no | End date YYYYMMDD |

Example:

`GET https://specfleet.kopachelli.workers.dev/noaa-tides/v1/water-level-history/8518750?begin=20250101&end=20250102`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
