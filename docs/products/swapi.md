---
name: swapi
category: star-wars
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/swapi
endpoints: 5
networks: "eip155:8453+137+42161+480"
---
# swapi — x402 paid API

Star Wars API (SWAPI): characters, planets, films, species, starships, vehicles. Use when an agent needs canonical sci-fi reference data or demo content.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/swapi`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 5
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/people/{id}`

Character by numeric id, e.g. 1 = Luke Skywalker.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/swapi/v1/people/1`

### `GET /v1/planets/{id}`

Planet by id, e.g. 1 = Tatooine.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/swapi/v1/planets/1`

### `GET /v1/films/{id}`

Film by id, e.g. 1 = A New Hope.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/swapi/v1/films/1`

### `GET /v1/species/{id}`

Species by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/swapi/v1/species/1`

### `GET /v1/search`

Search people/planets/films by name or title via ?resource=people|planets|films|species|starships|vehicles and ?q=.

| param | type | required | description |
|---|---|---|---|
| `resource` | string | no | people\|planets\|films\|species\|starships\|vehicles |
| `q` | string | no | Search term |

Example:

`GET https://specfleet.kopachelli.workers.dev/swapi/v1/search?resource=people&q=skywalker`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
