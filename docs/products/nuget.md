---
name: nuget
category: nuget
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nuget
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# nuget — x402 paid API

NuGet package registry: flat-container version lists and Azure Search package search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nuget`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/package/{id}`

All published versions of a NuGet package (flat container index).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | Package ID, lowercase, e.g. newtonsoft.json |

Example:

`GET https://specfleet.kopachelli.workers.dev/nuget/v1/package/newtonsoft.json`

### `GET /v1/search`

Search nuget.org packages by keyword.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search query |
| `take` | string | no | Max results, default 10 |
| `skip` | string | no | Pagination offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/nuget/v1/search?q=jquery&take=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
