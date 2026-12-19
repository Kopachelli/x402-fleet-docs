---
name: jsdelivr
category: npm
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/jsdelivr
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# jsdelivr — x402 paid API

jsDelivr data API: package metadata, versions, file trees, and CDN stats for npm/GitHub/PyPI packages.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/jsdelivr`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/package/{type}/{name}`

Package metadata: tags, versions, and default file entry.

| param | type | required | description |
|---|---|---|---|
| `type` | string | no | Package source type |
| `name` | string | no | Package name, e.g. hono (or user/repo for gh) |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsdelivr/v1/package/npm/hono`

### `GET /v1/package/{type}/{name}/{version}`

File tree for a specific package version.

| param | type | required | description |
|---|---|---|---|
| `type` | string | no | Package source type |
| `name` | string | no | Package name |
| `version` | string | no | Version or dist-tag, e.g. 4.13.23 or latest |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsdelivr/v1/package/npm/hono/4.13.23`

### `GET /v1/stats/{type}/{name}`

CDN hit statistics for a package (requests, bandwidth, popularity).

| param | type | required | description |
|---|---|---|---|
| `type` | string | no | Package source type |
| `name` | string | no | Package name |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsdelivr/v1/stats/npm/react`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
