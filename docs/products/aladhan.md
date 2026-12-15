---
name: aladhan
category: islam
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/aladhan
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# aladhan — x402 paid API

AlAdhan prayer times and Hijri calendar API: prayer timings by city/date, Hijri-Gregorian date conversion. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/aladhan`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/timings/by-city`

Prayer timings for today in a city. method: 0-20 calculation method (4 = Umm al-Qura)

| param | type | required | description |
|---|---|---|---|
| `city` | string | no | e.g. Mecca, London |
| `country` | string | no | e.g. Saudi Arabia, UK |
| `method` | string | no | 0-20, default 4 |

Example:

`GET https://specfleet.kopachelli.workers.dev/aladhan/v1/timings/by-city?city=Mecca&country=Saudi%20Arabia&method=4`

### `GET /v1/timings/by-city/{date}`

Prayer timings for a specific date DD-MM-YYYY in a city

| param | type | required | description |
|---|---|---|---|
| `city` | string | no |  |
| `country` | string | no |  |
| `method` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/aladhan/v1/timings/by-city/17-11-2026?city=London&country=UK&method=4`

### `GET /v1/hijri-to-gregorian`

Convert a Hijri date DD-MM-YYYY to Gregorian

| param | type | required | description |
|---|---|---|---|
| `date` | string | no | Hijri date DD-MM-YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/aladhan/v1/hijri-to-gregorian?date=17-06-1448`

### `GET /v1/gregorian-to-hijri`

Convert a Gregorian date DD-MM-YYYY to Hijri

| param | type | required | description |
|---|---|---|---|
| `date` | string | no | Gregorian date DD-MM-YYYY |

Example:

`GET https://specfleet.kopachelli.workers.dev/aladhan/v1/gregorian-to-hijri?date=27-11-2026`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
