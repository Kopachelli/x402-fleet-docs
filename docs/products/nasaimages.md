---
name: nasaimages
category: nasa
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/nasaimages
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# nasaimages — x402 paid API

NASA Image and Video Library API: search 140k+ NASA images, videos, audio by keyword. Free, no key (unlike api.nasa.gov).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/nasaimages`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search NASA media. Params: q (query), media_type (image/video/audio), page_size.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no |  |
| `media_type` | string | no |  |
| `page_size` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/nasaimages/v1/search?q=neptune&media_type=image&page_size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
