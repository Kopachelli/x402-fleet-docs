---
name: postcodes
category: uk
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/postcodes
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# postcodes — x402 paid API

UK postcodes.io public API: postcode lookup, search and outcode districts. Keyless (no key needed for basic endpoints).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/postcodes`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/postcodes/{postcode}`

Full postcode lookup: coordinates, admin districts, ward. postcode e.g. sw1a1aa (no space/hyphen)

Example:

`GET https://specfleet.kopachelli.workers.dev/postcodes/v1/postcodes/sw1a1aa`

### `GET /v1/postcodes/search`

Partial postcode search, up to 100 results

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | partial postcode e.g. sw1a |
| `limit` | string | no | max 100 |
| `offset` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/postcodes/v1/postcodes/search?q=sw1a&limit=3`

### `GET /v1/outcodes/{outcode}`

Outcode district summary: admin areas, longitude/latitude

Example:

`GET https://specfleet.kopachelli.workers.dev/postcodes/v1/outcodes/ec1a`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
