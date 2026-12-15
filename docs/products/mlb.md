---
name: mlb
category: mlb
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/mlb
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# mlb — x402 paid API

MLB Stats API: daily schedules with game times/status, team rosters and standings. Use when an agent needs Major League Baseball data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/mlb`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/schedule`

Games for a date (YYYY-MM-DD) with teams, times, venue, status.

| param | type | required | description |
|---|---|---|---|
| `date` | string | no | YYYY-MM-DD |

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb/v1/schedule?date=2025-07-04`

### `GET /v1/teams`

All 30 MLB teams with ids, names, venues.

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb/v1/teams`

### `GET /v1/standings`

League standings; params leagueId (103 AL, 104 NL), season, standingsTypes.

| param | type | required | description |
|---|---|---|---|
| `leagueId` | string | no |  |
| `season` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb/v1/standings?leagueId=103`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
