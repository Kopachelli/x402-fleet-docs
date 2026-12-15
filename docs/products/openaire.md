---
name: openaire
category: openaire
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/openaire
endpoints: 2
networks: "eip155:8453+137+42161+480"
---
# openaire — x402 paid API

OpenAIRE Graph API: search open-access publications and datasets aggregated from European research repositories.

- **Base URL:** `https://specfleet.kopachelli.workers.dev/openaire`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 2
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/publications`

Search OpenAIRE publications by keyword, author or DOI.

| param | type | required | description |
|---|---|---|---|
| `keywords` | string | no | keyword query |
| `doi` | string | no | DOI filter |
| `size` | string | no | results per page |
| `page` | string | no | page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/openaire/v1/publications?keywords=machine%20learning&size=5`

### `GET /v1/datasets`

Search OpenAIRE research datasets.

| param | type | required | description |
|---|---|---|---|
| `keywords` | string | no | keyword query |
| `size` | string | no | results per page |
| `page` | string | no | page number |

Example:

`GET https://specfleet.kopachelli.workers.dev/openaire/v1/datasets?keywords=climate&size=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
