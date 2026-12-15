---
name: bitbucket
category: dev
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/bitbucket
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# bitbucket — x402 paid API

Bitbucket Cloud public API: workspace repositories, repo details, commits, and branches

- **Base URL:** `https://specfleet.kopachelli.workers.dev/bitbucket`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/workspace/{workspace}`

List repositories in a Bitbucket workspace

| param | type | required | description |
|---|---|---|---|
| `workspace` | string | no | workspace slug, e.g. atlassian |
| `pagelen` | string | no | results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitbucket/v1/workspace/atlassian?pagelen=5`

### `GET /v1/repo/{workspace}/{repo}`

Bitbucket repository details

| param | type | required | description |
|---|---|---|---|
| `workspace` | string | no | workspace slug |
| `repo` | string | no | repository slug |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitbucket/v1/repo/atlassian/atlassian-event`

### `GET /v1/repo/{workspace}/{repo}/commits`

Recent commits for a Bitbucket repository

| param | type | required | description |
|---|---|---|---|
| `workspace` | string | no | workspace slug |
| `repo` | string | no | repository slug |
| `pagelen` | string | no | results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitbucket/v1/repo/atlassian/atlassian-event/commits?pagelen=5`

### `GET /v1/repo/{workspace}/{repo}/branches`

Branches for a Bitbucket repository

| param | type | required | description |
|---|---|---|---|
| `workspace` | string | no | workspace slug |
| `repo` | string | no | repository slug |
| `pagelen` | string | no | results per page, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/bitbucket/v1/repo/atlassian/atlassian-event/branches?pagelen=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
