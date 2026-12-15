---
name: steamspy
category: steam
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/steamspy
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# steamspy — x402 paid API

SteamSpy API: Steam app details, genre popularity, and top 100 games

- **Base URL:** `https://specfleet.kopachelli.workers.dev/steamspy`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/appdetails`

SteamSpy app details (owners estimate, positive/negative reviews, etc)

| param | type | required | description |
|---|---|---|---|
| `appid` | string | no | Steam app ID e.g. 730 |

Example:

`GET https://specfleet.kopachelli.workers.dev/steamspy/v1/appdetails?appid=730`

### `GET /v1/genre`

Steam games by genre popularity

| param | type | required | description |
|---|---|---|---|
| `genre` | string | no | genre e.g. RPG, Action, Indie |

Example:

`GET https://specfleet.kopachelli.workers.dev/steamspy/v1/genre?genre=RPG`

### `GET /v1/top100`

Top 100 Steam games in the last 2 weeks

Example:

`GET https://specfleet.kopachelli.workers.dev/steamspy/v1/top100`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
