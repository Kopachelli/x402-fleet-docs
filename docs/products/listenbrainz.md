---
name: listenbrainz
category: music
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/listenbrainz
endpoints: 4
networks: "eip155:8453+137+42161+480"
---
# listenbrainz — x402 paid API

ListenBrainz public listening stats: sitewide top artists, per-user top artists/releases and playlists. Keyless for public data.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/listenbrainz`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/stats/sitewide/artists`

Most-listened artists across all ListenBrainz users.

| param | type | required | description |
|---|---|---|---|
| `count` | string | no | Number of artists |

Example:

`GET https://specfleet.kopachelli.workers.dev/listenbrainz/v1/stats/sitewide/artists?count=5`

### `GET /v1/stats/user/{user}/artists`

Top artists for a public ListenBrainz user.

| param | type | required | description |
|---|---|---|---|
| `user` | string | no | ListenBrainz username |
| `count` | string | no |  |
| `range` | string | no | e.g. 7day, 1month, 3month, 6month, 1year, all_time |

Example:

`GET https://specfleet.kopachelli.workers.dev/listenbrainz/v1/stats/user/bob/artists?count=5&range=1month`

### `GET /v1/stats/user/{user}/releases`

Top releases (albums) for a public ListenBrainz user.

| param | type | required | description |
|---|---|---|---|
| `user` | string | no |  |
| `count` | string | no |  |
| `range` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/listenbrainz/v1/stats/user/bob/releases?count=5`

### `GET /v1/user/{user}/playlists`

Playlists of a ListenBrainz user.

| param | type | required | description |
|---|---|---|---|
| `user` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/listenbrainz/v1/user/bob/playlists`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
