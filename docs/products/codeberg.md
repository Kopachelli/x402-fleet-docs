---
name: codeberg
category: code
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/codeberg
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# codeberg — x402 paid API

Codeberg API (Gitea-compatible): repositories, users, branches, commits. Free, no key for public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/codeberg`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/repos/{owner}/{repo}`

Repository metadata, stats and topics.

| param | type | required | description |
|---|---|---|---|
| `owner` | string | no | Owner/org name, e.g. Codeberg |
| `repo` | string | no | Repository name, e.g. Forgejo |

Example:

`GET https://specfleet.kopachelli.workers.dev/codeberg/v1/repos/Codeberg/Forgejo`

### `GET /v1/users/{username}`

User profile information.

| param | type | required | description |
|---|---|---|---|
| `username` | string | no | Username |

Example:

`GET https://specfleet.kopachelli.workers.dev/codeberg/v1/users/octocat`

### `GET /v1/repos/{owner}/{repo}/branches`

List branches of a repository.

| param | type | required | description |
|---|---|---|---|
| `owner` | string | no | Owner/org name |
| `repo` | string | no | Repository name |

Example:

`GET https://specfleet.kopachelli.workers.dev/codeberg/v1/repos/Codeberg/Forgejo/branches`

### `GET /v1/repos/{owner}/{repo}/commits`

Recent commits of a repository (default branch).

| param | type | required | description |
|---|---|---|---|
| `owner` | string | no | Owner/org name |
| `repo` | string | no | Repository name |
| `limit` | string | no | Max commits, default 50 |

Example:

`GET https://specfleet.kopachelli.workers.dev/codeberg/v1/repos/Codeberg/Forgejo/commits?limit=10`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
