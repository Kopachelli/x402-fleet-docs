---
name: dnd5e
category: dnd
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dnd5e
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# dnd5e — x402 paid API

D&D 5e API: monsters, spells, classes, equipment reference data

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dnd5e`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/monsters`

List all D&D 5e monsters

Example:

`GET https://specfleet.kopachelli.workers.dev/dnd5e/v1/monsters`

### `GET /v1/monsters/{slug}`

Get a monster by slug e.g. aboleth, dragon

| param | type | required | description |
|---|---|---|---|
| `slug` | string | no | monster slug |

Example:

`GET https://specfleet.kopachelli.workers.dev/dnd5e/v1/monsters/aboleth`

### `GET /v1/spells`

List all D&D 5e spells

Example:

`GET https://specfleet.kopachelli.workers.dev/dnd5e/v1/spells`

### `GET /v1/classes`

List all D&D 5e classes

Example:

`GET https://specfleet.kopachelli.workers.dev/dnd5e/v1/classes`

### `GET /v1/equipment`

List all D&D 5e equipment

Example:

`GET https://specfleet.kopachelli.workers.dev/dnd5e/v1/equipment`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
