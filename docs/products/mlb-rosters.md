---
name: mlb-rosters
category: mlb
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/mlb-rosters
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# mlb-rosters — x402 paid API

MLB Stats API extras: team rosters, player details, and venue info. Keyless.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/mlb-rosters`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/teams/{id}/roster`

Active roster for an MLB team id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | MLB team id (e.g. 119 = Dodgers) |
| `season` | string | no | Season year |
| `rosterType` | string | no | active or fullSeason |

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb-rosters/v1/teams/119/roster?season=2025`

### `GET /v1/people/{id}`

MLB player/person details by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | MLB person id |

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb-rosters/v1/people/660271`

### `GET /v1/venues/{id}`

MLB venue/stadium details by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | MLB venue id |

Example:

`GET https://specfleet.kopachelli.workers.dev/mlb-rosters/v1/venues/3313`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
