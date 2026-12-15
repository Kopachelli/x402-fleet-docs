---
name: deezer
category: music
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/deezer
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# deezer — x402 paid API

Deezer music API: search tracks/artists/albums, get track, artist, album details

- **Base URL:** `https://specfleet.kopachelli.workers.dev/deezer`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Deezer catalog (tracks, albums, artists)

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | search query |
| `limit` | string | no | max results, default 10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/deezer/v1/search?q=daft%20punk&limit=5`

### `GET /v1/track/{id}`

Get a Deezer track by ID

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | track ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/deezer/v1/track/3135556`

### `GET /v1/artist/{id}`

Get a Deezer artist by ID

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | artist ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/deezer/v1/artist/27`

### `GET /v1/album/{id}`

Get a Deezer album by ID

| param | type | required | description |
|---|---|---|---|
| `id` | string | no | album ID |

Example:

`GET https://specfleet.kopachelli.workers.dev/deezer/v1/album/302127`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
