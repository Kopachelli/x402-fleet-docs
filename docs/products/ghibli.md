---
name: ghibli
category: ghibli
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/ghibli
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# ghibli — x402 paid API

Studio Ghibli API: films, people, and locations from Ghibli movies

- **Base URL:** `https://specfleet.kopachelli.workers.dev/ghibli`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/films`

List all Studio Ghibli films

Example:

`GET https://specfleet.kopachelli.workers.dev/ghibli/v1/films`

### `GET /v1/films/{id}`

Get a single Ghibli film by ID

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | film UUID |

Example:

`GET https://specfleet.kopachelli.workers.dev/ghibli/v1/films/2baf70d1-42bb-4437-b551-e5fed5a87abe`

### `GET /v1/people`

List people associated with Ghibli films

Example:

`GET https://specfleet.kopachelli.workers.dev/ghibli/v1/people`

### `GET /v1/locations`

List locations appearing in Ghibli films

Example:

`GET https://specfleet.kopachelli.workers.dev/ghibli/v1/locations`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
