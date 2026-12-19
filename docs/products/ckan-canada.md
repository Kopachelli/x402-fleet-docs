---
name: ckan-canada
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ckan-canada
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# ckan-canada — x402 paid API

Government of Canada open data portal (open.canada.ca), a CKAN instance. Search datasets and show dataset details. Keyless JSON API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ckan-canada`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Full-text search over Canadian open datasets (CKAN package_search).

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. census |
| `rows` | string | no | max results, default 10 |
| `start` | string | no | pagination offset |
| `fq` | string | no | optional CKAN filter query |
| `sort` | string | no | optional sort, e.g. metadata_modified desc |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-canada/v1/search?q=census&rows=5`

### `GET /v1/package`

Show full metadata for one dataset by id or name (CKAN package_show).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset id or name |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-canada/v1/package?id=7153dd88-5aae-4cf6-a8e6-047f9e4bbff0`

### `GET /v1/organizations`

List all publishing organizations on the portal (CKAN organization_list).

| param | type | required | description |
|---|---|---|---|
| `all_fields` | string | no | true for full org records |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-canada/v1/organizations`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
