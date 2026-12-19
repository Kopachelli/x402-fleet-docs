---
name: usgs
category: earthquake
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/usgs
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# usgs — x402 paid API

Earthquake events worldwide (USGS). Use when an agent needs recent seismic activity, magnitude filters, or disaster monitoring data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/usgs`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/earthquakes`

Recent earthquakes; filter by magnitude, time window, or location.

| param | type | required | description |
|---|---|---|---|
| `minmagnitude` | number | no | Min magnitude, e.g. 4.5 |
| `starttime` | string | no | ISO start time |
| `endtime` | string | no | ISO end time |
| `limit` | number | no | Max events |
| `latitude` | number | no | Center lat for radius search |
| `longitude` | number | no | Center lon |
| `maxradiuskm` | number | no | Radius in km |

Example:

`GET https://specfleet.kopachelli.workers.dev/usgs/v1/earthquakes?minmagnitude=5&limit=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
