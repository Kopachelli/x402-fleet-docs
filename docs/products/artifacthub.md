---
name: artifacthub
category: kubernetes
price_usdc: "0.005"
url: https://specfleet.kopachelli.workers.dev/artifacthub
endpoints: 1
networks: "eip155:8453+137+42161+480"
---
# artifacthub — x402 paid API

Artifact Hub API: search Kubernetes packages (Helm charts, Operators, etc.).

- **Base URL:** `https://specfleet.kopachelli.workers.dev/artifacthub`
- **Price:** 0.005 USDC per call (x402, USDC on Base/Polygon/Arbitrum/World Chain)
- **Endpoints:** 1
- **Payment:** HTTP 402 → EIP-712 signature → facilitator settlement. No account, no API key.

## Endpoints

### `GET /v1/search`

Search Artifact Hub for Kubernetes packages.

| param | type | required | description |
|---|---|---|---|
| `query` | string | no | Search query, e.g. nginx |
| `kind` | string | no | Package kind filter, e.g. 0=all,4=chart |
| `limit` | string | no | Max results, default 20 |
| `offset` | string | no | Pagination offset |

Example:

`GET https://specfleet.kopachelli.workers.dev/artifacthub/v1/search?query=nginx&limit=5`

## Usage (agents)

1. Find the endpoint with the free fleet search `/v1/search?q=<job>` when needed, then call it with its documented method → HTTP 402 with payment terms in the `PAYMENT-REQUIRED` header. For POST endpoints, documented params are JSON body fields.
2. Sign the USDC authorization locally (never leaves your wallet) and retry with the payment-signature header.
3. Facilitator settles on-chain; response arrives with `payment-response` tx receipt.

Or use the MCP server: `npx -y @kopachelli/x402-mcp` with `X402_PRIVATE_KEY` set — generated endpoint tools plus catalog/router access to every endpoint.

Part of the [Kopachelli x402 fleet](https://github.com/Kopachelli/x402-fleet-docs) — 476 pay-per-call API products for AI agents.
