---
name: fieldsense
category: geo
price_usdc: "0.005"
url: https://fieldsense.kopachelli.workers.dev
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# fieldsense — x402 paid API

Use when an agent needs to know what is actually growing or changing at a location on Earth - crop health, vegetation cover, land change - rather than what a database claims. Sentinel-2 satellite scene discovery with cloud-cover filtering, NDVI band assets, thumbnails, and true-color imagery metadata.

- **Base URL:** `https://fieldsense.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/scenes?lat&lon&radius_km`
Example:

`GET https://fieldsense.kopachelli.workers.dev/v1/scenes?lat=52.52&lon=13.405&radius_km=25&max_cloud=30&limit=10`

### `GET /v1/scene/{id}`
Example:

`GET https://fieldsense.kopachelli.workers.dev/v1/scene/S2C_33UVT_20261027_0_L2A`

### `GET /v1/bands`
Example:

`GET https://fieldsense.kopachelli.workers.dev/v1/bands`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
