---
name: gwosc
category: gravitational-waves
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gwosc
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# gwosc — x402 paid API

Gravitational Wave Open Science Center event API: lists of gravitational-wave detection catalogs and events (LIGO/Virgo/KAGRA).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gwosc`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/catalogs`

All GWOSC event catalogs with descriptions (e.g. GWTC-1-confident).

Example:

`GET https://specfleet.kopachelli.workers.dev/gwosc/v1/catalogs`

### `GET /v1/catalogs/{catalog}`

All events in a GWOSC catalog.

| param | type | required | description |
|---|---|---|---|
| `catalog` | string | no | catalog name e.g. GWTC-1-confident, GWTC-2, GWTC-3-confident |

Example:

`GET https://specfleet.kopachelli.workers.dev/gwosc/v1/catalogs/GWTC-1-confident`

### `GET /v1/events/{catalog}/{event}/v{version}`

Single GWOSC event details (GPS time, strain links, params).

| param | type | required | description |
|---|---|---|---|
| `catalog` | string | no | catalog name |
| `event` | string | no | event name e.g. GW170823 |
| `version` | string | no | event version e.g. 1 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gwosc/v1/events/GWTC-1-confident/GW170823/v1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
