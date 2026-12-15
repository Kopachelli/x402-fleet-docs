---
name: croncallback
category: ops
price_usdc: "0.005"
url: https://croncallback.kopachelli.workers.dev
endpoints: 4
networks: "eip155:8453"
---
# croncallback — x402 paid API

Scheduled HTTP callbacks — register a URL to be POSTed every N seconds (min 60) via Workers cron; optional HMAC-SHA256 signing

- **Base URL:** `https://croncallback.kopachelli.workers.dev`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 4
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `POST /v1/callback`
Example:

`POST https://croncallback.kopachelli.workers.dev{"ns":"mine","url":"https://example.com/hook","interval_s":300}`

### `GET /v1/callbacks`
Example:

`GET https://croncallback.kopachelli.workers.dev/v1/callbacks?ns=mine`

### `GET /v1/callback/runs`
Example:

`GET https://croncallback.kopachelli.workers.dev/v1/callback/runs?ns=mine`

### `DELETE /v1/callback`
Example:

`DELETE https://croncallback.kopachelli.workers.dev/v1/callback?id=<uuid>`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
