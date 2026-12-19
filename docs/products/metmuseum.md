---
name: metmuseum
category: art
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/metmuseum
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# metmuseum — x402 paid API

The Met Museum Collection API: search objects, get object details, list departments

- **Base URL:** `https://specfleet.kopachelli.workers.dev/metmuseum`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Met collection objects (returns object IDs)

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query e.g. van gogh |
| `limit` | string | no | max object IDs returned, default 10 |
| `hasImages` | string | no | true to only return objects with images |

Example:

`GET https://specfleet.kopachelli.workers.dev/metmuseum/v1/search?q=van%20gogh&limit=10&hasImages=true`

### `GET /v1/objects/{id}`

Get full details for a Met collection object

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | object ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/metmuseum/v1/objects/436535`

### `GET /v1/departments`

List Met museum departments

Example:

`GET https://specfleet.kopachelli.workers.dev/metmuseum/v1/departments`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
