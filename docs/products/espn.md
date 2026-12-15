---
name: espn
category: sports
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/espn
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# espn — x402 paid API

ESPN public site API: scoreboards and teams for NFL, NBA, MLB, NHL, soccer, and more

- **Base URL:** `https://specfleet.kopachelli.workers.dev/espn`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/scoreboard/{sport}/{league}`

ESPN scoreboard for a sport/league, e.g. football/nfl or soccer/eng.1

| param | type | required | description |
|---|---|---|---|
| `sport` | string | no | sport slug, e.g. football, basketball, baseball, hockey, soccer |
| `league` | string | no | league slug, e.g. nfl, nba, mlb, nhl, eng.1 |
| `dates` | string | no | optional YYYYMMDD date |
| `limit` | string | no | max events, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/espn/v1/scoreboard/football/nfl?limit=5`

### `GET /v1/teams/{sport}/{league}`

Teams for an ESPN sport/league

| param | type | required | description |
|---|---|---|---|
| `sport` | string | no | sport slug |
| `league` | string | no | league slug |
| `limit` | string | no | max teams, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/espn/v1/teams/football/nfl?limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
