---
name: zipgeo
category: zip
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/zipgeo
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# zipgeo — x402 paid API

Zip/postal code to place lookup (Zippopotam.us, 60+ countries). Use when an agent has a postal code and needs city/region/country.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/zipgeo`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/zip/{country}/{code}`

Place for a postal code, e.g. us/90210 or de/10115.

| param | type | required | description |
|---|---|---|---|
| `country` | string | no | 2-letter country code |
| `code` | string | no | Postal code |

Example:

`GET https://specfleet.kopachelli.workers.dev/zipgeo/v1/zip/us/90210`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
