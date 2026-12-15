---
name: rickmorty
category: rick-and-morty
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/rickmorty
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# rickmorty — x402 paid API

Rick and Morty API: characters, locations, episodes with images, origins, episode lists. Use when an agent needs TV reference data or demo content.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/rickmorty`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/character/{id}`

Character by id with status, species, origin, image.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rickmorty/v1/character/1`

### `GET /v1/character`

Character search; params name, status, species, gender, page.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no |  |
| `status` | string | no |  |
| `species` | string | no |  |
| `gender` | string | no |  |
| `page` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rickmorty/v1/character?name=rick`

### `GET /v1/location/{id}`

Location by id.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rickmorty/v1/location/1`

### `GET /v1/episode/{id}`

Episode by id with air date, characters, episode code.

| param | type | required | description |
|---|---|---|---|
| `id` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/rickmorty/v1/episode/1`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
