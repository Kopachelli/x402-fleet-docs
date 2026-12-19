---
name: cactus
category: chemistry
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/cactus
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# cactus — x402 paid API

NCI CACTUS chemical structure resolver: convert compound names/identifiers to SMILES, InChI and InChIKey. Plain text output.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/cactus`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/smiles/{name}`

SMILES string for a compound name or identifier.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | compound name or identifier e.g. aspirin |

Example:

`GET https://specfleet.kopachelli.workers.dev/cactus/v1/smiles/aspirin`

### `GET /v1/inchi/{name}`

InChI string for a compound name or identifier.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | compound name or identifier |

Example:

`GET https://specfleet.kopachelli.workers.dev/cactus/v1/inchi/aspirin`

### `GET /v1/inchikey/{name}`

InChIKey for a compound name or identifier.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | compound name or identifier |

Example:

`GET https://specfleet.kopachelli.workers.dev/cactus/v1/inchikey/aspirin`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
