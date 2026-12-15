---
name: weatherapi
category: weather
price_usdc: "0.005"
url: https://weatherapi.kopachelli.workers.dev
endpoints: 7
networks: "eip155:8453+137+42161+480"
---
# weatherapi — x402 paid API

WeatherAPI.com endpoints complementing weathernow (open-meteo): current conditions with AQI/UV/pollen, 14-day forecast, severe weather alerts, sun/moon astronomy, marine forecast with tides, location autocomplete, historical weather. $0.005/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://weatherapi.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 7
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/current`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/current?q=London`

### `GET /v1/forecast`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/forecast?q=Berlin&days=7`

### `GET /v1/alerts`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/alerts?q=Miami`

### `GET /v1/astronomy`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/astronomy?q=Tokyo&dt=2026-11-26`

### `GET /v1/search`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/search?q=new%20york`

### `GET /v1/history`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/history?q=London&dt=2026-10-15`

### `GET /v1/marine`
Example:

`GET https://weatherapi.kopachelli.workers.dev/v1/marine?q=Miami%20Beach&days=3`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
