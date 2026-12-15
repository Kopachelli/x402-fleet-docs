---
name: jokes
category: fun
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/jokes
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# jokes — x402 paid API

Programming and general jokes. Use when an agent needs humor content, icebreakers, or test data for chat apps.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/jokes`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/joke/{category}`

One random joke in a category (Programming, Misc, Pun, Spooky, Christmas). Returns setup+delivery or one-liner.

| param | type | required | description |
|---|---|---|---|
| `category` | string | no | Joke category |
| `type` | string | no | single = one-liner, twopart = setup+delivery |
| `safe-mode` | boolean | no | Exclude NSFW (default true) |

Example:

`GET https://specfleet.kopachelli.workers.dev/jokes/v1/joke/Programming?type=twopart`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
