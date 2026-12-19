---
name: jisho
category: japanese
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/jisho
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# jisho — x402 paid API

Jisho Japanese-English dictionary API: search words/kanji by keyword

- **Base URL:** `https://specfleet.kopachelli.workers.dev/jisho`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Japanese words by keyword (kanji, kana, romaji, or English)

| param | type | required | description |
|---|---|---|---|
| `keyword` | string | no | search keyword e.g. 食べる or taberu |

Example:

`GET https://specfleet.kopachelli.workers.dev/jisho/v1/search?keyword=%E9%A3%9F%E3%81%B9%E3%82%8B`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
