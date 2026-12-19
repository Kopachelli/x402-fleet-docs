---
name: macrostrat
category: macrostrat
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/macrostrat
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# macrostrat — x402 paid API

Macrostrat stratigraphic database API: columns, stratigraphic names and definitions for the rock record.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/macrostrat`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/columns`

List stratigraphic columns (geological sections) worldwide.

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | max results |
| `after` | string | no | pagination cursor |
| `lat` | string | no | latitude filter |
| `lng` | string | no | longitude filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/macrostrat/v1/columns?limit=5`

### `GET /v1/timescales`

Geologic timescale definitions (eras, periods, epochs).

Example:

`GET https://specfleet.kopachelli.workers.dev/macrostrat/v1/timescales`

### `GET /v1/defs/columns`

Column definition dictionary (fields and units).

Example:

`GET https://specfleet.kopachelli.workers.dev/macrostrat/v1/defs/columns`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
