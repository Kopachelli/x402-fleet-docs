---
name: gbfs-bike
category: bike-share
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gbfs-bike
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# gbfs-bike — x402 paid API

GBFS bike-share feeds (no key): station information and real-time status for Citi Bike NYC and Capital Bikeshare DC

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gbfs-bike`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/citibike/stations`

Citi Bike NYC station information (locations, capacity)

Example:

`GET https://specfleet.kopachelli.workers.dev/gbfs-bike/v1/citibike/stations`

### `GET /v1/citibike/status`

Citi Bike NYC real-time station status (bike/dock counts)

Example:

`GET https://specfleet.kopachelli.workers.dev/gbfs-bike/v1/citibike/status`

### `GET /v1/capitalbike/stations`

Capital Bikeshare (Washington DC) station information

Example:

`GET https://specfleet.kopachelli.workers.dev/gbfs-bike/v1/capitalbike/stations`

### `GET /v1/capitalbike/status`

Capital Bikeshare (Washington DC) real-time station status

Example:

`GET https://specfleet.kopachelli.workers.dev/gbfs-bike/v1/capitalbike/status`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
