---
name: statcan
category: statistics
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/statcan
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# statcan — x402 paid API

Statistics Canada Web Data Service (WDS): catalogue of all statistical cubes and time-series vector data by reference period. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/statcan`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/cubes`

List all Statistics Canada cubes (productId, CANSIM id, English/French titles). Large response.

Example:

`GET https://specfleet.kopachelli.workers.dev/statcan/v1/cubes`

### `GET /v1/vectors`

Time-series data for one or more vector IDs within a reference period range.

| param | type | required | description |
|---|---|---|---|
| `vectorIds` | string | no | Comma-separated vector IDs, e.g. 41690973 |
| `startRefPeriod` | string | no | Start reference period YYYY-MM-DD, e.g. 2024-01-01 |
| `endReferencePeriod` | string | no | End reference period YYYY-MM-DD, e.g. 2024-12-31 |

Example:

`GET https://specfleet.kopachelli.workers.dev/statcan/v1/vectors?vectorIds=41690973&startRefPeriod=2024-01-01&endReferencePeriod=2024-12-31`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
