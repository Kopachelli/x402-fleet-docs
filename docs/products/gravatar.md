---
name: gravatar
category: gravatar
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/gravatar
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# gravatar — x402 paid API

Gravatar by MD5 email hash: public profile JSON and avatar images

- **Base URL:** `https://specfleet.kopachelli.workers.dev/gravatar`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/profile/{md5}`

Gravatar profile JSON for an MD5 email hash

| param | type | required | description |
|---|---|---|---|
| `md5` | string | no | MD5 hash of the email address |

Example:

`GET https://specfleet.kopachelli.workers.dev/gravatar/v1/profile/205e460b479e2e5b48aec07710c08d50`

### `GET /v1/avatar/{md5}`

Gravatar avatar image for an MD5 email hash

| param | type | required | description |
|---|---|---|---|
| `md5` | string | no | MD5 hash of the email address |
| `d` | string | no | default image fallback |
| `s` | string | no | size in pixels, e.g. 200 |

Example:

`GET https://specfleet.kopachelli.workers.dev/gravatar/v1/avatar/205e460b479e2e5b48aec07710c08d50?d=mp&s=200`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
