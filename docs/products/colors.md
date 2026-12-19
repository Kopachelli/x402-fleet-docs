---
name: colors
category: color
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/colors
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# colors — x402 paid API

Color information by hex code or name (TheColorAPI). Use when an agent needs RGB/HSL values, contrast info, or color naming.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/colors`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/hex`

Full color info (RGB, HSL, HSV, contrast) for a hex code.

| param | type | required | description |
|---|---|---|---|
| `hex` | string | no | Hex color without #, e.g. 1a73e8 |

Example:

`GET https://specfleet.kopachelli.workers.dev/colors/v1/hex?hex=1a73e8`

### `GET /v1/name`

Hex code + info for a color name, e.g. crimson.

| param | type | required | description |
|---|---|---|---|
| `name` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/colors/v1/name?name=crimson`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
