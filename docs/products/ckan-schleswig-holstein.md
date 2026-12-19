---
name: ckan-schleswig-holstein
category: data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# ckan-schleswig-holstein — x402 paid API

Schleswig-Holstein state open data portal (opendata.schleswig-holstein.de), a CKAN instance. Search datasets, show dataset details, and list groups, organizations, tags and portal status. Keyless JSON API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Full-text search over Schleswig-Holstein open datasets (CKAN package_search).

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query, e.g. bebauungsplan |
| `rows` | string | no | max results, default 10 |
| `start` | string | no | pagination offset |
| `fq` | string | no | optional CKAN filter query |
| `sort` | string | no | optional sort, e.g. metadata_modified desc |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein/v1/search?q=bebauungsplan&rows=5`

### `GET /v1/package`

Show full metadata for one dataset by id or name (CKAN package_show).

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | dataset id or name |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein/v1/package?id=bebauungsplan-227-a`

### `GET /v1/organizations`

List all publishing organizations on the portal (CKAN organization_list).

| param | type | required | description |
|---|---|---|---|
| `all_fields` | string | no | true for full org records |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein/v1/organizations`

### `GET /v1/groups`

List all dataset groups/categories (CKAN group_list).

| param | type | required | description |
|---|---|---|---|
| `all_fields` | string | no | true for full group records |

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein/v1/groups`

### `GET /v1/status`

CKAN portal status: site title, CKAN version and enabled extensions.

Example:

`GET https://specfleet.kopachelli.workers.dev/ckan-schleswig-holstein/v1/status`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
