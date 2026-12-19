---
name: microlink
category: url
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/microlink
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# microlink — x402 paid API

URL metadata + link previews (Microlink free tier). Use when an agent needs title, description, image, author of any webpage.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/microlink`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/preview`

Extract title, description, image, logo, author, date from any URL.

| param | type | required | description |
|---|---|---|---|
| `url` | string | no | Target URL |
| `palette` | boolean | no | Include color palette |
| `audio` | boolean | no | Include audio metadata |
| `video` | boolean | no | Include video metadata |

Example:

`GET https://specfleet.kopachelli.workers.dev/microlink/v1/preview?url=https%3A%2F%2Fexample.com&palette=true`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
