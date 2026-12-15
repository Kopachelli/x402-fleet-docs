---
name: mastodon
category: social
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/mastodon
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# mastodon — x402 paid API

Mastodon public posts and profiles (no auth). Use when an agent needs fediverse content or account lookup.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/mastodon`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/account`

Account lookup by username@instance.

| param | type | required | description |
|---|---|---|---|
| `acct` | string | no | user@instance e.g. Gargron@mastodon.social |

Example:

`GET https://specfleet.kopachelli.workers.dev/mastodon/v1/account?acct=Gargron%40mastodon.social`

### `GET /v1/trending`

Trending statuses on mastodon.social.

Example:

`GET https://specfleet.kopachelli.workers.dev/mastodon/v1/trending`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
