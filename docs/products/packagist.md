---
name: packagist
category: php
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/packagist
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# packagist — x402 paid API

Packagist PHP/Composer package registry: package metadata and search.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/packagist`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/package/{vendor}/{name}`

Packagist metadata for a PHP package (versions, downloads, source).

| param | type | required | description |
|---|---|---|---|
| `vendor` | string | no | Vendor/namespace, e.g. laravel |
| `name` | string | no | Package name, e.g. framework |

Example:

`GET https://specfleet.kopachelli.workers.dev/packagist/v1/package/laravel/framework`

### `GET /v1/search`

Search Packagist packages by keyword.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Search text |
| `per_page` | string | no | Results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/packagist/v1/search?q=laravel&per_page=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
