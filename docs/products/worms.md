---
name: worms
category: worms
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/worms
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# worms — x402 paid API

WoRMS (World Register of Marine Species) REST API: resolve species names to AphiaIDs and back.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/worms`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/aphiaid/{name}`

AphiaID (taxon ID) for an exact scientific name.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | scientific name e.g. Octopus vulgaris |

Example:

`GET https://specfleet.kopachelli.workers.dev/worms/v1/aphiaid/Octopus%20vulgaris`

### `GET /v1/name/{id}`

Scientific name for a WoRMS AphiaID.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | AphiaID e.g. 138268 |

Example:

`GET https://specfleet.kopachelli.workers.dev/worms/v1/name/138268`

### `GET /v1/search/{name}`

Fuzzy search returning all matching taxa records for a name.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | name fragment e.g. Octopus |

Example:

`GET https://specfleet.kopachelli.workers.dev/worms/v1/search/Octopus`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
