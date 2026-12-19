---
name: dbnomics
category: dbnomics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/dbnomics
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# dbnomics — x402 paid API

DBnomics API: search and fetch normalized economic/statistical datasets and series from 100+ providers (World Bank, IMF, Eurostat...).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/dbnomics`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Full-text search across all DBnomics datasets/series.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | query e.g. GDP |
| `limit` | string | no | max results |
| `offset` | string | no | offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/dbnomics/v1/search?q=gdp&limit=5`

### `GET /v1/datasets/{provider}`

List datasets for a provider e.g. WB (World Bank), IMF, OECD.

| param | type | required | description |
|---|---|---|---|
| `provider` | string | no | provider code |
| `limit` | string | no | max results |
| `offset` | string | no | offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/dbnomics/v1/datasets/WB?limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
