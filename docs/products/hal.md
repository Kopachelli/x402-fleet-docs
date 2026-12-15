---
name: hal
category: hal
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/hal
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# hal — x402 paid API

HAL open archive API (French national research repository): search publications, theses, datasets across all HAL collections.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/hal`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search HAL records; params map to Solr fields e.g. q='authLastName_s:dupont AND title_t:climate'.

| param | type | required | description |
|---|---|---|---|
| `q` | string | no | Solr query e.g. title_t:machine learning |
| `rows` | string | no | max results |
| `fl` | string | no | comma-separated fields to return e.g. title_s,authFullName_s |
| `fq` | string | no | optional filter query |

Example:

`GET https://specfleet.kopachelli.workers.dev/hal/v1/search?q=title_t%3Aclimate&rows=5&fl=title_s%2CauthFullName_s`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
