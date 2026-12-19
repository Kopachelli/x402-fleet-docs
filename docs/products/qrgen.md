---
name: qrgen
category: qr
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/qrgen
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# qrgen — x402 paid API

QR code generator: returns a PNG image for any text/URL. Use when an agent needs QR codes for links, payments, Wi-Fi, vCards.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/qrgen`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/qr`

Generate QR code PNG. Params: data (required), size (px, default 300), margin, color, bgcolor.

| param | type | required | description |
|---|---|---|---|
| `data` | string | no | Text or URL to encode |
| `size` | string | no | Image size px |
| `margin` | string | no |  |
| `color` | string | no | e.g. 000000 |
| `bgcolor` | string | no | e.g. FFFFFF |

Example:

`GET https://specfleet.kopachelli.workers.dev/qrgen/v1/qr?data=https%3A%2F%2Fexample.com&size=300`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
