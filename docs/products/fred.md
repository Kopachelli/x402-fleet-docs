---
name: fred
category: finance
price_usdc: "0.005"
url: https://fred.kopachelli.workers.dev
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# fred — x402 paid API

US macro & economic data via FRED (St. Louis Fed, 800k+ series): oil prices (WTI/Brent/gas), agriculture commodities (corn/wheat/soy), CPI, Fed funds, Treasury yields, unemployment, GDP. Search series, get observations, or one-call curated bundles (oil|agri|macro|rates|all). $0.005/call on Base/Polygon/Arbitrum/World.

- **Base URL:** `https://fred.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search?q=`
Example:

`GET https://fred.kopachelli.workers.dev/v1/search?q=oil%20price&limit=10`

### `GET /v1/obs/{series_id}`
Example:

`GET https://fred.kopachelli.workers.dev/v1/obs/DCOILWTICO?start=2026-01-01&limit=30`

### `GET /v1/info/{series_id}`
Example:

`GET https://fred.kopachelli.workers.dev/v1/info/CPIAUCSL`

### `GET /v1/bundle/{name}`
Example:

`GET https://fred.kopachelli.workers.dev/v1/bundle/oil?days=30`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
