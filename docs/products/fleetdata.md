---
name: fleetdata
category: open-data
price_usdc: "0.005"
url: https://fleetdata.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# fleetdata — x402 paid API

Multi-portal open-data proxy — ONE worker serving 114 government portals (Socrata + CKAN) via GET /p/{portal}/{upstream-path}. Socrata: /p/nyc/api/views.json, /p/nyc/resource/{id}.json. CKAN: /p/uk/api/3/action/package_search?q=... Full portal list free at /v1/portals. $0.005/call — the consolidation architecture that scales catalog beyond worker limits.

- **Base URL:** `https://fleetdata.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/portals`
Example:

`GET https://fleetdata.kopachelli.workers.devGET /v1/portals — free portal list`

### `GET /p/{portal}/*`
Example:

`GET https://fleetdata.kopachelli.workers.devGET /p/nyc/api/views.json — $0.005`

### `GET /p/{portal}/*`
Example:

`GET https://fleetdata.kopachelli.workers.devGET /p/uk/api/3/action/package_search?q=transport — $0.005`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
