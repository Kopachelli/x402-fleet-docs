---
name: celestrak
category: space
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/celestrak
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# celestrak — x402 paid API

CelesTrak satellite TLE and orbital element data: group catalogues (stations, starlink, gps-ops) as TLE text or JSON, plus per-NORAD-ID TLE

- **Base URL:** `https://specfleet.kopachelli.workers.dev/celestrak`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/groups/{group}/tle`

Two-line element (TLE) text for a satellite group (e.g. stations, starlink, gps-ops, last-30-days).

| param | type | required | description |
|---|---|---|---|
| `group` | string | no | CelesTrak group name, e.g. stations, starlink, gps-ops, active, visual, last-30-days |
| `name` | string | no | optional 3-letter prefix filter, e.g. GPS |

Example:

`GET https://specfleet.kopachelli.workers.dev/celestrak/v1/groups/stations/tle`

### `GET /v1/groups/{group}/json`

Orbital elements as JSON array for a satellite group.

| param | type | required | description |
|---|---|---|---|
| `group` | string | no | CelesTrak group name, e.g. stations, starlink, gps-ops |

Example:

`GET https://specfleet.kopachelli.workers.dev/celestrak/v1/groups/starlink/json`

### `GET /v1/satellites/{norad}/tle`

TLE for a single satellite by NORAD catalog number.

| param | type | required | description |
|---|---|---|---|
| `norad` | string | no | NORAD catalog number, e.g. 25544 for ISS |

Example:

`GET https://specfleet.kopachelli.workers.dev/celestrak/v1/satellites/25544/tle`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
