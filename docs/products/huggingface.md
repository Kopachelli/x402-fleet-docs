---
name: huggingface
category: huggingface
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/huggingface
endpoints: 3
networks: "eip155:8453+137+42161+480"
---
# huggingface — x402 paid API

Hugging Face Hub API: search models, datasets and Spaces; metadata without auth.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/huggingface`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 3
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/models`

Search Hugging Face models.

| param | type | required | description |
|---|---|---|---|
| `search` | string | no | search term e.g. bert |
| `limit` | string | no | max results |
| `sort` | string | no | e.g. downloads, likes, createdAt |
| `author` | string | no | filter by org/user |

Example:

`GET https://specfleet.kopachelli.workers.dev/huggingface/v1/models?search=bert&limit=5`

### `GET /v1/datasets`

Search Hugging Face datasets.

| param | type | required | description |
|---|---|---|---|
| `search` | string | no | search term |
| `limit` | string | no | max results |
| `sort` | string | no | e.g. downloads, likes |

Example:

`GET https://specfleet.kopachelli.workers.dev/huggingface/v1/datasets?search=cifar&limit=5`

### `GET /v1/spaces`

Search Hugging Face Spaces (demo apps).

| param | type | required | description |
|---|---|---|---|
| `search` | string | no | search term |
| `limit` | string | no | max results |

Example:

`GET https://specfleet.kopachelli.workers.dev/huggingface/v1/spaces?search=chat&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
