---
name: energy-charts
category: energy
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/energy-charts
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# energy-charts — x402 paid API

Energy-Charts API (Fraunhofer ISE): German/European power price, generation, consumption, frequency. Keyless, CC-BY.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/energy-charts`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/price`

Day-ahead electricity price (EUR/MWh) for bidding zone DE-LU, hourly resolution. start/end as datetime e.g. 2024-01-01 or 2024-01-01T00:00

| param | type | required | description |
|---|---|---|---|
| `start` | string | no | Start datetime, e.g. 2024-01-01 |
| `end` | string | no | End datetime, e.g. 2024-01-31 |
| `bzn` | string | no | Bidding zone, e.g. DE-LU |

Example:

`GET https://specfleet.kopachelli.workers.dev/energy-charts/v1/price?start=2024-01-01&end=2024-01-02`

### `GET /v1/public-power`

Public net power generation by country/source (MW). country: de, at, ch, eu, all, fr, es, etc.

| param | type | required | description |
|---|---|---|---|
| `country` | string | no | Country code e.g. de, eu, all, fr |
| `start` | string | no | Start datetime |
| `end` | string | no | End datetime |
| `subtype` | string | no | Optional subtype e.g. solarlog |

Example:

`GET https://specfleet.kopachelli.workers.dev/energy-charts/v1/public-power?country=de&start=2024-01-01&end=2024-01-02`

### `GET /v1/total-power`

Total electricity generation for Germany (all sources, MW)

| param | type | required | description |
|---|---|---|---|
| `start` | string | no | Start datetime |
| `end` | string | no | End datetime |

Example:

`GET https://specfleet.kopachelli.workers.dev/energy-charts/v1/total-power?start=2024-01-01&end=2024-01-02`

### `GET /v1/frequency`

Grid frequency measurements (mHz deviation), region DE-Freiburg

| param | type | required | description |
|---|---|---|---|
| `region` | string | no | Measurement region, default DE-Freiburg |
| `start` | string | no | Start datetime |
| `end` | string | no | End datetime |

Example:

`GET https://specfleet.kopachelli.workers.dev/energy-charts/v1/frequency?start=2024-01-01&end=2024-01-02`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
