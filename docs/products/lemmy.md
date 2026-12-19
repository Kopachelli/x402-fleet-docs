---
name: lemmy
category: community
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/lemmy
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# lemmy — x402 paid API

Lemmy community API (lemmy.world): posts, communities, post detail, and site info

- **Base URL:** `https://specfleet.kopachelli.workers.dev/lemmy`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/posts`

List posts, optionally scoped to a community

| param | type | required | description |
|---|---|---|---|
| `community_name` | string | no | community name, e.g. programming |
| `sort` | string | no | Active, Hot, New, Old, TopDay, TopWeek, TopMonth, TopYear, TopAll |
| `limit` | string | no | max posts, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/lemmy/v1/posts?community_name=programming&sort=New&limit=5`

### `GET /v1/communities`

List Lemmy communities

| param | type | required | description |
|---|---|---|---|
| `limit` | string | no | max communities, default 10 |
| `sort` | string | no | Active, New, Old, TopDay, TopWeek, TopMonth, TopYear, TopAll |
| `q` | string | no | optional search text |

Example:

`GET https://specfleet.kopachelli.workers.dev/lemmy/v1/communities?limit=5&sort=Active&q=programming`

### `GET /v1/post/{id}`

Get a single Lemmy post by id

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | post id |

Example:

`GET https://specfleet.kopachelli.workers.dev/lemmy/v1/post/1`

### `GET /v1/site`

Lemmy instance site info

Example:

`GET https://specfleet.kopachelli.workers.dev/lemmy/v1/site`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
