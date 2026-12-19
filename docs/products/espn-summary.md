---
name: espn-summary
category: sports
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/espn-summary
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# espn-summary — x402 paid API

ESPN game summary: boxscore, plays, leaders, win probability for a specific event id. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/espn-summary`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/summary/{sport}/{league}`

Full game summary (boxscore, plays, articles) for an ESPN event id.

| param | type | required | description |
|---|---|---|---|
| `sport` | string | no | sport slug, e.g. football, basketball, baseball, hockey, soccer |
| `league` | string | no | league slug, e.g. nfl, nba, mlb, nhl, eng.1 |
| `event` | string | no | ESPN event id |

Example:

`GET https://specfleet.kopachelli.workers.dev/espn-summary/v1/summary/football/nfl?event=401772987`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
