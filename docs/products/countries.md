---
name: countries
category: geo
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/countries
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# countries — x402 paid API

Country data: capitals, population, currencies, languages, flags

- **Base URL:** `https://specfleet.kopachelli.workers.dev/countries`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/country/{name}`

Country info by name (partial match ok), e.g. japan

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Country name |

Example:

`GET https://specfleet.kopachelli.workers.dev/countries/v1/country/japan`

### `GET /v1/country/code/{code}`

Country info by ISO code, e.g. DE

| param | type | required | description |
|---|---|---|---|
| `code` | string | no | ISO 3166-1 alpha-2/alpha-3 code |

Example:

`GET https://specfleet.kopachelli.workers.dev/countries/v1/country/code/DE`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
