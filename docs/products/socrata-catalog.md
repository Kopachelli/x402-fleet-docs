---
name: socrata-catalog
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/socrata-catalog
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# socrata-catalog — x402 paid API

Socrata catalog API: search public open-data datasets across Socrata portals (api.us.socrata.com)

- **Base URL:** `https://specfleet.kopachelli.workers.dev/socrata-catalog`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search datasets by domain(s) and keywords, e.g. domains=data.cdc.gov&q=covid

| param | type | required | description |
|---|---|---|---|
| `domains` | string | no | Comma-separated Socrata domains, e.g. data.cdc.gov or data.cityofnewyork.us |
| `q` | string | no | Search keywords |
| `limit` | string | no | Max results, default 10 |
| `offset` | string | no | Result offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-catalog/v1/search?domains=data.cityofnewyork.us&q=311&limit=3`

### `GET /v1/{domains}`

List datasets for Socrata domain(s), e.g. data.cdc.gov, paginated via limit/offset

| param | type | required | description |
|---|---|---|---|
| `domains` | string | no | Socrata domain(s), e.g. data.cdc.gov |
| `limit` | string | no | Max results |
| `offset` | string | no | Result offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/socrata-catalog/v1/data.ny.gov?limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
