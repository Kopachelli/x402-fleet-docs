---
name: codeforces
category: codeforces
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/codeforces
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# codeforces — x402 paid API

Codeforces API: contests, problemset, and user ratings. Keyless public API.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/codeforces`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/contests`

List of Codeforces contests with phases and timing.

Example:

`GET https://specfleet.kopachelli.workers.dev/codeforces/v1/contests`

### `GET /v1/problems`

Full Codeforces problemset: problem metadata and ratings.

Example:

`GET https://specfleet.kopachelli.workers.dev/codeforces/v1/problems`

### `GET /v1/user/{handles}`

Codeforces user profiles by handle(s), semicolon-separated for multiple.

| param | type | required | description |
|---|---|---|---|
| `handles` | string | no | Handle(s), e.g. tourist or tourist;Petr |

Example:

`GET https://specfleet.kopachelli.workers.dev/codeforces/v1/user/tourist`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
