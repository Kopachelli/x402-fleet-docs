---
name: picsum
category: images
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/picsum
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# picsum — x402 paid API

Lorem Picsum placeholder images: random or seeded photos at any size, plus image list metadata. Use when an agent needs placeholder/test images.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/picsum`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/image/{w}/{h}`

Placeholder JPEG image at width x height. Optional ?seed= for deterministic image, ?grayscale, ?blur.

| param | type | required | description |
|---|---|---|---|
| `w` | string | no | Width px |
| `h` | string | no | Height px |
| `seed` | string | no |  |
| `grayscale` | string | no | true for B&W |
| `blur` | string | no | 0-10 |

Example:

`GET https://specfleet.kopachelli.workers.dev/picsum/v1/image/800/600?seed=demo`

### `GET /v1/list`

Paginated list of available picsum photos with author and dims.

| param | type | required | description |
|---|---|---|---|
| `page` | string | no |  |
| `limit` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/picsum/v1/list?page=1&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
