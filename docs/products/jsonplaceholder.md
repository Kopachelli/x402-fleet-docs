---
name: jsonplaceholder
category: fake-data
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/jsonplaceholder
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# jsonplaceholder — x402 paid API

Classic JSONPlaceholder free REST API: posts, comments, users, todos, albums, photos. Use when an agent needs well-known test data shapes.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/jsonplaceholder`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/posts`

Blog posts; filter with userId or _start/_limit for pagination.

| param | type | required | description |
|---|---|---|---|
| `userId` | string | no | Filter by author user id |
| `_start` | string | no |  |
| `_limit` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsonplaceholder/v1/posts?_limit=3`

### `GET /v1/posts/{id}`

Single post by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsonplaceholder/v1/posts/1`

### `GET /v1/users`

Ten canonical test users.

Example:

`GET https://specfleet.kopachelli.workers.dev/jsonplaceholder/v1/users`

### `GET /v1/comments`

Comments; filter by postId.

| param | type | required | description |
|---|---|---|---|
| `postId` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsonplaceholder/v1/comments?postId=1`

### `GET /v1/todos`

Todo items; filter by userId or completed.

| param | type | required | description |
|---|---|---|---|
| `userId` | string | no |  |
| `completed` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/jsonplaceholder/v1/todos?userId=1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
