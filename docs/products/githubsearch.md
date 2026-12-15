---
name: githubsearch
category: github
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/githubsearch
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# githubsearch — x402 paid API

GitHub code/repo search API: find repos and code by query, language, stars. Free unauthenticated (60 req/hr).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/githubsearch`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/repositories`

Search GitHub repos. Params: q (query), sort (stars/forks/updated), per_page.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no |  |
| `sort` | string | no |  |
| `per_page` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/githubsearch/v1/repositories?q=cloudflare%20workers&sort=stars&per_page=5`

### `GET /v1/code`

Search GitHub code. Params: q, per_page.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no |  |
| `per_page` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/githubsearch/v1/code?q=x402%20payment&per_page=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
