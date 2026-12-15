---
name: pubdart
category: dart
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pubdart
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# pubdart — x402 paid API

Dart/Flutter pub.dev registry: package metadata, version history, and search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pubdart`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/package/{name}`

pub.dev package metadata: latest version, publisher, scores.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Package name, e.g. http |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubdart/v1/package/http`

### `GET /v1/package/{name}/versions/{version}`

pub.dev package data for a specific published version.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no | Package name |
| `version` | string | no | Version, e.g. 1.6.0 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubdart/v1/package/http/versions/1.6.0`

### `GET /v1/search`

Search pub.dev packages by keyword.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search query |
| `page` | string | no | Result page, default 1 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pubdart/v1/search?q=http&page=1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
