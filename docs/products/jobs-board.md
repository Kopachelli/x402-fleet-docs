---
name: jobs-board
category: jobs
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/jobs-board
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# jobs-board — x402 paid API

Remote job boards: Remotive search, Remote OK latest jobs, and Arbeitnow pages

- **Base URL:** `https://specfleet.kopachelli.workers.dev/jobs-board`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/remotive`

Search Remotive remote jobs

| param | type | required | description |
|---|---|---|---|
| `search` | string | no | search text |
| `limit` | string | no | max jobs, default 10 |
| `category` | string | no | optional category filter |

Example:

`GET https://specfleet.kopachelli.workers.dev/jobs-board/v1/remotive?search=python&limit=10`

### `GET /v1/remoteok`

Latest Remote OK jobs (first array item is a legal notice)

Example:

`GET https://specfleet.kopachelli.workers.dev/jobs-board/v1/remoteok`

### `GET /v1/arbeitnow`

Arbeitnow remote job board page

| param | type | required | description |
|---|---|---|---|
| `page` | string | no | page number, default 1 |

Example:

`GET https://specfleet.kopachelli.workers.dev/jobs-board/v1/arbeitnow?page=1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
