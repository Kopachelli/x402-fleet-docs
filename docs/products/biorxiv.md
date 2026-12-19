---
name: biorxiv
category: preprints
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/biorxiv
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# biorxiv — x402 paid API

bioRxiv/medRxiv preprint server API: recent preprints and details by DOI. Free, no key.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/biorxiv`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/details/{server}/{from}/{to}/{cursor}`

Preprints posted in date range. server: biorxiv or medrxiv; dates YYYY-MM-DD; cursor 0.

| param | type | required | description |
|---|---|---|---|
| `server` | string | no |  |
| `from` | string | no |  |
| `to` | string | no |  |
| `cursor` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/biorxiv/v1/details/biorxiv/2025-01-01/2025-01-02/0`

### `GET /v1/pubs/{server}/{interval}/{cursor}`

Published preprints by interval: nohelp, oneweek, onemonth, three months.

| param | type | required | description |
|---|---|---|---|
| `server` | string | no |  |
| `interval` | string | no |  |
| `cursor` | string | no |  |

Example:

`GET https://specfleet.kopachelli.workers.dev/biorxiv/v1/pubs/biorxiv/oneweek/0`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 465 pay-per-call API products for AI agents.
