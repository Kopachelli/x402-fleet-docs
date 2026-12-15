---
name: pravatar
category: avatars
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/pravatar
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# pravatar — x402 paid API

Pravatar placeholder avatars: random or seeded human face photos at any size. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/pravatar`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/image/{size}`

Random avatar at size like 150 or 300x200.

| param | type | required | description |
|---|---|---|---|
| `size` | string | no | e.g. 150 or 300x200 |

Example:

`GET https://specfleet.kopachelli.workers.dev/pravatar/v1/image/150`

### `GET /v1/image/{size}/{seed}`

Deterministic avatar for a seed value (same seed = same face).

| param | type | required | description |
|---|---|---|---|
| `size` | string | no |  |
| `seed` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/pravatar/v1/image/150/john`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
