---
name: un-sdg
category: un
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/un-sdg
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# un-sdg — x402 paid API

UN SDG API: Sustainable Development Goal series catalogue and indicator time-series data by country.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/un-sdg`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/goals`

List all SDG goals with titles and descriptions.

Example:

`GET https://specfleet.kopachelli.workers.dev/un-sdg/v1/goals`

### `GET /v1/series`

List SDG indicator series, optionally filtered by goal/target/indicator.

| param | type | required | description |
|---|---|---|---|
| `goal` | string | no | goal number e.g. 3 |
| `target` | string | no | target code e.g. 3.b |
| `indicator` | string | no | indicator code e.g. 3.b.2 |
| `$top` | string | no | max rows |
| `$skip` | string | no | offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/un-sdg/v1/series?goal=3&$top=5`

### `GET /v1/data/{code}`

Time-series data for an SDG series code e.g. DC_ODA_BDVDL.

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | series code from /v1/series |
| `areaCode` | string | no | UN M49 area code e.g. 4 for Afghanistan |
| `pageSize` | string | no | rows per page |
| `page` | string | no | page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/un-sdg/v1/data/DC_ODA_BDVDL?pageSize=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
