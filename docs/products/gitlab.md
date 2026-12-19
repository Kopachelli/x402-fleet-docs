---
name: gitlab
category: dev
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gitlab
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# gitlab — x402 paid API

GitLab.com public API: project search, project details, repository tree, and issues

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gitlab`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search public GitLab projects

| param | type | required | description |
|---|---|---|---|
| `search` | string | no | project search text |
| `order_by` | string | no | e.g. last_activity_at, created_at, name |
| `per_page` | string | no | results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gitlab/v1/search?search=gitlab&per_page=5`

### `GET /v1/project/{id}`

GitLab project details by numeric id or URL-encoded path

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | project id, e.g. 278964, or URL-encoded path |

Example:

`GET https://specfleet.kopachelli.workers.dev/gitlab/v1/project/278964`

### `GET /v1/project/{id}/tree`

Repository file tree for a GitLab project

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | project id or URL-encoded path |
| `per_page` | string | no | entries per page, default 20 |
| `path` | string | no | optional directory path |
| `ref` | string | no | optional branch/tag/ref |

Example:

`GET https://specfleet.kopachelli.workers.dev/gitlab/v1/project/278964/tree?per_page=5`

### `GET /v1/project/{id}/issues`

Issues for a GitLab project

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | project id or URL-encoded path |
| `state` | string | no | opened, closed, or all |
| `per_page` | string | no | results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gitlab/v1/project/278964/issues?state=opened&per_page=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
