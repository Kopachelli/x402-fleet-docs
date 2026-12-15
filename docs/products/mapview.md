---
name: mapview
category: geo
price_usdc: "0.005"
url: https://mapview.kopachelli.workers.dev
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# mapview — x402 paid API

Maps & imagery for agents: static satellite/street map IMAGES (Mapbox satellite-streets, streets, dark, outdoors), XYZ tile proxy (Esri World Imagery, CARTO basemaps, OpenTopoMap), elevation lookup (SRTM). Returns image bytes for vision models or tile assembly. $0.005/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://mapview.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/static-map`
Example:

`GET https://mapview.kopachelli.workers.dev/v1/static-map?lon=13.405&lat=52.52&zoom=11&style=satellite&w=600&h=400`

### `GET /v1/tiles/{provider}/{z}/{x}/{y}`
Example:

`GET https://mapview.kopachelli.workers.dev/v1/tiles/esri/10/528/340`

### `GET /v1/elevation`
Example:

`GET https://mapview.kopachelli.workers.dev/v1/elevation?lat=52.52&lon=13.405`

### `GET /v1/styles`
Example:

`GET https://mapview.kopachelli.workers.dev/v1/styles`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
