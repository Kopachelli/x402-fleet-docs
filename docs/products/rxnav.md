---
name: rxnav
category: drugs
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/rxnav
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# rxnav — x402 paid API

RxNav REST API: drug name to RxCUI lookup, approximate term matching, drug details

- **Base URL:** `https://specfleet.kopachelli.workers.dev/rxnav`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/rxcui`

Get RxCUI(s) for a drug name

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | drug name e.g. aspirin |

Example:

`GET https://specfleet.kopachelli.workers.dev/rxnav/v1/rxcui?name=aspirin`

### `GET /v1/approximate`

Approximate term matching for drugs/ingredients

| param | type | required | description |
|---|---|---|---|
| `term` | string | no | term to match e.g. asprin |
| `maxEntries` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/rxnav/v1/approximate?term=asprin&maxEntries=5`

### `GET /v1/drugs`

Get drug details (ingredients, brands, classes) by name

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | drug name |

Example:

`GET https://specfleet.kopachelli.workers.dev/rxnav/v1/drugs?name=aspirin`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
